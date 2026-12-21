import { cn } from "@/lib/cn";

export type Tag = { label: string; detail?: string; className: string };

/** Tag positions over the wireframe bus. */
export const BUS_TAG_POSITIONS = [
  "left-[8%] top-[8%]",
  "right-[6%] top-[22%]",
  "bottom-[6%] right-[10%]",
];

/** Tag positions around the orbit emblem. */
export const ORBIT_TAG_POSITIONS = [
  "left-0 top-[10%]",
  "right-0 bottom-[22%]",
  "left-[8%] bottom-[2%]",
];

/** Liquid-glass spec label floating over a hero visual. */
export function GlassTag({ tag, delay }: { tag: Tag; delay: number }) {
  return (
    <div
      className={cn(
        "liquid-glass animate-hero-rise absolute hidden overflow-hidden rounded-xl border border-white/10 px-3.5 py-2.5 sm:block",
        tag.className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="relative flex items-center gap-2 text-xs font-medium whitespace-nowrap text-white sm:text-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-bright shadow-[0_0_10px_2px_rgb(229_38_44/0.7)]" />
        {tag.label}
      </p>
      {tag.detail ? (
        <p className="relative mt-0.5 pl-3.5 font-mono text-[10px] tracking-wide whitespace-nowrap text-white/50 uppercase">
          {tag.detail}
        </p>
      ) : null}
    </div>
  );
}
