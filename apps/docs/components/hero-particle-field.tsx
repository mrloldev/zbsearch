'use client';

import { useEffect, useRef } from 'react';

/**
 * Dotted wireframe mountain range, rebuilt for density and smooth motion.
 *
 * - Dense point grid (~10k dots) with tiny radii, like the brand graphic
 * - Terrain is layered smooth sines (fBm-style) with irrational frequency
 *   ratios so the surface rolls without visible repetition
 * - Motion is a single slow horizontal drift plus a gentle swell; every
 *   point moves continuously — no shearing or snapping
 * - Respects prefers-reduced-motion (renders one static frame)
 */

const COLS = 220;
const ROWS = 46;

function surface(x: number, z: number, t: number) {
  const drift = t * 0.35;
  const e =
    Math.sin(x * 1.61 + drift + z * 1.7) * 0.42 +
    Math.sin(x * 0.73 - z * 0.97 + drift * 0.62) * 0.5 +
    Math.sin((x + z) * 0.39 + drift * 0.4) * 0.28 +
    Math.sin(x * 3.11 + z * 0.51 - drift * 0.85) * 0.08;
  // Normalize to [0, 1] and lift the ridges slightly
  const n = (e + 1.28) / 2.56;
  return n * n * (3 - 2 * n); // smoothstep — rounds peaks and valleys
}

export function HeroParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let start = performance.now();

    let muted = '#7a7a7a';
    let background = '#0d0d0d';

    const readTheme = () => {
      const root = getComputedStyle(document.documentElement);
      muted = root.getPropertyValue('--color-fd-muted-foreground').trim() || muted;
      background = root.getPropertyValue('--color-fd-background').trim() || background;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTheme();
    };

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      // Seconds since mount — frame-rate independent, perfectly steady drift
      const t = reducedMotion ? 0 : (now - start) / 1000;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = muted;

      const horizonY = height * 0.3;
      const bottomY = height * 1.08;

      for (let row = 0; row <= ROWS; row++) {
        const depth = row / ROWS; // 0 = far, 1 = near
        const rowY = horizonY + (bottomY - horizonY) * depth ** 1.45;
        const spread = 0.96 + depth * 0.24;
        const amplitude = height * (0.1 + depth * 0.34);
        const z = depth * 5.2;
        const dotRadius = 0.45 + depth * 0.85;
        const baseAlpha = 0.12 + depth * 0.5;

        for (let col = 0; col <= COLS; col++) {
          const u = col / COLS;
          const elevation = surface(u * 19, z, t);
          const x = width * 0.5 + (u - 0.5) * width * spread;
          const y = rowY - elevation * amplitude;

          ctx.globalAlpha = Math.min(0.9, baseAlpha * (0.3 + elevation * 1.3));
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Fade into the page background toward the horizon
      const fade = ctx.createLinearGradient(0, 0, 0, height);
      fade.addColorStop(0, background);
      fade.addColorStop(0.28, `${background}d9`);
      fade.addColorStop(0.52, `${background}40`);
      fade.addColorStop(1, `${background}00`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, width, height);

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    resize();
    animationId = requestAnimationFrame(draw);

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden />;
}
