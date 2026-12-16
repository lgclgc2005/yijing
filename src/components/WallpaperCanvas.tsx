import React, { useEffect, useRef } from 'react';
import { renderWallpaperToCanvas } from '../data/wallpaperArt';

// Real painterly artworks extracted from the reference mockups
const REAL_WALLPAPER_ASSETS: Record<string, { standard: string; vertical?: string; thumb?: string }> = {
  wp_01: {
    standard: '/assets/game/wp_01_cloud.jpg',
    vertical: '/assets/game/wp_01_vertical.jpg',
  },
  wp_02: {
    standard: '/assets/game/wp_02_tabby.jpg',
    thumb: '/assets/game/wp_02_home.jpg',
  },
  wp_03: {
    standard: '/assets/game/wp_03_peaks.jpg',
    thumb: '/assets/game/wp_03_home.jpg',
  },
  wp_04: {
    standard: '/assets/game/wp_04_future.jpg',
  },
  wp_05: {
    standard: '/assets/game/wp_05_astral.jpg',
  },
  wp_06: {
    standard: '/assets/game/wp_06_fairy.jpg',
  },
  wp_21: {
    standard: '/assets/game/wp_21_starlight.jpg',
  },
};

export function getRealWallpaperSrc(
  wallpaperId: string,
  variant: 'standard' | 'vertical' | 'thumb' = 'standard'
): string | null {
  const entry = REAL_WALLPAPER_ASSETS[wallpaperId];
  if (!entry) return null;
  if (variant === 'vertical' && entry.vertical) return entry.vertical;
  if (variant === 'thumb' && entry.thumb) return entry.thumb;
  return entry.standard;
}

interface WallpaperCanvasProps {
  wallpaperId: string;
  locked?: boolean;
  width?: number;
  height?: number;
  variant?: 'standard' | 'vertical' | 'thumb';
  className?: string;
}

export const WallpaperCanvas: React.FC<WallpaperCanvasProps> = ({
  wallpaperId,
  locked = false,
  width = 640,
  height = 800,
  variant = 'standard',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const realSrc = getRealWallpaperSrc(wallpaperId, variant);

  useEffect(() => {
    // Only render procedural canvas when there is no real painterly asset OR when locked
    // (when locked, even real painterly assets render as a heavily blurred low-res silhouette on canvas so no sharp HD asset is exposed in DOM)
    if (realSrc && !locked) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (realSrc && locked) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const img = new Image();
      img.onload = () => {
        const w = canvas.width;
        const h = canvas.height;
        const off = document.createElement('canvas');
        off.width = 44;
        off.height = Math.max(32, Math.round((44 * h) / Math.max(1, w)));
        const offCtx = off.getContext('2d');
        if (offCtx) {
          // Cover crop
          const scale = Math.max(off.width / img.width, off.height / img.height);
          const sw = off.width / scale;
          const sh = off.height / scale;
          const sx = (img.width - sw) / 2;
          const sy = (img.height - sh) / 2;
          offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, off.width, off.height);
          ctx.clearRect(0, 0, w, h);
          ctx.save();
          ctx.filter = 'blur(16px) brightness(0.46) saturate(0.78)';
          ctx.drawImage(off, -18, -18, w + 36, h + 36);
          ctx.restore();
          ctx.fillStyle = 'rgba(15, 16, 30, 0.36)';
          ctx.fillRect(0, 0, w, h);
        }
      };
      img.onerror = () => {
        renderWallpaperToCanvas(canvas, wallpaperId, { locked: true });
      };
      img.src = realSrc;
      return;
    }

    renderWallpaperToCanvas(canvas, wallpaperId, { locked });
  }, [wallpaperId, locked, width, height, realSrc]);

  if (realSrc && !locked) {
    return (
      <img
        src={realSrc}
        alt="高清壁纸画面"
        draggable={false}
        className={`block w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-label={locked ? '未解锁壁纸预览' : '高清壁纸画面'}
      className={`block w-full h-full object-cover ${className}`}
    />
  );
};
