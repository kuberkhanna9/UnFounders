'use client';

import { useState } from 'react';
import { isValidEmail } from '../../lib/utils';

export const Hero = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      setMessage('Please enter a valid email');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setMessage('Welcome to the waitlist! 🚀');
    setEmail('');
    setIsLoading(false);
    
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16"
    >
      {/* Gradient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-t from-orange-600/20 via-orange-500/5 to-transparent blur-3xl" />
      </div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" /%3E%3C/filter%3E%3Crect width="400" height="400" fill="white" filter="url(%23noiseFilter)" /%3E%3C/svg%3E")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Label */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 border border-orange-500/50 rounded-full text-xs font-semibold text-orange-400 bg-orange-500/5">
            REDEFINING BUILDER CULTURE
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-6">
          unfounders
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-lg mx-auto leading-relaxed">
          A movement for builders who think differently.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="mb-12 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 whitespace-nowrap"
          >
            {isLoading ? 'Joining...' : 'Join Now'}
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className={`text-sm font-medium mb-8 ${message.includes('Welcome') ? 'text-green-400' : 'text-orange-400'}`}>
            {message}
          </p>
        )}

        {/* Social Proof */}
        <div className="text-gray-400 text-sm">
          <p>2,143 builders already waiting</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-gray-500 uppercase tracking-widest">Scroll</p>
          <div className="w-6 h-10 border border-gray-500 rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-gray-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};
