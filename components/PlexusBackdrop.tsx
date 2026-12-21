/**
 * Faint connected-node network behind dark heroes, echoing the wireframe bus.
 * Points come from a seeded PRNG so server and client markup always match.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WIDTH = 1600;
const HEIGHT = 1000;
const LINK_DISTANCE = 210;

function buildNetwork(seed: number) {
  const rand = mulberry32(seed);
  const points = Array.from({ length: 64 }, () => ({
    x: Math.round(rand() * WIDTH),
    y: Math.round(rand() * HEIGHT),
    r: Math.round((1.5 + rand() * 3) * 10) / 10,
  }));
  const links: Array<[number, number, number]> = [];
  points.forEach((a, i) => {
    points.slice(i + 1).forEach((b, offset) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK_DISTANCE) links.push([i, i + 1 + offset, 1 - d / LINK_DISTANCE]);
    });
  });
  return { points, links };
}

export function PlexusBackdrop({ seed = 11 }: { seed?: number }) {
  const { points, links } = buildNetwork(seed);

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
        {links.map(([a, b, strength], i) => (
          <line
            key={i}
            x1={points[a].x}
            y1={points[a].y}
            x2={points[b].x}
            y2={points[b].y}
            stroke="#e5262c"
            strokeOpacity={Math.round(strength * 0.22 * 100) / 100}
            strokeWidth="1"
          />
        ))}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="#a60002"
            fillOpacity="0.55"
          />
        ))}
      </svg>

      {/* Fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
