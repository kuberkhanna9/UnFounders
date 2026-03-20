"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Mystery from '@/components/Mystery';
import Manifesto from '@/components/Manifesto';
import About from '@/components/About';
import Footer from '@/components/Footer';
import WaitlistModal from '@/components/WaitlistModal';

export default function Home() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <main className="relative overflow-hidden bg-black">
      <div className="grain-overlay pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <Hero onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <Mystery />
        <Manifesto />
        <About />
        <Footer onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      </div>
    </main>
  );
}
