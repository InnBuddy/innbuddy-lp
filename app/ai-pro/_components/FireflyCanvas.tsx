'use client';

import { useEffect, useRef } from 'react';

interface FireflyCanvasProps {
  count?: number;
  className?: string;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  glowRadius: number;
  color: [number, number, number];
  phase: number;
  pulseSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  trail: { x: number; y: number }[];
}

const NEON_PALETTE: [number, number, number][] = [
  [56, 189, 248],  // fluorescent sky cyan
  [34, 211, 238],  // electric aqua
  [45, 212, 191],  // neon teal
  [163, 230, 53],  // fluorescent lime
  [217, 249, 157], // soft firefly lime-yellow
  [52, 211, 153],  // luminous emerald
];

function createFirefly(width: number, height: number): Firefly {
  const color = NEON_PALETTE[Math.floor(Math.random() * NEON_PALETTE.length)];
  const isLarge = Math.random() > 0.72;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * (isLarge ? 0.42 : 0.28),
    vy: (Math.random() - 0.5) * (isLarge ? 0.34 : 0.24) - 0.08,
    radius: isLarge ? 2.4 + Math.random() * 1.4 : 1.2 + Math.random() * 1.1,
    glowRadius: isLarge ? 24 + Math.random() * 18 : 12 + Math.random() * 10,
    color,
    phase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.012 + Math.random() * 0.022,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.008 + Math.random() * 0.014,
    swayAmp: 0.18 + Math.random() * 0.32,
    trail: [],
  };
}

export default function FireflyCanvas({
  count = 42,
  className = '',
}: FireflyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let fireflies: Firefly[] = [];
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scaledCount = width < 640 ? Math.max(16, Math.floor(count * 0.55)) : count;
      fireflies = Array.from({ length: scaledCount }, () =>
        createFirefly(width, height)
      );
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of fireflies) {
        const [r, g, b] = f.color;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.glowRadius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
        grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.16)`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (const f of fireflies) {
        f.phase += f.pulseSpeed;
        f.swayPhase += f.swaySpeed;

        f.x += f.vx + Math.sin(f.swayPhase) * f.swayAmp;
        f.y += f.vy + Math.cos(f.swayPhase * 0.85) * (f.swayAmp * 0.7);

        const pad = f.glowRadius;
        let wrapped = false;
        if (f.x < -pad) {
          f.x = width + pad;
          wrapped = true;
        } else if (f.x > width + pad) {
          f.x = -pad;
          wrapped = true;
        }
        if (f.y < -pad) {
          f.y = height + pad;
          wrapped = true;
        } else if (f.y > height + pad) {
          f.y = -pad;
          wrapped = true;
        }

        if (wrapped) {
          f.trail = [];
        } else {
          f.trail.push({ x: f.x, y: f.y });
          if (f.trail.length > 9) f.trail.shift();
        }

        const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(f.phase));
        const [r, g, b] = f.color;

        // ほのかな残光トレイル
        if (f.trail.length > 1) {
          for (let i = 0; i < f.trail.length - 1; i++) {
            const pt = f.trail[i];
            const ratio = (i + 1) / f.trail.length;
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${ratio * pulse * 0.14})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, f.radius * ratio * 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 外側の蛍光ハロー
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.glowRadius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.72 * pulse})`);
        grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${0.26 * pulse})`);
        grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${0.06 * pulse})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // 中心の光芯
        ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * pulse})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (prefersReduced) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawStatic();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}