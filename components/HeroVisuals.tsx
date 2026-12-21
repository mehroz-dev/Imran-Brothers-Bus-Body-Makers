import { BusWireframe } from "@/components/BusWireframe";
import { BusIcon, ServiceIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

/*
 * Right-hand visuals for the inner-page heroes. They share the home hero's
 * language: glowing red wireframe lines, pulsing nodes and liquid-glass tags.
 */

type Tag = { label: string; detail?: string; className: string };

/** Glass label like the home hero's spec tags. */
function GlassTag({ tag, index }: { tag: Tag; index: number }) {
  return (
    <div
      className={cn(
        "liquid-glass animate-hero-rise absolute hidden overflow-hidden rounded-xl border border-white/10 px-3.5 py-2.5 sm:block",
        tag.className,
      )}
      style={{ animationDelay: `${700 + index * 180}ms` }}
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

const ORBIT_NODES = [20, 95, 160, 230, 300];

/**
 * Concentric glowing rings with orbiting nodes around a glass core.
 * Used for About (the founding year), Contact (the workshop pin) and
 * the service pages (the service icon).
 */
export function OrbitEmblem({
  children,
  tags = [],
}: {
  children: React.ReactNode;
  tags?: Tag[];
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[30rem] lg:max-w-[34rem]">
      <div
        aria-hidden
        className="animate-glow-drift absolute inset-[18%] rounded-full bg-brand/35 blur-[80px]"
      />

      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="orbit-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e5262c" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#e5262c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="120" fill="url(#orbit-core)" />
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="rgb(255 255 255 / 0.08)"
          strokeDasharray="2 6"
        />
        <circle
          cx="200"
          cy="200"
          r="96"
          fill="none"
          stroke="rgb(229 38 44 / 0.35)"
        />
        {/* Spokes from the core out to the middle ring */}
        {ORBIT_NODES.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={200 + 96 * Math.cos(rad)}
              y1={200 + 96 * Math.sin(rad)}
              x2={200 + 150 * Math.cos(rad)}
              y2={200 + 150 * Math.sin(rad)}
              stroke="rgb(229 38 44 / 0.4)"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      {/* Middle ring turns slowly, carrying its nodes */}
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="animate-orbit absolute inset-0 h-full w-full overflow-visible"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="rgb(229 38 44 / 0.55)"
          strokeWidth="1.2"
          strokeDasharray="60 14 4 14"
        />
        {ORBIT_NODES.map((deg, index) => {
          const rad = (deg * Math.PI) / 180;
          const x = 200 + 150 * Math.cos(rad);
          const y = 200 + 150 * Math.sin(rad);
          return (
            <g key={deg}>
              <circle
                cx={x}
                cy={y}
                r="9"
                fill="rgb(229 38 44 / 0.25)"
                className="animate-node-pulse"
                style={{ animationDelay: `${index * 0.6}s` }}
              />
              <circle cx={x} cy={y} r="3.2" fill="#ff5a5f" />
            </g>
          );
        })}
      </svg>

      {/* Outer ring turns the other way */}
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="animate-orbit-reverse absolute inset-0 h-full w-full overflow-visible"
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="rgb(201 164 108 / 0.35)"
          strokeWidth="1"
          strokeDasharray="1 22"
          strokeLinecap="round"
        />
        <circle cx="390" cy="200" r="3" fill="#c9a46c" />
        <circle cx="10" cy="200" r="2" fill="#c9a46c" opacity="0.6" />
      </svg>

      {/* Glass core */}
      <div className="liquid-glass absolute inset-[29%] grid place-items-center overflow-hidden rounded-full border border-white/15 shadow-[0_0_60px_-10px_rgb(229_38_44/0.6)]">
        <div className="relative text-center">{children}</div>
      </div>

      {tags.map((tag, index) => (
        <GlassTag key={tag.label} tag={tag} index={index} />
      ))}
    </div>
  );
}

type StackCard = {
  icon?: number;
  eyebrow: string;
  title: string;
  meta?: string;
  /** Large figure shown on the right of the card, e.g. a seat count. */
  figure?: string;
  figureLabel?: string;
};

/**
 * Staggered stack of glass cards, used for Products (bus types) and
 * Projects (completed builds).
 */
export function CardStack({ cards }: { cards: StackCard[] }) {
  const offsets = [
    "lg:translate-x-0",
    "lg:translate-x-12",
    "lg:translate-x-24",
    "lg:translate-x-8",
  ];

  return (
    <div className="relative mx-auto w-full max-w-xl py-4">
      <div
        aria-hidden
        className="animate-glow-drift absolute inset-x-[10%] inset-y-[15%] rounded-full bg-brand/30 blur-[90px]"
      />
      {/* Wire connecting the cards */}
      <span
        aria-hidden
        className="absolute top-10 bottom-10 left-9 w-px bg-linear-to-b from-brand-bright/0 via-brand-bright/60 to-brand-bright/0"
      />
      <ul className="relative space-y-4 lg:pr-24">
        {cards.map((card, index) => (
          <li
            key={card.title}
            className={cn("animate-hero-rise", offsets[index % offsets.length])}
            style={{ animationDelay: `${300 + index * 150}ms` }}
          >
            <div
              className="animate-float"
              style={{ animationDelay: `${index * -1.8}s` }}
            >
              <div className="liquid-glass flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 p-4 shadow-[0_20px_50px_-25px_rgb(0_0_0/0.9)] sm:p-5">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-brand/20 text-brand-bright shadow-[0_0_24px_-6px_rgb(229_38_44/0.8)]">
                  {card.icon === undefined ? (
                    <BusIcon className="h-6 w-6" />
                  ) : (
                    <ServiceIcon index={card.icon} className="h-5 w-5" />
                  )}
                </span>
                <div className="relative min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                    {card.eyebrow}
                  </p>
                  <p className="mt-0.5 truncate font-serif text-lg text-white sm:text-xl">
                    {card.title}
                  </p>
                  {card.meta ? (
                    <p className="mt-0.5 truncate text-xs text-white/50">
                      {card.meta}
                    </p>
                  ) : null}
                </div>
                {card.figure ? (
                  <div className="relative shrink-0 text-right">
                    <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {card.figure}
                    </p>
                    {card.figureLabel ? (
                      <p className="font-mono text-[10px] tracking-wide text-white/45 uppercase">
                        {card.figureLabel}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The home hero's wireframe coach with page-specific glass tags. */
export function BusVisual({ tags = [] }: { tags?: Tag[] }) {
  return (
    <div className="relative -mx-4 sm:mx-0 lg:-mr-12">
      <BusWireframe className="h-auto w-full drop-shadow-[0_0_40px_rgb(166_0_2/0.25)]" />
      {tags.map((tag, index) => (
        <GlassTag key={tag.label} tag={tag} index={index} />
      ))}
    </div>
  );
}
