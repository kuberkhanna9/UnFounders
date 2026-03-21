import { NextResponse } from 'next/server';
import { getSupabaseServer } from '@/lib/supabase/server';

type WaitlistPayload = {
  name: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  startupName?: string;
  socialHandle?: string;
  website?: string;
  referralCode?: string | null;
};

const generateReferenceId = () => {
  const randomFiveDigit = Math.floor(10000 + Math.random() * 90000);
  return `UNF-${randomFiveDigit}`;
};

const normalizeReferralCode = (value?: string | null) => {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim().toUpperCase();
  if (!/^UNF-\d{5}$/.test(trimmed)) {
    return null;
  }

  return trimmed;
};

const creditReferrer = async (
  supabase: ReturnType<typeof getSupabaseServer>,
  referredBy: string,
) => {
  try {
    const { data: referrer, error: referrerError } = await supabase
      .from('waitlist')
      .select('id, referral_count')
      .eq('referral_code', referredBy)
      .maybeSingle();

    if (referrerError || !referrer) {
      return;
    }

    const { error: updateError } = await supabase
      .from('waitlist')
      .update({ referral_count: (referrer.referral_count ?? 0) + 1 })
      .eq('id', referrer.id);

    if (updateError) {
      console.warn('Referral count update failed:', updateError.message);
    }
  } catch (error) {
    console.warn('Referral crediting skipped:', error);
  }
};

const WAITLIST_START_POSITION = 10;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistPayload;
    console.log('Incoming payload:', body);

    const {
      name,
      email,
      phone,
      state,
      city,
      startupName = '',
      socialHandle = '',
      website = '',
      referralCode = null,
    } = body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof state !== 'string' ||
      typeof city !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !state.trim() ||
      !city.trim()
    ) {
      return NextResponse.json(
        { error: 'Required fields missing: name, email, phone, state, city.' },
        { status: 400 },
      );
    }

    const supabase = getSupabaseServer();

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedReferralCode = normalizeReferralCode(referralCode);

    let waitlistPosition = WAITLIST_START_POSITION;
    let insertError: { code?: string; message: string; details?: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const { count, error: countError } = await supabase
        .from('waitlist')
        .select('id', { count: 'exact', head: true });

      if (countError) {
        return NextResponse.json(
          { error: 'Unable to determine waitlist position.' },
          { status: 500 },
        );
      }

      waitlistPosition = (count ?? 0) + WAITLIST_START_POSITION;

      const referenceId = generateReferenceId();

      const { error } = await supabase.from('waitlist').insert({
        name: name.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        state: state.trim(),
        city: city.trim(),
        startup_name: startupName.trim() || null,
        social_handle: socialHandle.trim() || null,
        website: website.trim() || null,
        reference_id: referenceId,
        referral_code: referenceId,
        referred_by: normalizedReferralCode,
        waitlist_position: waitlistPosition,
      });

      if (!error) {
        if (normalizedReferralCode) {
          await creditReferrer(supabase, normalizedReferralCode);
        }

        return NextResponse.json(
          {
            referenceId,
            waitlistPosition,
          },
          { status: 201 },
        );
      }

      insertError = {
        code: error.code,
        message: error.message,
        details: error.details,
      };

      // Unique violation can happen for duplicate email or race on waitlist position.
      // Retry only for position collisions; return immediately for duplicate email.
      if (error.code === '23505') {
        if (error.message.toLowerCase().includes('email')) {
          return NextResponse.json(
            { error: 'You are already on the waitlist.' },
            { status: 409 },
          );
        }

        if (
          (error.message.toLowerCase().includes('waitlist_position') ||
            error.message.toLowerCase().includes('reference_id') ||
            error.message.toLowerCase().includes('referral_code')) &&
          attempt < 2
        ) {
          continue;
        }
      }

      break;
    }

    if (insertError) {
      console.error('Supabase insert error:', {
        code: insertError.code,
        message: insertError.message,
        details: insertError.details,
      });

      if (insertError.code === '23505') {
        return NextResponse.json(
          { error: 'You are already on the waitlist.' },
          { status: 409 },
        );
      }

      if (insertError.code === '42703') {
        return NextResponse.json(
          { error: 'Database schema mismatch detected. Please run the latest waitlist SQL migration.' },
          { status: 500 },
        );
      }

      if (insertError.code === '42501') {
        return NextResponse.json(
          { error: 'Database permission denied. Add SUPABASE_SERVICE_ROLE_KEY or configure table policies.' },
          { status: 500 },
        );
      }

      return NextResponse.json(
        { error: `Unable to save waitlist entry. (${insertError.message})` },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { error: 'Unable to save waitlist entry.' },
      { status: 500 },
    );
  } catch (error) {
    console.error('Waitlist submission failed:', error);
    return NextResponse.json(
      {
        error:
          error instanceof SyntaxError
            ? 'Request body must be valid JSON.'
            : error instanceof Error
              ? error.message
              : 'Unable to process waitlist submission.',
      },
      { status: 400 },
    );
  }
}
