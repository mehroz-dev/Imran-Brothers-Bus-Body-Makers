import { cn } from "@/lib/cn";

/**
 * Shared section header: mono eyebrow in gold, serif title with an optional
 * accent phrase in brand red, and a sans intro line.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  /** Phrase rendered in the accent colour after the title. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-gold uppercase">
          <span className="h-px w-8 bg-current" />
          {eyebrow}
          {align === "center" ? <span className="h-px w-8 bg-current" /> : null}
        </p>
      ) : null}
      <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-brand-bright">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
