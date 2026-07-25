'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StarFieldProps {
  triggerShootingStar?: boolean;
  onShootingStarComplete?: () => void;
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  dx: number;
  dy: number;
  length: number;
  speed: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export const StarField: React.FC<StarFieldProps> = ({
  triggerShootingStar = false,
  onShootingStarComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animFrameIdRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const spawnShootingStar = useCallback((customStartPos?: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const startX = customStartPos ? customStartPos.x : Math.random() * canvas.width * 0.7;
    const startY = customStartPos ? customStartPos.y : Math.random() * canvas.height * 0.4;
    const angle = (Math.PI / 6) + (Math.random() * Math.PI / 12); // ~30-45 deg downward
    const speed = 12 + Math.random() * 8;

    shootingStarsRef.current.push({
      x: startX,
      y: startY,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      length: 120 + Math.random() * 80,
      speed,
      alpha: 1.0,
      life: 0,
      maxLife: 45 + Math.random() * 20,
    });
  }, []);

  // Handle external shooting star trigger
  useEffect(() => {
    if (triggerShootingStar) {
      spawnShootingStar();
      if (onShootingStarComplete) {
        const timer = setTimeout(() => {
          onShootingStarComplete();
        }, 1200);
        return () => clearTimeout(timer);
      }
    }
  }, [triggerShootingStar, spawnShootingStar, onShootingStarComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = prefersReducedMotion ? 40 : isMobile ? 80 : 180;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Re-initialize stars
      const newStars: Star[] = [];
      const colors = ['#F8FAFC', '#FFD166', '#F472B6', '#E2E8F0', '#93C5FD'];
      for (let i = 0; i < count; i++) {
        newStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.8 + 0.5,
          alpha: Math.random() * 0.7 + 0.3,
          baseAlpha: Math.random() * 0.6 + 0.2,
          twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      starsRef.current = newStars;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Random shooting star interval
    let shootingStarTimer: NodeJS.Timeout;
    if (!prefersReducedMotion) {
      const scheduleNextShootingStar = () => {
        const nextTime = 8000 + Math.random() * 12000;
        shootingStarTimer = setTimeout(() => {
          if (Math.random() > 0.3) {
            spawnShootingStar();
          }
          scheduleNextShootingStar();
        }, nextTime);
      };
      scheduleNextShootingStar();
    }

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background ambient gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGrad.addColorStop(0, '#070B18');
      bgGrad.addColorStop(0.5, '#0B1124');
      bgGrad.addColorStop(1, '#070B18');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render Static & Twinkling Stars
      starsRef.current.forEach((star) => {
        if (!prefersReducedMotion) {
          star.alpha += star.twinkleSpeed;
          if (star.alpha > 1 || star.alpha < 0.1) {
            star.twinkleSpeed = -star.twinkleSpeed;
          }
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
        ctx.fill();

        // Subtle glow around larger stars
        if (star.size > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.alpha * 0.15;
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1.0;

      // Render Active Shooting Stars
      if (!prefersReducedMotion && shootingStarsRef.current.length > 0) {
        shootingStarsRef.current.forEach((sStar, index) => {
          sStar.x += sStar.dx;
          sStar.y += sStar.dy;
          sStar.life++;

          const tailX = sStar.x - (sStar.dx / sStar.speed) * sStar.length;
          const tailY = sStar.y - (sStar.dy / sStar.speed) * sStar.length;

          const sGrad = ctx.createLinearGradient(sStar.x, sStar.y, tailX, tailY);
          sGrad.addColorStop(0, '#FFFFFF');
          sGrad.addColorStop(0.2, '#FFD166');
          sGrad.addColorStop(1, 'rgba(244, 114, 182, 0)');

          ctx.beginPath();
          ctx.moveTo(sStar.x, sStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = sGrad;
          ctx.lineWidth = 2;
          ctx.globalAlpha = Math.max(0, 1 - sStar.life / sStar.maxLife);
          ctx.stroke();

          // Star head spark
          ctx.beginPath();
          ctx.arc(sStar.x, sStar.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          if (sStar.life >= sStar.maxLife) {
            shootingStarsRef.current.splice(index, 1);
          }
        });
        ctx.globalAlpha = 1.0;
      }

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (shootingStarTimer) clearTimeout(shootingStarTimer);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [prefersReducedMotion, spawnShootingStar]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
};
