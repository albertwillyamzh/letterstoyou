'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LetterSceneProps {
  heading: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
}

export const LetterScene: React.FC<LetterSceneProps> = ({
  heading,
  salutation,
  paragraphs,
  signOff,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="letter"
      className="relative py-24 sm:py-32 px-6 max-w-4xl mx-auto z-10"
      aria-label="The Birthday Letter Section"
    >
      {/* Intimate Ambient Lighting Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/6 blur-[150px] pointer-events-none" />

      {/* Header Tag */}
      <div className="text-center mb-12 sm:mb-16">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-4"
        >
          <Feather className="w-3.5 h-3.5 text-amber-300" />
          <span>BIRTHDAY NOTE</span>
        </motion.div>
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif text-slate-100 font-normal tracking-tight"
        >
          {heading}
        </motion.h2>
      </div>

      {/* Elegant Digital Note Container */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
        className="relative rounded-3xl p-8 sm:p-14 md:p-16 bg-slate-900/85 border border-slate-800 backdrop-blur-2xl shadow-[0_0_50px_rgba(255,209,102,0.08)] overflow-hidden"
      >
        {/* Subtle Corner Feather Detail */}
        <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-slate-700/50 flex items-center justify-center pointer-events-none opacity-40">
          <Feather className="w-5 h-5 text-amber-300/70" />
        </div>

        {/* Note Content */}
        <div className="relative z-10 max-w-2xl mx-auto space-y-6 sm:space-y-7 font-serif text-slate-200">
          {/* Salutation */}
          <motion.h3
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl sm:text-3xl font-medium text-amber-200 tracking-wide border-b border-slate-800 pb-4"
          >
            {salutation}
          </motion.h3>

          {/* Paragraphs revealed gradually on scroll */}
          {paragraphs.map((pText, idx) => (
            <motion.p
              key={idx}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.8, delay: 0.25 + idx * 0.1 }}
              className="text-base sm:text-lg font-light text-slate-200/95 leading-relaxed tracking-wide"
            >
              {pText}
            </motion.p>
          ))}

          {/* Sign Off */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="pt-6 border-t border-slate-800"
          >
            <span className="text-lg sm:text-xl font-normal text-amber-200 tracking-wide font-serif">
              {signOff}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
