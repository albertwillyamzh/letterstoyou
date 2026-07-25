'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface NoteSceneProps {
  sectionTitle: string;
  paragraphs: string[];
}

export const NoteScene: React.FC<NoteSceneProps> = ({
  sectionTitle,
  paragraphs,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="note"
      className="relative py-24 sm:py-32 px-6 max-w-4xl mx-auto text-center z-10"
      aria-label="Small Note Section"
    >
      {/* Subtle Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />

      {/* Header Badge */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/60 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-6"
      >
        <Feather className="w-3.5 h-3.5 text-amber-300" />
        <span>NOTE</span>
      </motion.div>

      <motion.h2
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl sm:text-5xl font-serif text-slate-100 font-normal tracking-tight mb-12 sm:mb-16"
      >
        {sectionTitle}
      </motion.h2>

      {/* Paragraphs revealed gradually as visitor scrolls */}
      <div className="space-y-8 sm:space-y-10 max-w-2xl mx-auto">
        {paragraphs.map((pText, idx) => (
          <motion.p
            key={idx}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: idx * 0.18 }}
            className="text-lg sm:text-2xl font-serif font-light text-slate-200/90 leading-relaxed tracking-wide italic border-l-2 border-amber-400/40 pl-6 py-2 text-left sm:text-center sm:border-l-0 sm:pl-0"
          >
            “{pText}”
          </motion.p>
        ))}
      </div>
    </section>
  );
};
