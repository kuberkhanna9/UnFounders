'use client';

import { useState } from 'react';
import { isValidEmail } from '@/lib/utils';

type FormState = {
  name: string;
  phone: string;
  startup: string;
  email: string;
  location: string;
};

const initialState: FormState = {
  name: '',
  phone: '',
  startup: '',
  email: '',
  location: '',
};

export default function Waitlist() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState('');

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.location || !isValidEmail(form.email)) {
      setStatus('Please complete all required fields.');
      return;
    }

    setStatus('You are on the Drop 01 list.');
    setForm(initialState);
  };

  return (
    <section id="waitlist" data-animate="waitlist" className="relative overflow-hidden bg-[#0a0a0a] px-4 py-32 sm:px-6 lg:py-44">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 bg-gradient-to-b from-[#ff6a00]/25 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-2xl">
        <h2 className="text-center text-4xl font-semibold tracking-tight text-white sm:text-5xl">Join the Waitlist</h2>

        <form onSubmit={onSubmit} className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <input value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="Name" className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none" />
          <input value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Phone Number" className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none" />
          <input value={form.startup} onChange={(e) => setField('startup', e.target.value)} placeholder="Startup name (optional)" className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none" />
          <input value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="Email" className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none" />
          <input value={form.location} onChange={(e) => setField('location', e.target.value)} placeholder="State/City" className="h-12 w-full rounded-md border border-white/15 bg-black/30 px-4 text-white placeholder:text-white/35 focus:border-orange-400/70 focus:outline-none" />

          <button type="submit" className="mt-2 h-12 w-full rounded-md bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] font-medium text-white shadow-[0_0_0_rgba(255,106,0,0)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_28px_rgba(255,106,0,0.4)]">
            Join the Waitlist
          </button>

          <p className="min-h-6 text-center text-sm text-orange-300/85">{status}</p>
        </form>

        <p className="mt-6 text-center text-xs tracking-[0.18em] text-white/55 uppercase">Drop 01 — Limited release</p>
      </div>
    </section>
  );
}
