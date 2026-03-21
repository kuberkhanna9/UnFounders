'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function Manifesto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [isHovered, setIsHovered] = useState(false);
  const [punchlineRevealed, setPunchlineRevealed] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setPunchlineRevealed(false);
      return;
    }

    const timeout = setTimeout(() => {
      setPunchlineRevealed(true);
    }, 800);

    return () => clearTimeout(timeout);
  }, [isInView]);

  return (
    <section ref={ref} id="manifesto" data-animate="manifesto" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-24 sm:px-6">
      {/* Subtle background glow pillars */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Pillar 1 */}
        <div className="absolute bottom-0 left-[10%] h-[32rem] w-[clamp(1.6rem,3.5vw,3rem)] bg-gradient-to-t from-[#ff6a00]/8 via-[#ff3c00]/4 to-transparent blur-[85px]" />
        {/* Pillar 2 */}
        <div className="absolute bottom-0 left-[28%] h-[38rem] w-[clamp(1.8rem,4vw,3.5rem)] bg-gradient-to-t from-[#ff6a00]/6 via-[#ff3c00]/3 to-transparent blur-[90px]" />
        {/* Pillar 3 - Center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[40rem] w-[clamp(2rem,4.5vw,4rem)] bg-gradient-to-t from-[#ff6a00]/7 via-[#ff3c00]/4 to-transparent blur-[95px]" />
        {/* Pillar 4 */}
        <div className="absolute bottom-0 right-[28%] h-[36rem] w-[clamp(1.7rem,3.8vw,3.2rem)] bg-gradient-to-t from-[#ff6a00]/6 via-[#ff3c00]/3 to-transparent blur-[88px]" />
        {/* Pillar 5 */}
        <div className="absolute bottom-0 right-[10%] h-[30rem] w-[clamp(1.5rem,3.5vw,2.8rem)] bg-gradient-to-t from-[#ff6a00]/8 via-[#ff3c00]/4 to-transparent blur-[82px]" />

        <div className="absolute -bottom-28 left-1/2 h-[28rem] w-[66rem] -translate-x-1/2 rounded-[100%] bg-gradient-to-t from-[#ff3c00]/28 via-[#ff6a00]/12 to-transparent blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02] [background-image:radial-gradient(circle_at_center,white_0.8px,transparent_0.8px)] [background-size:3px_3px]" />
      </div>

      {/* Content - positioned above background */}
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: isInView ? (punchlineRevealed ? 0.55 : 0.78) : 0, y: isInView ? 0 : 16 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-4xl font-semibold leading-tight tracking-[0.03em] text-white/80 sm:text-6xl lg:text-7xl"
        >
          Some people follow the path.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: isInView ? 1 : 0, scaleX: isInView ? 1 : 0.6 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="mx-auto my-14 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent relative"
          style={{
            boxShadow: '0 0 20px rgba(255, 106, 0, 0.6), 0 0 40px rgba(255, 106, 0, 0.3)',
          }}
        >
          {/* Sweep light effect */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
            style={{
              animation: 'sweep 4s ease-in-out infinite',
              filter: 'blur(2px)',
              opacity: 0.5,
            }}
          />
        </motion.div>

        <div className="relative inline-block w-full">
          {/* Radial glow behind text */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? (isHovered ? 0.26 : 0.18) : 0 }}
            transition={{ duration: 0.85, delay: 0.55, ease: 'easeOut' }}
          >
            <div
              className="absolute h-36 w-[34rem] rounded-full bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent blur-[85px]"
              style={{
                opacity: 0.95,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 16, scale: isInView ? 1 : 0.94 }}
            transition={{ duration: 0.75, delay: 0.5, ease: 'easeOut' }}
            className="relative cursor-pointer text-4xl font-bold leading-tight tracking-tight text-[#ff6a00] transition-all duration-300 sm:text-6xl lg:text-7xl"
            style={{
              textShadow: isHovered
                ? '0 0 40px rgba(255, 106, 0, 0.7), 0 0 60px rgba(255, 106, 0, 0.4)'
                : '0 0 30px rgba(255, 106, 0, 0.5)',
              filter: isHovered
                ? 'drop-shadow(0 0 25px rgba(255, 106, 0, 0.6))'
                : 'drop-shadow(0 0 15px rgba(255, 106, 0, 0.4))',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Unfounders is for the second kind.
          </motion.h3>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes sweep {
          0% { transform: translateX(-100%); opacity: 0; }
          10% { opacity: 0.8; }
          50% { opacity: 0.5; }
          90% { opacity: 0.8; }
          100% { transform: translateX(100%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
