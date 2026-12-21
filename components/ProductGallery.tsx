"use client";

import Image from "next/image";
import { useState } from "react";
import { BusIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export type GalleryImage = { src: string; alt: string };

/** Default views shown as placeholders until the client's photos arrive. */
const DEFAULT_VIEWS = ["Exterior", "Front", "Side", "Interior", "Seating"];

/**
 * Store-style gallery: a large main image with a strip of thumbnails
 * (vertical on desktop, horizontal on mobile). Hovering a real photo on
 * desktop zooms into the point under the cursor.
 *
 * With no `images`, every slot shows the shared "Photo coming soon"
 * placeholder, labelled with the view it is meant for.
 */
export function ProductGallery({
  images = [],
  name,
  className,
}: {
  images?: GalleryImage[];
  /** Product name, used in alt text and labels. */
  name: string;
  className?: string;
}) {
  const slots =
    images.length > 0
      ? images.map((image) => ({ image, label: image.alt }))
      : DEFAULT_VIEWS.map((label) => ({ image: undefined, label }));

  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const current = slots[active];
  const count = slots.length;

  const go = (step: number) => {
    setActive((index) => (index + step + count) % count);
    setZoom(null);
  };

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col-reverse gap-3 sm:gap-4 lg:flex-row",
        className,
      )}
    >
      {/* Thumbnails */}
      <ul
        aria-label={`${name} photos`}
        className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 lg:mx-0 lg:w-20 lg:shrink-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {slots.map((slot, index) => (
          <li key={slot.label + index} className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setActive(index);
                setZoom(null);
              }}
              onMouseEnter={() => setActive(index)}
              aria-label={`Show ${slot.label}`}
              aria-current={index === active}
              className={cn(
                "relative grid h-16 w-16 place-items-center overflow-hidden rounded-xl border bg-neutral-800/60 text-white/40 transition sm:h-20 sm:w-20",
                index === active
                  ? "border-brand-bright shadow-[0_0_0_3px_rgb(229_38_44/0.25)]"
                  : "border-white/10 hover:border-white/30",
              )}
            >
              {slot.image ? (
                <Image
                  src={slot.image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <>
                  <BusIcon className="h-5 w-5" />
                  <span className="absolute inset-x-0 bottom-1 truncate px-1 text-center font-mono text-[8px] tracking-wider text-white/50 uppercase">
                    {slot.label}
                  </span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>

      {/* Main image */}
      <div className="relative min-w-0 flex-1">
        <div
          className={cn(
            "group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/10 bg-neutral-800/60",
            current.image && "lg:cursor-zoom-in",
          )}
          onMouseMove={(event) => {
            if (!current.image) return;
            const rect = event.currentTarget.getBoundingClientRect();
            setZoom({
              x: ((event.clientX - rect.left) / rect.width) * 100,
              y: ((event.clientY - rect.top) / rect.height) * 100,
            });
          }}
          onMouseLeave={() => setZoom(null)}
        >
          {current.image ? (
            <Image
              key={current.image.src}
              src={current.image.src}
              alt={current.image.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-200 ease-out"
              style={
                zoom
                  ? {
                      transform: "scale(2)",
                      transformOrigin: `${zoom.x}% ${zoom.y}%`,
                    }
                  : undefined
              }
            />
          ) : (
            <div
              role="img"
              aria-label={`${name}, ${current.label}: Photo coming soon`}
              className="flex h-full flex-col items-center justify-center gap-3 text-center text-white/45"
            >
              <BusIcon className="h-10 w-10" />
              <span className="font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">
                {current.label}
              </span>
              <span className="text-sm">Photo coming soon</span>
            </div>
          )}

          {/* Counter */}
          <span className="absolute top-4 left-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] tracking-wide text-white/75 backdrop-blur">
            {active + 1} / {count}
          </span>

          {/* Previous / next */}
          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition hover:bg-brand sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition hover:bg-brand sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                <Chevron direction="right" />
              </button>
            </>
          ) : null}
        </div>

        {current.image ? (
          <p className="mt-3 hidden text-center text-xs text-white/40 lg:block">
            Hover over the photo to zoom in
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
