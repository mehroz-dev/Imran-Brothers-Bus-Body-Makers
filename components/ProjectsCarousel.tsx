"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 3000;

/**
 * One-row horizontal carousel. Moves forward one card every 3 seconds and
 * loops back to the start. Pauses while hovered, focused or touched, when
 * the tab is hidden, and never auto-moves under reduced motion.
 */
export function ProjectsCarousel({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);
  // Number of stops the track can scroll to (cards minus those in view, plus one).
  const [stops, setStops] = useState(items.length);

  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({ left: index * step(), behavior: "smooth" });
    },
    [step],
  );

  const move = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      const atStart = track.scrollLeft <= 4;
      if (direction === 1 && atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else if (direction === -1 && atStart) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollBy({ left: direction * step(), behavior: "smooth" });
      }
    },
    [step],
  );

  // Track the current stop and how many stops there are, for the dots.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const size = step();
      if (size <= 0) return;
      const visible = Math.max(1, Math.round((track.clientWidth + 1) / size));
      const count = Math.max(1, items.length - visible + 1);
      setStops(count);
      setActive(Math.min(count - 1, Math.round(track.scrollLeft / size)));
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [step, items.length]);

  // Auto-advance.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!pausedRef.current && document.visibilityState === "visible") {
        move(1);
      }
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [move]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <ul
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, index) => (
          <li
            key={index}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)] [&>*]:w-full"
          >
            {child}
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {Array.from({ length: stops }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === active}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === active
                  ? "w-8 bg-brand-bright"
                  : "w-2 bg-white/20 hover:bg-white/40",
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <ArrowButton direction="left" onClick={() => move(-1)} />
          <ArrowButton direction="right" onClick={() => move(1)} />
        </div>
      </div>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Previous project" : "Next project"}
      className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white/[0.03] text-ink transition hover:border-brand hover:bg-brand hover:text-white"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
