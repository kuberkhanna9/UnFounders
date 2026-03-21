'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function ReferralRedirectPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();

  useEffect(() => {
    const rawCode = params?.code;
    const code = typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : '';

    if (code) {
      localStorage.setItem('referralCode', code);
    }

    router.replace('/');
  }, [params, router]);

  return null;
}
