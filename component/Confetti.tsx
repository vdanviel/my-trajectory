"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  shape: "rect" | "circle";
  life: number;
};

export default function Confetti({ colors }: { colors: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const palette = colors.length > 0 ? colors : ["#f59e0b", "#3b82f6", "#10b981", "#ef4444"];
    const count = reduced ? 0 : 140;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: width * 0.2 + Math.random() * width * 0.6,
      y: height * 0.25 + Math.random() * height * 0.1,
      vx: (Math.random() - 0.5) * 10,
      vy: -Math.random() * 10 - 4,
      size: 6 + Math.random() * 8,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      shape: Math.random() > 0.5 ? "rect" : "circle",
      life: 1,
    }));

    if (reduced) {
      // Static celebratory burst for reduced-motion users.
      ctx.clearRect(0, 0, width, height);
      const staticCount = 36;
      for (let i = 0; i < staticCount; i++) {
        const angle = (i / staticCount) * Math.PI * 2;
        const radius = Math.min(width, height) * 0.18 + (i % 3) * 18;
        const x = width / 2 + Math.cos(angle) * radius;
        const y = height * 0.35 + Math.sin(angle) * radius * 0.6;
        ctx.fillStyle = palette[i % palette.length];
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      const timeout = window.setTimeout(() => ctx.clearRect(0, 0, width, height), 1800);
      return () => window.clearTimeout(timeout);
    }

    let raf = 0;
    let start = 0;
    const duration = 2600;

    const draw = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.vy += 0.18;
        p.vx *= 0.995;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.life = Math.max(0, 1 - elapsed / duration);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (elapsed < duration) {
        raf = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [colors]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    />
  );
}