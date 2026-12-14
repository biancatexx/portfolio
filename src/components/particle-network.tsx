import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type Dot = { x: number; y: number; vx: number; vy: number; pink: boolean };

/** cor dos pontos e linhas: branco e rosa da marca, discretos sobre o preto */
const WHITE = "255, 255, 255";
const PINK = "242, 211, 236";

/**
 * Fundo de pontos que se movem devagar e se ligam por linhas quando ficam próximos.
 * Perto do mouse, os pontos se ligam ao cursor e são puxados de leve.
 * Para quando sai da tela e fica parado para quem pediu menos movimento.
 */
export function ParticleNetwork({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    const mouse = { x: 0, y: 0, active: false };
    let frame = 0;
    let visible = true;

    const linkDistance = () => (width < 640 ? 110 : 150);
    const mouseDistance = () => (width < 640 ? 140 : 190);

    function resize() {
      const rect = area!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // quantidade proporcional à área, com teto para não pesar
      const count = Math.min(70, Math.round((width * height) / 20000));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        pink: i % 4 === 0,
      }));
      if (reduced) draw();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const link = linkDistance();
      const reach = mouseDistance();

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx!.strokeStyle = `rgba(${WHITE}, ${0.07 * (1 - d / link)})`;
            ctx!.lineWidth = 0.8;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }

        if (mouse.active) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < reach) {
            ctx!.strokeStyle = `rgba(${PINK}, ${0.3 * (1 - d / reach)})`;
            ctx!.lineWidth = 0.8;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(mouse.x, mouse.y);
            ctx!.stroke();
          }
        }
      }

      for (const p of dots) {
        ctx!.fillStyle = p.pink ? `rgba(${PINK}, 0.5)` : `rgba(${WHITE}, 0.25)`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.pink ? 1.6 : 1.2, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function step() {
      const reach = mouseDistance();
      for (const p of dots) {
        // puxão leve em direção ao mouse
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < reach && d > 1) {
            p.vx += (dx / d) * 0.005;
            p.vy += (dy / d) * 0.005;
          }
        }
        // limita a velocidade para o movimento continuar calmo
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.35) {
          p.vx *= 0.35 / speed;
          p.vy *= 0.35 / speed;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    function start() {
      if (!reduced && visible && !frame) frame = requestAnimationFrame(step);
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    const onMove = (e: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(area);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    viewObserver.observe(area);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className,
      )}
    />
  );
}
