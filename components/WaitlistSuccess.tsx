'use client';

import { useState } from 'react';

type WaitlistSuccessProps = {
  referenceNumber: string;
  waitlistPosition: number;
  onClose: () => void;
};

export default function WaitlistSuccess({ referenceNumber, waitlistPosition, onClose }: WaitlistSuccessProps) {
  const [copied, setCopied] = useState(false);
  const referralLink =
    typeof window !== 'undefined'
      ? `${window.location.origin}/ref/${referenceNumber}`
      : `https://www.unfounders.in/ref/${referenceNumber}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy to clipboard');
    }
  };

  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <h2 className="text-center text-4xl font-bold tracking-tight text-white sm:text-5xl">You&apos;re on the list.</h2>
      
      {/* Two Column Grid Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Left Column: Reference & Position Card */}
        <div className="rounded-xl border border-orange-500/30 bg-black/40 p-6 sm:p-8 shadow-[0_0_24px_rgba(255,106,0,0.1)]">
          <div className="space-y-6">
            {/* Reference Number Section */}
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-white/60">Your reference number</p>
              <p className="mt-3 text-4xl font-bold tracking-[0.12em] text-orange-400 sm:text-5xl">{referenceNumber}</p>
            </div>
            
            <div className="h-px bg-white/10"></div>
            
            {/* Waitlist Position Section */}
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-white/60">Your waitlist position</p>
              <p className="mt-3 text-4xl font-bold text-orange-500 sm:text-5xl">#{waitlistPosition}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Referral System */}
        <div className="space-y-3">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold tracking-tight text-white">Move up the waitlist.</h3>
            <p className="mt-1 text-xs text-white/70">Invite friends to move up your position.</p>
          </div>
          
          <div className="rounded-lg border border-white/15 bg-black/30 px-3 py-2">
            <p className="text-center text-xs text-white/60">{referralLink}</p>
          </div>

          <button
            type="button"
            onClick={copyToClipboard}
            className="w-full h-9 rounded-md border border-white/20 hover:border-white/40 font-medium text-white text-xs transition-colors"
          >
            {copied ? '✓ Link copied.' : 'Copy referral link'}
          </button>

          <p className="text-center text-xs text-white/50 leading-tight">Each friend who joins using your link moves you higher.</p>
        </div>
      </div>
      
      <p className="mt-6 text-center text-xs text-white/65">Keep this reference number. It may unlock early drops.</p>

      <button
        type="button"
        onClick={onClose}
        className="mt-6 h-11 w-full rounded-md bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] font-medium text-white text-sm transition hover:brightness-110"
      >
        Close
      </button>
    </div>
  );
}
