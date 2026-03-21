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

      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center text-sm tracking-[0.08em] text-white/80 leading-relaxed sm:text-base"
          >
            The rebels. The loudmouths. The ones who looked at the playbook and set it on fire.
          </motion.p>

          <div className="relative w-full max-w-full px-4 flex justify-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 mx-auto max-w-2xl rounded-full bg-orange-500/30 blur-3xl opacity-30" />
            <motion.h1
              initial={{ opacity: 0, scale: 0.965, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: 'easeOut' }}
              className={cn('relative z-10 mt-8 whitespace-nowrap text-center font-display italic text-[42px] font-semibold leading-tight tracking-[0.01em] bg-gradient-to-r from-white via-orange-200 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,106,0,0.4)] sm:text-5xl md:mt-12 md:text-7xl lg:text-[110px]')}
              style={{ textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)' }}
            >
              UnFounders
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="mx-auto mt-6 max-w-xl text-center font-sans text-sm sm:text-base md:mt-8 md:text-lg text-gray-400"
          >
            A movement for builders who think differently.
          </motion.p>

          <div className="mt-8 flex justify-center md:mt-10">
            <motion.button
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: 'easeOut' }}
              onClick={onOpenWaitlist}
              type="button"
              className="h-14 w-full sm:w-auto rounded-md bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] px-9 text-base font-medium text-white shadow-[0_0_0_rgba(255,106,0,0)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_26px_rgba(255,106,0,0.45)]"
            >
              Ready to Unfollow the Rules?
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
