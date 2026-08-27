"use client";

import { useEffect, useRef } from "react";

/** Soft cyan glow that trails the cursor. Desktop pointers only, very subtle. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      x += (tx - x) * 0.075;
      y += (ty - y) * 0.075;
      const el = ref.current;
      if (el) {
        el.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden size-[640px] rounded-full opacity-[0.04] md:block"
      style={{
        background:
          "radial-gradient(circle, #22d3ee 0%, rgba(167, 139, 250, 0.4) 35%, transparent 65%)",
        filter: "blur(48px)",
      }}
    />
  );
}
