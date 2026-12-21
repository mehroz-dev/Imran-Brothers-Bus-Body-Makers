"use client";

import { useEffect, useRef } from "react";

/**
 * Renders a number and counts it up once on mount.
 * The final value is server-rendered, so it reads correctly without JS.
 */
const DURATION_MS = 1600;

export function CountUp({ value, delay }: { value: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Skip when motion is reduced, or when the page loads in a background tab
    // (animation frames are paused there, which would leave the stat at 0).
    if (
      document.hidden ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delay;
      const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = String(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    el.textContent = "0";
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
