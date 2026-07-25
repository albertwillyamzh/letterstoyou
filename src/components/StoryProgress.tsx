'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Sparkles, Feather, Sun, Star } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';

const sections = [
  { id: 'hero', label: 'Intro', icon: Sparkles },
  { id: 'note', label: 'Note', icon: Feather },
  { id: 'wishes', label: 'Wishes', icon: Sun },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'wish', label: 'Wish', icon: Star },
];

export const StoryProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeSection = useActiveSection(sections.map((s) => s.id));

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const current = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, current)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-900/60 z-50">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(255,209,102,0.6)]"
          style={{ width: `${scrollProgress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Story progress"
        />
      </div>

      {/* Floating Dock Navigation */}
      <nav
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-3 py-2 rounded-full bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 shadow-2xl shadow-slate-950/80 flex items-center space-x-1 sm:space-x-2"
        aria-label="Story scene navigation"
      >
        {sections.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className={`relative px-3 py-1.5 rounded-full flex items-center space-x-1.5 text-xs font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${
                isActive
                  ? 'bg-amber-400/15 text-amber-300 border border-amber-400/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
              <span className="hidden md:inline-block">{sec.label}</span>
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-400"></span>
              )}
            </button>
          );
        })}

        <div className="h-4 w-px bg-slate-700/60 mx-1 hidden sm:block"></div>

        {/* Quick Skip to Letter shortcut */}
        <button
          onClick={() => scrollToSection('letter')}
          className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-rose-500/20 border border-amber-400/40 text-amber-300 hover:text-white hover:border-amber-400/70 text-xs font-medium flex items-center space-x-1.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          aria-label="Read the birthday note"
        >
          <Mail className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline-block">Read Note</span>
        </button>
      </nav>
    </>
  );
};
