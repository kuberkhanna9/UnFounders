'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type HeroProps = {
  onOpenWaitlist: () => void;
};

export default function Hero({ onOpenWaitlist }: HeroProps) {
  return (
    <section id="hero" data-animate="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 pt-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 bottom-[-10rem] h-[40rem]">
          <div className="absolute bottom-0 left-[4%] h-[34rem] w-[clamp(2.2rem,5vw,4.5rem)] bg-gradient-to-t from-[#ff6a00]/25 via-[#ff3c00]/16 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 left-[14%] h-[26rem] w-[clamp(1.8rem,4vw,3.5rem)] bg-gradient-to-t from-[#ff6a00]/18 via-[#ff3c00]/12 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 left-[24%] h-[32rem] w-[clamp(2rem,4.6vw,4rem)] bg-gradient-to-t from-[#ff6a00]/22 via-[#ff3c00]/14 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 left-[36%] h-[20rem] w-[clamp(1.5rem,3.2vw,2.8rem)] bg-gradient-to-t from-[#ff6a00]/15 via-[#ff3c00]/10 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 left-1/2 h-[38rem] w-[clamp(2.5rem,6vw,5.2rem)] -translate-x-1/2 bg-gradient-to-t from-[#ff6a00]/24 via-[#ff3c00]/15 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 right-[36%] h-[22rem] w-[clamp(1.5rem,3.4vw,3rem)] bg-gradient-to-t from-[#ff6a00]/16 via-[#ff3c00]/10 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 right-[24%] h-[30rem] w-[clamp(2rem,4.8vw,4.2rem)] bg-gradient-to-t from-[#ff6a00]/21 via-[#ff3c00]/13 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 right-[14%] h-[27rem] w-[clamp(1.8rem,4vw,3.4rem)] bg-gradient-to-t from-[#ff6a00]/18 via-[#ff3c00]/12 to-transparent blur-[80px]" />
          <div className="absolute bottom-0 right-[4%] h-[35rem] w-[clamp(2.3rem,5.2vw,4.7rem)] bg-gradient-to-t from-[#ff6a00]/25 via-[#ff3c00]/16 to-transparent blur-[80px]" />
        </div>
        <div className="absolute -bottom-20 left-1/2 h-[26rem] w-[70rem] -translate-x-1/2 rounded-[100%] bg-gradient-to-t from-[#ff3c00]/45 via-[#ff6a00]/20 to-transparent blur-3xl" />
        <div className="absolute inset-y-0 left-[18%] w-[clamp(1rem,2.2vw,2rem)] bg-gradient-to-b from-transparent via-[#ff6a00]/8 to-transparent blur-[70px]" />
        <div className="absolute inset-y-0 left-1/2 w-[clamp(1.1rem,2.4vw,2.1rem)] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ff3c00]/9 to-transparent blur-[75px]" />
        <div className="absolute inset-y-0 right-[18%] w-[clamp(1rem,2.2vw,2rem)] bg-gradient-to-b from-transparent via-[#ff6a00]/8 to-transparent blur-[70px]" />
        <div className="absolute inset-0 opacity-[0.03] [background-image:radial-gradient(circle_at_center,white_0.8px,transparent_0.8px)] [background-size:3px_3px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:py-24">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-3xl text-sm tracking-[0.08em] text-white/80 sm:text-base"
        >
          The rebels. The loudmouths. The ones who looked at the playbook and set it on fire.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.965, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: 'easeOut' }}
          className={cn('mt-12 font-display italic text-8xl font-semibold leading-[0.88] tracking-[0.01em] text-white sm:text-[9rem] lg:text-[11rem]')}
          style={{ textShadow: '0 0 26px rgba(255, 106, 0, 0.18), 0 4px 20px rgba(0, 0, 0, 0.5)' }}
        >
          UnFounders
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="mt-8 max-w-xl font-sans text-sm text-white/55 sm:text-base"
        >
          A movement for builders who think differently.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: 'easeOut' }}
          onClick={onOpenWaitlist}
          type="button"
          className="mt-10 h-14 rounded-md bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] px-9 text-base font-medium text-white shadow-[0_0_0_rgba(255,106,0,0)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_26px_rgba(255,106,0,0.45)]"
        >
          Ready to Unfollow the Rules?
        </motion.button>
      </div>
    </section>
  );
}
