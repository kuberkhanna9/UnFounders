'use client';

import { motion } from 'framer-motion';

const manifestoLines = ['We don’t follow the path.', 'We question rules.', 'We build differently.'];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0a0a0a] px-4 py-32 sm:px-6 lg:py-44">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,106,0,0.16),transparent_62%)]" />

        <div className="absolute bottom-0 left-[8%] h-[30rem] w-[clamp(1.5rem,3.5vw,3rem)] bg-gradient-to-t from-[#ff6a00]/10 via-[#ff3c00]/6 to-transparent blur-[90px]" />
        <div className="absolute bottom-0 left-[25%] h-[38rem] w-[clamp(1.8rem,4.2vw,3.6rem)] bg-gradient-to-t from-[#ff6a00]/8 via-[#ff3c00]/5 to-transparent blur-[95px]" />
        <div className="absolute bottom-0 left-1/2 h-[42rem] w-[clamp(2rem,4.8vw,4rem)] -translate-x-1/2 bg-gradient-to-t from-[#ff6a00]/10 via-[#ff3c00]/6 to-transparent blur-[98px]" />
        <div className="absolute bottom-0 right-[25%] h-[36rem] w-[clamp(1.7rem,4vw,3.4rem)] bg-gradient-to-t from-[#ff6a00]/8 via-[#ff3c00]/5 to-transparent blur-[94px]" />
        <div className="absolute bottom-0 right-[8%] h-[31rem] w-[clamp(1.5rem,3.5vw,3rem)] bg-gradient-to-t from-[#ff6a00]/10 via-[#ff3c00]/6 to-transparent blur-[90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          This isn’t for everyone.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="mt-5 font-display text-3xl italic text-orange-200/95 sm:text-5xl lg:text-6xl"
        >
          And that’s the point.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="mx-auto mt-12 h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent"
          style={{ boxShadow: '0 0 18px rgba(255, 106, 0, 0.45)' }}
        />

        <div className="mt-14 space-y-5 sm:space-y-7">
          {manifestoLines.map((line, index) => (
            <motion.h3
              key={line}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.55, delay: 0.28 + index * 0.12, ease: 'easeOut' }}
              className="mx-auto max-w-3xl text-xl font-medium tracking-tight text-white/75 transition-all duration-300 hover:text-white hover:[text-shadow:0_0_24px_rgba(255,106,0,0.38)] sm:text-2xl lg:text-3xl"
            >
              {line}
            </motion.h3>
          ))}
        </div>
      </div>
    </section>
  );
}