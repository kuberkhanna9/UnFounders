'use client';

import Image from 'next/image';

type FooterProps = {
  onOpenWaitlist: () => void;
};

export default function Footer({ onOpenWaitlist }: FooterProps) {
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0a0a0a] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Image
              src="/Logo_bgless.png"
              alt="Unfounders"
              width={480}
              height={144}
              className="mb-8 h-28 w-auto max-w-none"
            />
            <p className="text-sm text-white/60">
              A movement for builders who think differently. Join the exclusive community reshaping startup culture.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => goTo('mystery')} className="text-white/60 transition hover:text-white">
                  Mystery
                </button>
              </li>
              <li>
                <button onClick={() => goTo('manifesto')} className="text-white/60 transition hover:text-white">
                  Manifesto
                </button>
              </li>
              <li>
                <button onClick={onOpenWaitlist} className="text-white/60 transition hover:text-white">
                  Waitlist
                </button>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Join Us</h3>
            <button
              onClick={onOpenWaitlist}
              className="w-full rounded-md bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
            >
              Join Waitlist
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-white/50">© 2026 Unfounders. All rights reserved.</p>
          <p className="text-sm text-white/50">Building the future of startup culture</p>
        </div>
      </div>
    </footer>
  );
}
