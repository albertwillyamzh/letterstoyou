'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

interface MusicControlProps {
  audioUrl?: string;
  trackTitle?: string;
  autoPlayTriggered?: boolean;
}

export const MusicControl: React.FC<MusicControlProps> = ({
  audioUrl = '/music/serta-mulia.mp3',
  trackTitle = 'Serta Mulia — Sal Priadi',
  autoPlayTriggered = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isWebAudioActive, setIsWebAudioActive] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{ oscillators: OscillatorNode[]; gainNode: GainNode } | null>(null);
  const fadeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Restore session preferences on mount
  useEffect(() => {
    try {
      const savedMute = sessionStorage.getItem('music_muted');
      if (savedMute !== null) {
        setIsMuted(savedMute === 'true');
      }
    } catch {
      // sessionStorage unavailable fallback
    }
  }, []);

  // Web Audio Synthesizer Fallback if audio file is missing or blocked
  const startWebAudioSynth = useCallback((targetVolume = 0.25) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (synthNodesRef.current) return;

      // Warm acoustic ambient chords for Sal Priadi - Serta Mulia inspired harmony
      const freqs = [196.0, 246.94, 293.66, 392.0, 493.88]; // G3, B3, D4, G4, B4 (G Major harmony)
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.08 * targetVolume, ctx.currentTime + 1.5);
      masterGain.connect(ctx.destination);

      const oscillators: OscillatorNode[] = [];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Shimmer modulation
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.2 + idx * 0.05;
        lfoGain.gain.value = 0.015;
        lfo.connect(lfoGain.gain);
        lfo.start();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        oscGain.gain.value = 0.25 / freqs.length;

        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        oscillators.push(osc);
      });

      synthNodesRef.current = { oscillators, gainNode: masterGain };
      setIsWebAudioActive(true);
    } catch {
      // Graceful error ignore
    }
  }, []);

  const stopWebAudioSynth = useCallback(() => {
    if (synthNodesRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      synthNodesRef.current.gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      setTimeout(() => {
        synthNodesRef.current?.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {}
        });
        synthNodesRef.current = null;
        setIsWebAudioActive(false);
      }, 300);
    }
  }, []);

  // Smooth Volume Fade In (Target: 25% / 0.25)
  const fadeInAudio = useCallback((targetVol = 0.25) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    const step = 0.02;
    const intervalTime = 80; // Fade over ~1.5s

    if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);

    fadeTimerRef.current = setInterval(() => {
      if (!audio) {
        if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
        return;
      }
      if (audio.volume + step < targetVol) {
        audio.volume += step;
      } else {
        audio.volume = targetVol;
        if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      }
    }, intervalTime);
  }, []);

  const playAudio = useCallback(async () => {
    if (audioRef.current && !hasError) {
      try {
        audioRef.current.muted = isMuted;
        await audioRef.current.play();
        fadeInAudio(0.25);
        setIsPlaying(true);
        sessionStorage.setItem('music_paused', 'false');
      } catch {
        // Fallback to Web Audio synth if HTML5 audio fails
        startWebAudioSynth(0.25);
        setIsPlaying(true);
        sessionStorage.setItem('music_paused', 'false');
      }
    } else {
      startWebAudioSynth(0.25);
      setIsPlaying(true);
      sessionStorage.setItem('music_paused', 'false');
    }
  }, [isMuted, hasError, fadeInAudio, startWebAudioSynth]);

  const pauseAudio = useCallback(() => {
    if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopWebAudioSynth();
    setIsPlaying(false);
    try {
      sessionStorage.setItem('music_paused', 'true');
    } catch {}
  }, [stopWebAudioSynth]);

  // Handle CTA trigger from IntroScene ("See what I made")
  useEffect(() => {
    if (autoPlayTriggered) {
      const isPausedInSession = sessionStorage.getItem('music_paused') === 'true';
      if (!isPausedInSession) {
        playAudio();
      }
    }
  }, [autoPlayTriggered, playAudio]);

  // Handle Mute toggle & session persistence
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      sessionStorage.setItem('music_muted', String(nextMuted));
    } catch {}

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    if (synthNodesRef.current && audioCtxRef.current) {
      synthNodesRef.current.gainNode.gain.setValueAtTime(
        nextMuted ? 0 : 0.08 * 0.25,
        audioCtxRef.current.currentTime
      );
    }
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  };

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center space-x-2">
      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        onCanPlay={() => setIsAudioLoaded(true)}
        onError={() => {
          setHasError(true);
          // Graceful error fallback to synth if playback was requested
          if (isPlaying) startWebAudioSynth(0.25);
        }}
      />

      {/* Music Control Bar */}
      <div className="flex items-center space-x-1.5 p-1.5 rounded-full bg-slate-900/85 backdrop-blur-xl border border-slate-700/60 shadow-xl shadow-slate-950/80">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlayPause}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="p-2 rounded-full text-slate-300 hover:text-amber-300 hover:bg-slate-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400/50"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-amber-300" />
          ) : (
            <Play className="w-4 h-4 text-slate-300" />
          )}
        </button>

        {/* Mute/Unmute Button */}
        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          className="p-2 rounded-full text-slate-300 hover:text-amber-300 hover:bg-slate-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400/50"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-slate-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-amber-300" />
          )}
        </button>

        {/* Credit Badge */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-950/60 border border-slate-800/80 text-xs font-medium text-slate-300">
          <Music className={`w-3.5 h-3.5 ${isPlaying && !isMuted ? 'text-amber-300 animate-pulse' : 'text-slate-500'}`} />
          <span className="tracking-wide">{trackTitle}</span>
        </div>
      </div>
    </div>
  );
};
