'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Star } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface HeroSceneProps {
  greeting: string;
  recipient: string;
  supportingCopy: string;
  scrollPrompt: string;
  birthdayDate: string;
  onTriggerShootingStar?: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  greeting,
  recipient,
  supportingCopy,
  scrollPrompt,
  birthdayDate,
  onTriggerShootingStar,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Trigger subtle shooting star animation after name appears
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onTriggerShootingStar) {
        onTriggerShootingStar();
      }
    }, 1400);
    return () => clearTimeout(timer);
  }, [onTriggerShootingStar]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20 pb-16 overflow-hidden"
      aria-label="Hero Scene"
    >
      {/* Soft Ambient Radial Light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-400/5 blur-[140px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Date Tag */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/60 border border-slate-700/50 backdrop-blur-md mb-8"
        >
          <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-400/30" />
          <span className="text-xs uppercase tracking-widest text-amber-200/90 font-medium">
            {birthdayDate} • Special Edition
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-slate-300 font-light tracking-wide mb-3"
        >
          {greeting}
        </motion.h2>

        {/* Recipient Name - Cinematic Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-7xl md:text-8xl font-serif font-normal text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-amber-200 to-rose-200 tracking-tight leading-none mb-8 filter drop-shadow-[0_0_35px_rgba(255,209,102,0.2)]"
        >
          {recipient}
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl font-light text-slate-300/90 max-w-2xl leading-relaxed mb-12"
        >
          “{supportingCopy}”
        </motion.p>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer text-slate-400 hover:text-amber-300 transition-colors"
        onClick={() => {
          const nextSection = document.getElementById('note');
          if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-xs font-light uppercase tracking-widest text-slate-400">
          {scrollPrompt}
        </span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-amber-300" />
        </motion.div>
      </motion.div>
    </section>
  );
};
