'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface WishSceneProps {
  headline: string;
  buttonText: string;
  fulfilledMessage: string;
  subtext: string;
  onTriggerShootingStar: () => void;
}

export const WishScene: React.FC<WishSceneProps> = ({
  headline,
  buttonText,
  fulfilledMessage,
  subtext,
  onTriggerShootingStar,
}) => {
  const [isWished, setIsWished] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleMakeWish = () => {
    if (isWished) return;

    setIsWished(true);
    onTriggerShootingStar();

    // Subtle celebratory particle burst (gold & soft blue)
    if (!prefersReducedMotion) {
      try {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#FFD166', '#F8FAFC', '#93C5FD', '#F472B6'],
          ticks: 140,
          gravity: 0.8,
          scalar: 0.85,
          shapes: ['circle'],
        });
      } catch {
        // Fallback gracefully
      }
    }
  };

  return (
    <section
      id="wish"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center py-24 z-10"
      aria-label="Interactive Wish Section"
    >
      {/* Section Tag */}
      <motion.p
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-xs uppercase tracking-widest text-amber-300/90 font-medium mb-3"
      >
        ONE LAST THING…
      </motion.p>

      <motion.h2
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl sm:text-6xl font-serif text-slate-100 font-normal tracking-tight mb-8"
      >
        {headline === 'One last thing…' ? 'Make a wish.' : headline}
      </motion.h2>

      {/* Interactive Wish Star Button */}
      <div className="relative my-8">
        <AnimatePresence mode="wait">
          {!isWished ? (
            <motion.button
              key="wish-button"
              initial={prefersReducedMotion ? { scale: 1 } : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              whileHover={prefersReducedMotion ? {} : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
              onClick={handleMakeWish}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleMakeWish();
                }
              }}
              className="group relative flex flex-col items-center p-8 rounded-full bg-slate-900/80 border border-amber-400/50 shadow-[0_0_40px_rgba(255,209,102,0.25)] hover:shadow-[0_0_60px_rgba(255,209,102,0.45)] backdrop-blur-xl transition-all duration-500 focus:outline-none focus:ring-4 focus:ring-amber-300/60"
              aria-label="Make a wish by activating this star"
            >
              <div className="relative mb-3">
                <Star className="w-16 h-16 text-amber-300 fill-amber-400/30 group-hover:fill-amber-300 group-hover:scale-110 transition-all duration-300 animate-pulse" />
                <Sparkles className="w-6 h-6 text-amber-200 absolute -top-2 -right-2 animate-bounce" />
              </div>
              <span className="text-sm font-medium tracking-wider uppercase text-amber-200 group-hover:text-white">
                {buttonText}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="wish-fulfilled"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              className="p-8 sm:p-12 rounded-3xl bg-slate-900/80 border border-amber-400/40 backdrop-blur-xl shadow-2xl max-w-lg mx-auto flex flex-col items-center"
            >
              <div className="mb-4 p-3 rounded-full bg-amber-400/10 border border-amber-400/30">
                <Sparkles className="w-8 h-8 text-amber-300 animate-pulse" />
              </div>
              <p className="text-xl sm:text-2xl font-serif text-amber-100 font-light leading-relaxed mb-3">
                “{fulfilledMessage}”
              </p>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">
                Wish sent to the night sky
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isWished && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs sm:text-sm text-slate-400 font-light tracking-wide max-w-md"
        >
          {subtext}
        </motion.p>
      )}
    </section>
  );
};
