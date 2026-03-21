'use client';

import { useState } from 'react';
import { isValidEmail } from '@/lib/utils';

type FormState = {
  name: string;
  phone: string;
  email: string;
  startupName: string;
  socialHandle: string;
  startupWebsite: string;
  state: string;
  city: string;
};

type WaitlistSubmission = {
  name: string;
  phone: string;
  email: string;
  startupName: string;
  socialHandle: string;
  website: string;
  state: string;
  city: string;
  referralCode?: string | null;
};

type WaitlistApiResponse = {
  referenceId: string;
  waitlistPosition: number;
  error?: string;
};

type WaitlistFormProps = {
  onSuccess: (referenceNumber: string, waitlistPosition: number) => void;
};

const initialState: FormState = {
  name: '',
  phone: '',
  email: '',
  startupName: '',
  socialHandle: '',
  startupWebsite: '',
  state: '',
  city: '',
};

const stateOptions = [
  // States
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  // Union Territories
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export default function WaitlistForm({ onSuccess }: WaitlistFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const setField = (key: keyof FormState, value: string) => {
    if (error) {
      setError('');
    }

    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep1 = () => {
    if (!form.name.trim()) {
      return 'Name is required.';
    }

    if (!form.phone.trim()) {
      return 'Phone Number is required.';
    }

    if (!form.email.trim()) {
      return 'Email Address is required.';
    }

    if (!isValidEmail(form.email)) {
      return 'Please enter a valid email address.';
    }

    if (!form.state.trim()) {
      return 'State is required.';
    }

    if (!form.city.trim()) {
      return 'City is required.';
    }

    return '';
  };

  const validateForm = () => {
    return validateStep1();
  };

  const submitWaitlistEntry = async (payload: WaitlistSubmission) => {
    const formData = {
      ...payload,
    };

    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = (await response.json()) as WaitlistApiResponse;

    if (!response.ok) {
      throw new Error(data.error || 'Submission failed. Please try again.');
    }

    return data;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (step === 1) {
      const validationError = validateStep1();
      if (validationError) {
        setError(validationError);
        return;
      }
      setError('');
      setStep(2);
      return;
    }

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError('');
      setIsSubmitting(true);

      const payload: WaitlistSubmission = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        startupName: form.startupName.trim(),
        socialHandle: form.socialHandle.trim(),
        website: form.startupWebsite.trim(),
        state: form.state,
        city: form.city.trim(),
        referralCode: typeof window !== 'undefined' ? localStorage.getItem('referralCode') : null,
      };

      const savedSubmission = await submitWaitlistEntry(payload);
      setForm(initialState);
      setStep(1);
      onSuccess(savedSubmission.referenceId, savedSubmission.waitlistPosition);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
      {/* Step Progress Indicator */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Progress</span>
          <span className="text-xs font-medium text-orange-500/80">Step {step} of 2</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-orange-500/80 rounded-full transition-all duration-300"
            style={{ width: `${(step / 2) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Personal Details */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-white">Personal Details</h3>
          
          <div className="space-y-1.5">
            <label htmlFor="waitlist-name" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Name *</label>
            <input
              id="waitlist-name"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder="Your name"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-phone" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Phone Number *</label>
            <input
              id="waitlist-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              placeholder="Your phone number"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-email" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Email Address *</label>
            <input
              id="waitlist-email"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="you@email.com"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-state" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">State *</label>
            <select
              id="waitlist-state"
              value={form.state}
              onChange={(e) => setField('state', e.target.value)}
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white focus:border-orange-400/70 focus:outline-none"
            >
              <option value="" className="bg-[#0d0d0d] text-white/70">Select your state</option>
              {stateOptions.map((state) => (
                <option key={state} value={state} className="bg-[#0d0d0d] text-white">
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-city" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">City *</label>
            <input
              id="waitlist-city"
              value={form.city}
              onChange={(e) => setField('city', e.target.value)}
              placeholder="Enter your city"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Step 2: Startup Details */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-white">Startup Details</h3>
          
          <div className="space-y-1.5">
            <label htmlFor="waitlist-startup" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Startup Name (Optional)</label>
            <input
              id="waitlist-startup"
              value={form.startupName}
              onChange={(e) => setField('startupName', e.target.value)}
              placeholder="Your startup name"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-social" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Startup Handle / Social (Optional)</label>
            <input
              id="waitlist-social"
              value={form.socialHandle}
              onChange={(e) => setField('socialHandle', e.target.value)}
              placeholder="@startuphandle"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="waitlist-website" className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">Startup Website (Optional)</label>
            <input
              id="waitlist-website"
              type="url"
              value={form.startupWebsite}
              onChange={(e) => setField('startupWebsite', e.target.value)}
              placeholder="https://yourstartup.com"
              className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none"
            />
          </div>

          <div className="pt-2 pb-2">
            <p className="text-center text-xs text-white/45 leading-relaxed">
              Not building yet? That's okay.<br />
              We're building a community too.
            </p>
          </div>
        </div>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        {step === 2 && (
          <button
            type="button"
            onClick={() => {
              setError('');
              setStep(1);
            }}
            className="h-12 flex-1 rounded-md border border-white/15 hover:border-white/30 font-medium text-white transition-colors"
          >
            Back
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 flex-1 rounded-md bg-orange-500/90 hover:bg-orange-500 disabled:bg-orange-500/50 font-medium text-white transition-colors"
        >
          {isSubmitting ? 'Submitting...' : step === 1 ? 'Next' : 'Secure my spot'}
        </button>
      </div>
    </form>
  );
}
