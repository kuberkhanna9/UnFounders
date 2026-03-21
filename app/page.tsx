"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

const Mystery = dynamic(() => import('@/components/Mystery'));
const Manifesto = dynamic(() => import('@/components/Manifesto'));
const About = dynamic(() => import('@/components/About'));
const Footer = dynamic(() => import('@/components/Footer'));
const WaitlistModal = dynamic(() => import('@/components/WaitlistModal'));

export default function Home() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <main className="relative overflow-hidden bg-black">
      <h1 className="sr-only">Unfounders — A movement for startup founders and builders</h1>
      <div className="grain-overlay pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <Hero onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <Mystery />
        <Manifesto />
        <About />
        <section className="relative bg-[#0a0a0a] px-4 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built for Founders. Designed for Rebels.
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
              Unfounders supports startup founders and builders through a premium entrepreneurship-driven community.
              We exist for people shaping the startup ecosystem, building a stronger startup community, and creating
              a long-term founder network that challenges conventional paths.
            </p>
          </div>
        </section>

        <section className="hidden">
          <h2>What is Unfounders?</h2>
          <p>
            Unfounders is a startup and entrepreneurship community for builders, founders, and creators who challenge
            traditional paths and build differently.
          </p>

          <h2>Who is it for?</h2>
          <p>
            It is for startup founders, indie hackers, entrepreneurs, and creators who want to innovate, break rules,
            and build impactful products.
          </p>

          <h2>What does Unfounders do?</h2>
          <p>
            Unfounders creates exclusive drops, founder-focused content, and a strong community around startup culture
            and entrepreneurship.
          </p>
        </section>

        <Footer onOpenWaitlist={() => setIsWaitlistOpen(true)} />
        <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      </div>
    </main>
  );
}
