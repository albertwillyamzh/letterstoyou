'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface IntroSceneProps {
  onOpenStory: () => void;
  headline: string;
  buttonText: string;
  subtext: string;
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  onOpenStory,
  headline,
  buttonText,
  subtext,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    setIsOpen(true);
    onOpenStory();

    // Scroll smoothly to Hero scene after fade animation
    setTimeout(() => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070B18] px-6 text-center select-none"
        >
          {/* Subtle Background Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
          <div className="absolute w-[350px] h-[350px] rounded-full bg-rose-500/5 blur-[100px] pointer-events-none" />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10 max-w-lg mx-auto flex flex-col items-center"
          >
            {/* Elegant Icon Badge */}
            <motion.div
              initial={prefersReducedMotion ? { scale: 1 } : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8 p-4 rounded-full bg-slate-900/60 border border-slate-800 shadow-xl shadow-amber-500/5 backdrop-blur-md"
            >
              <Sparkles className="w-8 h-8 text-amber-300 animate-pulse" />
            </motion.div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-slate-100 tracking-tight leading-tight mb-8">
              {headline}
            </h1>

            {/* CTA Button */}
            <motion.button
              whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              onClick={handleOpen}
              className="group relative inline-flex items-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-rose-400 text-slate-950 font-medium text-lg shadow-[0_0_25px_rgba(255,209,102,0.35)] hover:shadow-[0_0_35px_rgba(255,209,102,0.55)] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-amber-300/50"
            >
              <span>{buttonText}</span>
              <Sparkles className="w-5 h-5 text-slate-950 transition-transform duration-300 group-hover:rotate-12" />
            </motion.button>

            {/* Audio notice */}
            <p className="mt-6 text-xs sm:text-sm text-slate-400/80 font-light tracking-wide">
              {subtext}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
