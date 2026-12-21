import { seededRandom } from "@/lib/random";

/**
 * Faint connected-node network behind dark heroes, echoing the wireframe bus.
 * Links of equal strength share one path, which keeps the markup small.
 */

const WIDTH = 1600;
const HEIGHT = 1000;
const LINK_DISTANCE = 210;

function buildNetwork(seed: number) {
  const rand = seededRandom(seed);
  const points = Array.from({ length: 64 }, () => ({
    x: Math.round(rand() * WIDTH),
    y: Math.round(rand() * HEIGHT),
    r: Math.round((1.5 + rand() * 3) * 10) / 10,
  }));
  /** Path data for the links, keyed by stroke opacity. */
  const links = new Map<number, string>();
  points.forEach((a, i) => {
    points.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d >= LINK_DISTANCE) return;
      const opacity = Math.round((1 - d / LINK_DISTANCE) * 0.22 * 100) / 100;
      links.set(
        opacity,
        `${links.get(opacity) ?? ""}M${a.x} ${a.y}L${b.x} ${b.y}`,
      );
    });
  });
  const dots = points
    .map(
      ({ x, y, r }) =>
        `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`,
    )
    .join("");
  return { links: [...links], dots };
}

export function PlexusBackdrop({ seed = 11 }: { seed?: number }) {
  const { links, dots } = buildNetwork(seed);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Red glow pooling behind the illustration, gold kick on the left */}
      <div className="animate-glow-drift absolute top-[12%] right-[-10%] h-[44rem] w-[44rem] rounded-full bg-brand/30 blur-[140px]" />
      <div className="absolute bottom-[-20rem] left-[-12rem] h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-[140px]" />

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_90%_80%_at_60%_40%,#000_35%,transparent_85%)]"
      >
        {links.map(([opacity, d]) => (
          <path
            key={opacity}
            d={d}
            stroke="#e5262c"
            strokeOpacity={opacity}
            strokeWidth="1"
          />
        ))}
        <path d={dots} fill="#a60002" fillOpacity="0.55" />
      </svg>

      {/* Fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
