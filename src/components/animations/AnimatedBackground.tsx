"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };
type Packet = { a: number; b: number; t: number; speed: number };

const LINK_DIST = 122;
const MAX_PACKETS = 4;

/**
 * Ambient "intelligent system" backdrop — a sparse network of drifting nodes
 * with occasional data packets traveling between them.
 * Canvas-based for performance; static under prefers-reduced-motion.
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = !document.hidden;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with viewport area; fewer nodes on small screens.
      const count = Math.max(26, Math.min(84, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
      }));
      packets = [];
    };

    const neighbors = () => {
      const pairs: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (dx * dx + dy * dy < LINK_DIST * LINK_DIST) pairs.push([i, j]);
        }
      }
      return pairs;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const pairs = neighbors();

      // Connection lines
      ctx.lineWidth = 1;
      for (const [a, b] of pairs) {
        const dx = nodes[a].x - nodes[b].x;
        const dy = nodes[a].y - nodes[b].y;
        const alpha = (1 - Math.sqrt(dx * dx + dy * dy) / LINK_DIST) * 0.07;
        ctx.strokeStyle = `rgba(148, 178, 210, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      }

      // Nodes
      for (const n of nodes) {
        ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Data packets
      for (const p of packets) {
        const a = nodes[p.a];
        const b = nodes[p.b];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const fade = Math.sin(p.t * Math.PI);
        ctx.fillStyle = `rgba(34, 211, 238, ${0.45 * fade})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      packets = packets.filter((p) => p.t <= 1);
      if (packets.length < MAX_PACKETS && Math.random() < 0.03) {
        const pairs = neighbors();
        if (pairs.length > 0) {
          const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
          packets.push({
            a,
            b,
            t: 0,
            speed: 0.006 + Math.random() * 0.01,
          });
        }
      }
      for (const p of packets) p.t += p.speed;

      draw();
      if (running) raf = requestAnimationFrame(step);
    };

    const onVisibility = () => {
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running && !reduced) raf = requestAnimationFrame(step);
    };

    resize();
    draw(); // first paint

    if (reduced) return; // static render only

    const ro = new ResizeObserver(resize);
    ro.observe(document.body);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      {/* Fine engineering grid, radially masked so it fades toward edges */}
      <div
        aria-hidden
        className="grid-bg pointer-events-none fixed inset-0 -z-20 opacity-50"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 100%)",
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      />
    </>
  );
}
