'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Mystery() {
  const features = ['LIMITED DROPS.', 'NO RESTOCKS.', 'NO EXPLANATIONS.'];
  const revealRef = useRef(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(revealRef, { once: false, amount: 0.55 });

  // Parallax scroll tracking
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, (value) => {
    if (!sectionRef.current) return 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = scrollY.get() + rect.top;
    const sectionHeight = rect.height;
    const scrollProgress = (scrollY.get() - sectionTop) / (sectionHeight + window.innerHeight);
    // Parallax effect: move 30% slower than scroll (0.7x multiplier)
    return scrollProgress * 100 * 0.3;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.7,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0.08, y: 20 },
    visible: {
      opacity: 0.62,
      y: 0,
      transition: {
        duration: 0.55,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="mystery"
      data-animate="mystery"
      className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] px-4 sm:px-6"
    >
      {/* Animated background light beams with parallax */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ y: parallaxY }}
      >
        {/* Top-left light beam */}
        <div
          className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-gradient-to-br from-[#ff6a00]/15 to-transparent rounded-full blur-[120px] opacity-40"
          style={{ animation: 'float 8s ease-in-out infinite' }}
        />
        {/* Top-right light beam */}
        <div
          className="absolute top-[-10%] right-[-15%] w-[500px] h-[500px] bg-gradient-to-bl from-[#ff3c00]/10 to-transparent rounded-full blur-[130px] opacity-30"
          style={{ animation: 'float 10s ease-in-out infinite reverse' }}
        />
        {/* Center radial glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#ff6a00]/5 via-transparent to-[#ff3c00]/8 opacity-50" />
        {/* Bottom center glow */}
        <div className="absolute -bottom-24 left-1/2 h-[30rem] w-[72rem] -translate-x-1/2 rounded-[100%] bg-gradient-to-t from-[#ff3c00]/35 via-[#ff6a00]/15 to-transparent blur-3xl" />
        {/* Animated vertical light pillars */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#ff6a00]/20 to-transparent opacity-40" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#ff3c00]/15 to-transparent opacity-30" />

        {/* Vertical light pillars rising from bottom */}
        {/* Pillar 1 */}
        <div className="absolute bottom-0 left-[8%] h-[28rem] w-[clamp(1.8rem,4vw,3.5rem)] bg-gradient-to-t from-[#ff6a00]/15 via-[#ff3c00]/8 to-transparent blur-[80px]" />
        {/* Pillar 2 */}
        <div className="absolute bottom-0 left-[20%] h-[36rem] w-[clamp(2rem,5vw,4rem)] bg-gradient-to-t from-[#ff6a00]/12 via-[#ff3c00]/6 to-transparent blur-[85px]" />
        {/* Pillar 3 */}
        <div className="absolute bottom-0 left-[32%] h-[32rem] w-[clamp(1.6rem,4.5vw,3.2rem)] bg-gradient-to-t from-[#ff6a00]/14 via-[#ff3c00]/7 to-transparent blur-[80px]" />
        {/* Pillar 4 - Center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[38rem] w-[clamp(2.2rem,5.5vw,4.5rem)] bg-gradient-to-t from-[#ff6a00]/13 via-[#ff3c00]/8 to-transparent blur-[90px]" />
        {/* Pillar 5 */}
        <div className="absolute bottom-0 right-[32%] h-[34rem] w-[clamp(1.8rem,4.5vw,3.8rem)] bg-gradient-to-t from-[#ff6a00]/12 via-[#ff3c00]/7 to-transparent blur-[85px]" />
        {/* Pillar 6 */}
        <div className="absolute bottom-0 right-[20%] h-[30rem] w-[clamp(2rem,4.8vw,4rem)] bg-gradient-to-t from-[#ff6a00]/14 via-[#ff3c00]/8 to-transparent blur-[80px]" />
        {/* Pillar 7 */}
        <div className="absolute bottom-0 right-[8%] h-[26rem] w-[clamp(1.6rem,4vw,3.2rem)] bg-gradient-to-t from-[#ff6a00]/11 via-[#ff3c00]/6 to-transparent blur-[82px]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 opacity-[0.02] [background-image:radial-gradient(circle_at_center,white_0.8px,transparent_0.8px)] [background-size:3px_3px]" />

      {/* Content */}
      <div className="relative z-10 flex h-screen w-full items-center justify-center">
        <div className="max-w-3xl text-center">
          {/* Main headline with gradient and glow */}
          <motion.div
            className="mb-8 relative inline-block"
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <motion.h2
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.25 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-display italic font-bold leading-[0.9] tracking-[-0.02em]"
              style={{
                backgroundImage: 'linear-gradient(to right, #ffffff 0%, #ffffff 58%, #ff6a00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 38px rgba(255, 106, 0, 0.32)',
                filter: 'drop-shadow(0 0 18px rgba(255, 106, 0, 0.25))',
              }}
              data-animate-item="headline"
            >
              Something is coming.
            </motion.h2>
            {/* Pulsing glow effect behind headline */}
            <motion.div
              className="absolute inset-0 blur-[80px] pointer-events-none"
              animate={{ opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                backgroundImage: 'radial-gradient(circle at center, rgba(255, 106, 0, 0.4) 0%, rgba(255, 106, 0, 0.1) 40%, transparent 70%)',
                borderRadius: '100%',
              }}
            />
          </motion.div>

          {/* Subtitle with muted gray */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
            className="mt-12 text-lg sm:text-xl font-sans font-light tracking-widest text-white/50"
            data-animate-item="subtitle"
          >
            Not for everyone.
          </motion.p>

          {/* Glowing divider line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.34, ease: 'easeOut' }}
            className="mt-16 flex justify-center"
          >
            <div className="relative h-0.5 w-24 bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent" style={{
              boxShadow: '0 0 20px rgba(255, 106, 0, 0.6), 0 0 40px rgba(255, 106, 0, 0.3)',
            }} data-animate-item="divider">
              {/* Sweep light effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                style={{
                  animation: 'sweep 4s ease-in-out infinite',
                  filter: 'blur(2px)',
                  opacity: 0.5,
                }}
              />
            </div>
          </motion.div>

          {/* Feature lines with staggered animation */}
          <motion.div
            ref={revealRef}
            className="mt-16 space-y-6 sm:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {features.map((feature, index) => (
              <motion.p
                key={index}
                whileHover={{ opacity: 0.9, y: -1 }}
                className="text-sm sm:text-base font-sans font-medium tracking-[0.16em] text-white/35 uppercase transition-all duration-300 hover:[text-shadow:0_0_16px_rgba(255,106,0,0.35)]"
                data-animate-item={`feature-${index}`}
                variants={itemVariants}
                style={{
                  letterSpacing: '0.16em',
                }}
              >
                {feature}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Add animation keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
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
