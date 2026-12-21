"use client";

import { useEffect, useRef } from "react";

/**
 * Renders a numeric stat like "54" and counts the number up once on mount.
 * The final value is server-rendered, so it reads correctly without JS.
 */
export function CountUp({
  value,
  duration = 1600,
  delay = 0,
}: {
  value: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null) return;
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
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    el.textContent = "0";
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, delay]);

  if (target === null) return <>{value}</>;

  return (
    <>
      <span ref={ref} className="tabular-nums">
        {target}
      </span>
      {suffix ? <span className="text-brand-bright">{suffix}</span> : null}
    </>
  );
}
