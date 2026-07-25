'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface EndingSceneProps {
  headline: string;
  supportingText: string;
  playfulLine?: string;
  replayText: string;
  senderName: string;
}

export const EndingScene: React.FC<EndingSceneProps> = ({
  headline,
  supportingText,
  playfulLine,
  replayText,
  senderName,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="ending"
      className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 text-center py-24 z-10"
      aria-label="Ending Scene"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[160px] pointer-events-none" />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
      >
        {/* Subtle Decorative Star Icon */}
        <div className="mb-6 p-3 rounded-full bg-slate-900/60 border border-slate-800">
          <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl font-serif text-slate-100 font-normal tracking-tight mb-6 leading-tight">
          {headline}
        </h2>

        {/* Supporting Text */}
        <p className="text-lg sm:text-xl font-serif font-light text-slate-300/90 leading-relaxed mb-4">
          “{supportingText}”
        </p>

        {/* Final Playful Line */}
        {playfulLine && (
          <p className="text-base sm:text-lg font-serif font-light text-amber-200/80 italic mb-10">
            {playfulLine}
          </p>
        )}

        {/* Replay Button */}
        <motion.button
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? {} : { scale: 0.96 }}
          onClick={handleReplay}
          className="group inline-flex items-center space-x-3 px-7 py-3.5 rounded-full bg-slate-900/90 border border-amber-400/40 text-amber-200 hover:text-white hover:border-amber-300 hover:shadow-[0_0_30px_rgba(255,209,102,0.25)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label="Play it again from the beginning"
        >
          <RotateCcw className="w-4 h-4 text-amber-300 group-hover:-rotate-90 transition-transform duration-500" />
          <span className="text-sm font-medium tracking-wide uppercase">{replayText}</span>
        </motion.button>
      </motion.div>
    </section>
  );
};
