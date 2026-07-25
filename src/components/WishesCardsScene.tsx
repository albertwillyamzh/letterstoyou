'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Check, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WishCardItem } from '@/data/story';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface WishesCardsSceneProps {
  sectionTitle: string;
  allOpenedMessage: string;
  items: WishCardItem[];
}

export const WishesCardsScene: React.FC<WishesCardsSceneProps> = ({
  sectionTitle,
  allOpenedMessage,
  items,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [openedIds, setOpenedIds] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ [key: string]: { x: number; y: number } }>({});
  
  const triggerRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = items.find((item) => item.id === activeId);

  // Handle Escape key to close modal & trap focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeId) {
        closeCard();
      }
    };
    if (activeId) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      // Focus modal close button after open
      setTimeout(() => modalCloseRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeId]);

  const openCard = (item: WishCardItem) => {
    const isFirstTime = !openedIds.has(item.id);
    setActiveId(item.id);

    setOpenedIds((prev) => {
      const next = new Set(prev);
      next.add(item.id);
      return next;
    });

    // Particle burst on first-time open
    if (isFirstTime && !prefersReducedMotion) {
      try {
        confetti({
          particleCount: 25,
          spread: 50,
          origin: { y: 0.5 },
          colors: ['#FFD166', '#F8FAFC', '#93C5FD'],
          ticks: 120,
          gravity: 0.8,
          scalar: 0.8,
          shapes: ['circle'],
        });
      } catch {}
    }
  };

  const closeCard = () => {
    const closedId = activeId;
    setActiveId(null);
    if (closedId && triggerRefs.current[closedId]) {
      setTimeout(() => triggerRefs.current[closedId]?.focus(), 100);
    }
  };

  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoverPos((prev) => ({ ...prev, [id]: { x, y } }));
  };

  return (
    <section
      id="wishes"
      className="relative py-24 sm:py-32 px-6 max-w-5xl mx-auto z-10"
      aria-label="Interactive Birthday Wishes Section"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/60 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>WISHES</span>
        </motion.div>
        
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif text-slate-100 font-normal tracking-tight mb-6"
        >
          {sectionTitle}
        </motion.h2>

        {/* Progress Tracker Label */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs font-medium"
        >
          <Star className="w-3 h-3 text-amber-300 fill-amber-300/40" />
          <span>{openedIds.size} of {items.length} wishes opened</span>
        </motion.div>
      </div>

      {/* 2x2 Grid of Closed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {items.map((item, index) => {
          const isOpened = openedIds.has(item.id);
          const pos = hoverPos[item.id];

          return (
            <motion.button
              key={item.id}
              ref={(el) => {
                triggerRefs.current[item.id] = el;
              }}
              layoutId={prefersReducedMotion ? undefined : `card-${item.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={prefersReducedMotion ? {} : { y: -4, scale: 1.01 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              onClick={() => openCard(item)}
              onMouseMove={(e) => handleMouseMove(item.id, e)}
              aria-label={`${isOpened ? 'Read again' : 'Open'} wish ${item.number}: ${item.title}`}
              className="group relative text-left p-8 sm:p-10 rounded-2xl bg-slate-900/80 border border-amber-400/30 backdrop-blur-xl shadow-xl hover:border-amber-400/60 hover:shadow-[0_0_35px_rgba(255,209,102,0.15)] transition-colors duration-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {/* Desktop Mouse Follower Radial Glow */}
              {pos && (
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"
                  style={{
                    background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgba(255, 209, 102, 0.08), transparent 60%)`,
                  }}
                />
              )}

              {/* Background Subtle Stars */}
              <div className="absolute top-4 right-4 text-slate-800 pointer-events-none opacity-20">
                <Star className="w-20 h-20" />
              </div>

              {/* Top Row: Number & Status Icon */}
              <div className="relative z-10 flex items-center justify-between mb-8">
                <span className="text-xs font-mono font-medium tracking-widest text-amber-300/80 px-2.5 py-1 rounded-md bg-slate-950/60 border border-slate-800">
                  {item.number}
                </span>

                {isOpened ? (
                  <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-medium">
                    <Check className="w-3.5 h-3.5 text-amber-300" />
                    <span>Opened</span>
                  </div>
                ) : (
                  <div className="p-2 rounded-full bg-slate-950/60 border border-slate-800 text-amber-300 group-hover:scale-110 transition-transform duration-300">
                    <Star className="w-4 h-4 text-amber-300 fill-amber-400/20" />
                  </div>
                )}
              </div>

              {/* Card Label */}
              <div className="relative z-10 mb-6">
                <p className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1">
                  {item.shortLabel}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif text-slate-100 font-medium group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Bottom Action Prompt */}
              <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-amber-300/90 group-hover:text-amber-200">
                <span>{isOpened ? 'Read again' : 'Tap to open'}</span>
                <span className="text-base group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Message revealed after all 4 cards are opened */}
      <AnimatePresence>
        {openedIds.size === items.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-amber-400/30 text-center backdrop-blur-xl max-w-xl mx-auto"
          >
            <Sparkles className="w-5 h-5 text-amber-300 mx-auto mb-3 animate-pulse" />
            <p className="text-base sm:text-lg font-serif italic text-amber-100 font-light leading-relaxed">
              “{allOpenedMessage}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Opened Card Modal Overlay */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="opened-card-title"
          >
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeCard}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Expanded Modal Card */}
            <motion.div
              layoutId={prefersReducedMotion ? undefined : `card-${activeItem.id}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 sm:p-12 rounded-3xl bg-slate-900 border border-amber-400/50 shadow-[0_0_60px_rgba(255,209,102,0.2)] backdrop-blur-2xl text-left"
            >
              {/* Close Button */}
              <button
                ref={modalCloseRef}
                onClick={closeCard}
                aria-label="Close wish card"
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-400/50 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Top Header */}
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-xs font-mono font-medium tracking-widest text-amber-300 px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30">
                  WISH {activeItem.number}
                </span>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                  {activeItem.shortLabel}
                </span>
              </div>

              {/* Title & Message */}
              <motion.h3
                id="opened-card-title"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-2xl sm:text-3xl font-serif text-amber-100 font-medium mb-6 leading-tight"
              >
                {activeItem.title}
              </motion.h3>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-xl font-light text-slate-200/95 font-serif leading-relaxed tracking-wide mb-8 border-l-2 border-amber-400/40 pl-4"
              >
                “{activeItem.message}”
              </motion.p>

              {/* Modal Footer Note */}
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-light">
                <span>Press ESC or tap outside to close</span>
                <div className="flex items-center space-x-1 text-amber-300/80">
                  <Star className="w-3.5 h-3.5 fill-amber-300/30" />
                  <span>Celestial Wish</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
