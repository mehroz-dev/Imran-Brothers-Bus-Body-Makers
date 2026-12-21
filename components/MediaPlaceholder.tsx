import { BusIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

/**
 * Stand-in for every photo and video spot until the client's own media is
 * ready: a neutral grey box with a bus icon and a short label.
 */
export function MediaPlaceholder({
  kind = "photo",
  caption,
  className,
}: {
  kind?: "photo" | "video";
  /** Optional small caption above the label, e.g. "Before" or "After". */
  caption?: string;
  className?: string;
}) {
  const label = kind === "video" ? "Video coming soon" : "Photo coming soon";

  return (
    <div
      role="img"
      aria-label={caption ? `${caption}: ${label}` : label}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-white/10 bg-neutral-800/60 text-center text-white/45",
        className,
      )}
    >
      <BusIcon className="h-10 w-10" />
      {caption ? (
        <span className="font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">
          {caption}
        </span>
      ) : null}
      <span className="text-sm">{label}</span>
    </div>
  );
}
