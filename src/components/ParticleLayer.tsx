import React, { useEffect, useRef } from 'react';
import { ParticleBurstKind, ParticleManager } from '../effects/ParticleManager';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  ambient?: boolean;
  ring?: boolean;
  gravity?: number;
}

interface ParticleLayerProps {
  enabled: boolean;
  lowPerformance: boolean;
}

const PALETTES: Record<ParticleBurstKind, string[]> = {
  correct: ['#65D9A1', '#F2C66D', '#FFF6D6'],
  unlock: ['#F2C66D', '#9B7BFF', '#5ED9D1', '#FFF5CC'],
  levelup: ['#F2C66D', '#B695FF', '#FFE999', '#5ED9D1'],
  coins: ['#F2C66D', '#FFE48C', '#D99B32'],
  crystal_shatter: ['#9B7BFF', '#5ED9D1', '#D4C2FF'],
  achievement: ['#F2C66D', '#FFF3BE', '#9B7BFF'],
  favorite: ['#FF7DA8', '#F2C66D', '#FFD1E0'],
};

export const ParticleLayer: React.FC<ParticleLayerProps> = ({ enabled, lowPerformance }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed ambient stardust
    const ambientCount = !enabled ? 0 : lowPerformance ? 16 : 42;
    const ambientColors = ['#F2C66D', '#9B7BFF', '#5ED9D1', '#FFFFFF'];
    for (let i = 0; i < ambientCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.35,
        size: 1 + Math.random() * 2.2,
        alpha: 0.2 + Math.random() * 0.5,
        life: 0,
        maxLife: 999999,
        color: ambientColors[i % ambientColors.length],
        ambient: true,
      });
    }

    const unsub = ParticleManager.subscribe((ev) => {
      if (!enabled) return;
      const cx = (ev.x ?? 0.5) * canvas.width;
      const cy = (ev.y ?? 0.45) * canvas.height;
      const palette = PALETTES[ev.kind];
      const baseCount =
        ev.kind === 'unlock' || ev.kind === 'levelup'
          ? 52
          : ev.kind === 'coins'
          ? 18
          : 26;
      const count = lowPerformance ? Math.ceil(baseCount * 0.45) : baseCount;

      if (ev.kind === 'unlock' || ev.kind === 'levelup' || ev.kind === 'achievement') {
        particles.push({
          x: cx,
          y: cy,
          vx: 0,
          vy: 0,
          size: 18,
          alpha: 0.85,
          life: 0,
          maxLife: 45,
          color: ev.kind === 'unlock' ? '#F2C66D' : '#9B7BFF',
          ring: true,
        });
      }

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = ev.kind === 'coins' ? 3 + Math.random() * 4 : 2 + Math.random() * 6.5;
        particles.push({
          x: cx,
          y: cy,
          vx: ev.kind === 'coins' ? (canvas.width * 0.72 - cx) / 36 + (Math.random() - 0.5) * 3 : Math.cos(angle) * speed,
          vy: ev.kind === 'coins' ? (44 - cy) / 36 - 2 - Math.random() * 2 : Math.sin(angle) * speed - 1.2,
          size: ev.kind === 'coins' ? 5 : 2.5 + Math.random() * 4,
          alpha: 1,
          life: 0,
          maxLife: 36 + Math.random() * 34,
          color: palette[i % palette.length],
          gravity: ev.kind === 'coins' ? 0.06 : 0.08,
        });
      }
    });

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.ambient) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        p.life++;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        if (p.ring) {
          ctx.globalAlpha = (1 - progress) * 0.7;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 4 * (1 - progress) + 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + progress * 220, 0, Math.PI * 2);
          ctx.stroke();
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.gravity) p.vy += p.gravity;
        p.vx *= 0.985;
        ctx.globalAlpha = Math.max(0, 1 - progress);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    if (enabled) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      unsub();
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled, lowPerformance]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
    />
  );
};
