/**
 * Low-poly wireframe coach, drawn as a 3D model projected to SVG: glowing
 * edges, translucent facets, pulsing nodes, and a particle field. Everything
 * is computed at render time on the server, so the client only gets markup
 * plus CSS animations.
 */

type V3 = [number, number, number];
type Tier = "main" | "detail" | "far";

// Bus dimensions in metres-ish units: x = length (0 is the front),
// y = height, z = width (0 is the near side).
const W = 2.55;
const FRONT_WHEEL = 2.4;
const REAR_WHEEL = 9.4;
const WHEEL_Y = 0.45;
const GROUND = -0.1;

// Camera: front of the bus toward the viewer on the left, viewed from above.
const YAW = (36 * Math.PI) / 180;
const PITCH = (13 * Math.PI) / 180;
const DISTANCE = 21;
const FOCAL = 900;
const CENTER: V3 = [6, 1.7, W / 2];

function project([x, y, z]: V3): [number, number] {
  const px = x - CENTER[0];
  const py = y - CENTER[1];
  const pz = z - CENTER[2];
  const xr = px * Math.cos(YAW) - pz * Math.sin(YAW);
  const zr = px * Math.sin(YAW) + pz * Math.cos(YAW);
  const yr = py * Math.cos(PITCH) + zr * Math.sin(PITCH);
  const depth = zr * Math.cos(PITCH) - py * Math.sin(PITCH) + DISTANCE;
  return [(FOCAL * xr) / depth, (-FOCAL * yr) / depth];
}

/** Deterministic PRNG so server and client markup always match. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildModel() {
  const segments: Array<{ a: V3; b: V3; tier: Tier }> = [];
  const facets: Array<{ pts: V3[]; opacity: number }> = [];

  const seg = (a: V3, b: V3, tier: Tier = "main") =>
    segments.push({ a, b, tier });
  const chain = (pts: V3[], tier: Tier = "main", closed = false) => {
    for (let i = 0; i < pts.length - 1; i++) seg(pts[i], pts[i + 1], tier);
    if (closed) seg(pts[pts.length - 1], pts[0], tier);
  };
  const ring = (
    cx: number,
    cy: number,
    z: number,
    r: number,
    sides: number,
    from = 0,
    to = Math.PI * 2,
  ): V3[] =>
    Array.from({ length: sides + 1 }, (_, i) => {
      const t = from + ((to - from) * i) / sides;
      return [cx + Math.cos(t) * r, cy + Math.sin(t) * r, z] as V3;
    });

  // Side profile, shared by the near (z = 0) and far (z = W) sides.
  const profile = (z: number) => ({
    A: [0.25, 0.35, z] as V3, // front, bottom
    B: [0, 0.8, z] as V3, // bumper
    C: [0.03, 1.6, z] as V3, // windscreen base
    D: [0.32, 3.12, z] as V3, // windscreen top
    E: [0.9, 3.4, z] as V3, // roof, front
    F: [11.6, 3.4, z] as V3, // roof, rear
    G: [12, 3.02, z] as V3, // rear, top
    H: [12, 0.35, z] as V3, // rear, bottom
  });
  const n = profile(0);
  const f = profile(W);

  // Near-side outline, with wheel arches cut into the sill.
  chain([n.A, n.B, n.C, n.D, n.E, n.F, n.G, n.H]);
  const arch = (cx: number) => ring(cx, 0.35, 0, 0.74, 8, 0, Math.PI);
  const rearArch = arch(REAR_WHEEL);
  const frontArch = arch(FRONT_WHEEL);
  seg(n.H, rearArch[0]);
  chain(rearArch);
  seg(rearArch[rearArch.length - 1], frontArch[0]);
  chain(frontArch);
  seg(frontArch[frontArch.length - 1], n.A);

  // Far side: only its upper silhouette reads clearly.
  chain([f.B, f.C, f.D, f.E, f.F, f.G], "far");
  chain([f.G, f.H, [0.25, 0.35, W]], "far");

  // Edges joining the two sides.
  for (const key of ["B", "C", "D", "E", "F", "G"] as const) {
    seg(n[key], f[key], key === "G" ? "far" : "main");
  }
  seg(n.A, f.A, "far");

  // Front face: split windscreen, destination board, bumper, lights, grille.
  const mid = W / 2;
  seg([0.03, 1.6, mid], [0.32, 3.12, mid]);
  seg(n.C, [0.32, 3.12, mid], "detail");
  seg([0.03, 1.6, mid], f.D, "detail");
  seg([0.28, 2.88, 0], [0.28, 2.88, W], "detail");
  seg([0.01, 1.05, 0], [0.01, 1.05, W], "detail");
  for (const z0 of [0.15, W - 0.65]) {
    chain(
      [
        [0.01, 1.12, z0],
        [0.01, 1.12, z0 + 0.5],
        [0.02, 1.36, z0 + 0.5],
        [0.02, 1.36, z0],
      ],
      "main",
      true,
    );
  }
  for (const y of [1.2, 1.3]) seg([0.015, y, 0.8], [0.015, y, W - 0.8], "detail");

  // Wing mirror.
  chain(
    [
      [0.32, 2.75, 0],
      [0.05, 2.95, -0.45],
      [0.05, 2.35, -0.45],
    ],
    "detail",
  );

  // Roof: triangulated strip plus the AC unit.
  const roofXs = [0.9, 2.4, 3.9, 5.4, 6.9, 8.4, 9.9, 11.6];
  roofXs.forEach((x, i) => {
    if (i > 0 && i < roofXs.length - 1) seg([x, 3.4, 0], [x, 3.4, W], "detail");
    if (i < roofXs.length - 1) {
      const next = roofXs[i + 1];
      const [za, zb] = i % 2 ? [0, W] : [W, 0];
      seg([x, 3.4, za], [next, 3.4, zb], "detail");
      if (i % 3 === 1)
        facets.push({
          pts: [
            [x, 3.4, za],
            [next, 3.4, zb],
            [next, 3.4, za],
          ],
          opacity: 0.29,
        });
    }
  });
  const ac = { x0: 4.2, x1: 7.2, z0: 0.5, z1: W - 0.5, y0: 3.4, y1: 3.72 };
  const acTop: V3[] = [
    [ac.x0 + 0.15, ac.y1, ac.z0],
    [ac.x1, ac.y1, ac.z0],
    [ac.x1, ac.y1, ac.z1],
    [ac.x0 + 0.15, ac.y1, ac.z1],
  ];
  chain(acTop, "main", true);
  seg([ac.x0, ac.y0, ac.z0], acTop[0]);
  seg([ac.x1, ac.y0, ac.z0], acTop[1]);
  seg([ac.x0, ac.y0, ac.z1], acTop[3], "far");
  seg([ac.x0, ac.y0, ac.z0], [ac.x1, ac.y0, ac.z0]);
  seg([ac.x0, ac.y0, ac.z0], [ac.x0, ac.y0, ac.z1], "detail");
  seg(acTop[0], acTop[2], "detail");
  facets.push({ pts: [acTop[0], acTop[1], acTop[2]], opacity: 0.22 });

  // Near side: window band with a glint across each pane.
  const paneXs = [1.5, 2.95, 4.4, 5.85, 7.3, 8.75, 10.2, 11.35];
  const winLow = 1.95;
  const winHigh = 3.05;
  seg([paneXs[0], winLow, 0], [paneXs.at(-1)!, winLow, 0]);
  seg([paneXs[0], winHigh, 0], [paneXs.at(-1)!, winHigh, 0]);
  paneXs.forEach((x, i) => {
    seg([x, winLow, 0], [x, winHigh, 0], i === 0 || i === paneXs.length - 1 ? "main" : "detail");
    if (i < paneXs.length - 1) {
      const next = paneXs[i + 1];
      seg([x + 0.35, winLow, 0], [next - 0.1, winHigh, 0], "detail");
      if (i % 2 === 0)
        facets.push({
          pts: [
            [x, winLow, 0],
            [x + 0.35, winLow, 0],
            [next - 0.1, winHigh, 0],
            [x, winHigh, 0],
          ],
          opacity: 0.18,
        });
    }
  });

  // Front door.
  chain(
    [
      [0.45, 0.45, 0],
      [0.45, 3.0, 0],
      [1.32, 3.0, 0],
      [1.32, 0.45, 0],
    ],
    "detail",
  );
  seg([0.88, 0.45, 0], [0.88, 3.0, 0], "detail");
  seg([0.45, 1.9, 0], [1.32, 1.9, 0], "detail");

  // Low-poly zig-zag between the belt line and the sill.
  const beltLow = 1.22;
  seg([1.32, beltLow, 0], [12, beltLow, 0], "detail");
  paneXs.forEach((x, i) => {
    if (i === paneXs.length - 1) return;
    const bottom: V3 = [(x + paneXs[i + 1]) / 2, beltLow, 0];
    seg([x, winLow, 0], bottom, "detail");
    seg(bottom, [paneXs[i + 1], winLow, 0], "detail");
    if (i % 2 === 1)
      facets.push({
        pts: [[x, winLow, 0], bottom, [paneXs[i + 1], winLow, 0]],
        opacity: 0.4,
      });
  });

  // Luggage bays between the axles.
  const bays = [3.45, 5.1, 6.75, 8.4];
  seg([bays[0], 0.5, 0], [bays.at(-1)!, 0.5, 0], "detail");
  seg([bays[0], 1.08, 0], [bays.at(-1)!, 1.08, 0], "detail");
  bays.forEach((x) => seg([x, 0.5, 0], [x, 1.08, 0], "detail"));
  seg([bays[1], 0.5, 0], [bays[2], 1.08, 0], "detail");
  facets.push({
    pts: [
      [bays[1], 0.5, 0],
      [bays[2], 0.5, 0],
      [bays[2], 1.08, 0],
    ],
    opacity: 0.32,
  });

  // Engine grille at the rear.
  for (const y of [0.62, 0.78, 0.94]) seg([10.35, y, 0], [11.7, y, 0], "detail");

  // Wheels: low-poly rims with spokes to the hub.
  for (const cx of [FRONT_WHEEL, REAR_WHEEL]) {
    const rim = ring(cx, WHEEL_Y, -0.03, 0.55, 10);
    const hub = ring(cx, WHEEL_Y, -0.05, 0.2, 5);
    chain(rim);
    chain(hub, "detail");
    hub.slice(0, 5).forEach((p, i) => seg(p, rim[i * 2], "detail"));
  }

  // Sill facets over the front of the body, like the reference's filled planes.
  facets.push({ pts: [n.B, n.C, [0.45, 1.9, 0], [0.45, 0.45, 0]], opacity: 0.25 });
  facets.push({ pts: [n.C, n.D, [0.32, 3.12, mid], [0.03, 1.6, mid]], opacity: 0.18 });

  const nodes: V3[] = [
    n.B,
    n.D,
    n.E,
    n.F,
    n.H,
    f.E,
    [FRONT_WHEEL, WHEEL_Y, -0.05],
    [REAR_WHEEL, WHEEL_Y, -0.05],
    acTop[1],
    [paneXs[4], winLow, 0],
  ];

  return { segments, facets, nodes };
}

const TIER_STYLE: Record<Tier, { opacity: number; width: number }> = {
  main: { opacity: 0.95, width: 1.4 },
  detail: { opacity: 0.6, width: 1 },
  far: { opacity: 0.3, width: 1 },
};

const fmt = (v: number) => Math.round(v * 10) / 10;

export function BusWireframe({ className }: { className?: string }) {
  const { segments, facets, nodes } = buildModel();

  // Fit the viewBox around the projected body.
  const projected = segments.flatMap(({ a, b }) => [project(a), project(b)]);
  const xs = projected.map((p) => p[0]);
  const ys = projected.map((p) => p[1]);
  const pad = 70;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const width = Math.max(...xs) - Math.min(...xs) + pad * 2;
  const height = Math.max(...ys) - Math.min(...ys) + pad * 2;

  // Ground grid under the bus, faded out by a radial mask.
  const grid: Array<[V3, V3]> = [];
  for (let x = -4; x <= 16; x += 2) grid.push([[x, GROUND, -3], [x, GROUND, 6]]);
  for (let z = -3; z <= 6; z += 1.5) grid.push([[-4, GROUND, z], [16, GROUND, z]]);
  const shadow: V3[] = [
    [-0.3, GROUND, -0.3],
    [12.4, GROUND, -0.3],
    [12.4, GROUND, W + 0.3],
    [-0.3, GROUND, W + 0.3],
  ];

  const rand = mulberry32(7);
  const particles = Array.from({ length: 38 }, () => ({
    x: minX + rand() * width,
    y: minY + rand() * height,
    r: 1.4 + rand() * 1.8,
    delay: rand() * 4,
  }));

  const toPoints = (pts: V3[]) =>
    pts.map((p) => project(p).map(fmt).join(",")).join(" ");

  return (
    <svg
      viewBox={`${fmt(minX)} ${fmt(minY)} ${fmt(width)} ${fmt(height)}`}
      className={className}
      fill="none"
      role="img"
      aria-label="Wireframe illustration of an Imran Brothers coach"
    >
      <defs>
        <radialGradient id="bus-node-halo">
          <stop offset="0%" stopColor="#e5262c" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#a60002" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bus-shadow">
          <stop offset="0%" stopColor="#a60002" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#a60002" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bus-facet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5262c" />
          <stop offset="100%" stopColor="#a60002" />
        </linearGradient>
        <radialGradient id="bus-grid-fade" cx="50%" cy="78%" r="55%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="bus-grid-mask">
          <rect
            x={minX}
            y={minY}
            width={width}
            height={height}
            fill="url(#bus-grid-fade)"
          />
        </mask>
        <filter id="bus-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ground */}
      <g mask="url(#bus-grid-mask)" className="animate-fade-in">
        {grid.map(([a, b], i) => {
          const [x1, y1] = project(a);
          const [x2, y2] = project(b);
          return (
            <line
              key={i}
              x1={fmt(x1)}
              y1={fmt(y1)}
              x2={fmt(x2)}
              y2={fmt(y2)}
              stroke="#e5e7eb"
              strokeOpacity="0.07"
            />
          );
        })}
      </g>
      <polygon
        points={toPoints(shadow)}
        fill="url(#bus-shadow)"
        className="animate-fade-in"
      />

      {/* Particles */}
      {particles.map((p, i) => (
        <circle
          key={i}
          cx={fmt(p.x)}
          cy={fmt(p.y)}
          r={fmt(p.r)}
          fill="#e5262c"
          className="animate-twinkle"
          style={{ animationDelay: `${fmt(p.delay)}s` }}
        />
      ))}

      <g className="animate-float">
        {/* Translucent facets */}
        {facets.map((facet, i) => (
          <polygon
            key={i}
            points={toPoints(facet.pts)}
            fill="url(#bus-facet)"
            fillOpacity={facet.opacity}
            className="animate-fade-in"
            style={{ animationDelay: "1s" }}
          />
        ))}

        {/* Edges */}
        <g filter="url(#bus-glow)" strokeLinecap="round">
          {segments.map(({ a, b, tier }, i) => {
            const [x1, y1] = project(a);
            const [x2, y2] = project(b);
            const style = TIER_STYLE[tier];
            return (
              <line
                key={i}
                x1={fmt(x1)}
                y1={fmt(y1)}
                x2={fmt(x2)}
                y2={fmt(y2)}
                pathLength={1}
                stroke="#e5262c"
                strokeOpacity={style.opacity}
                strokeWidth={style.width}
                className="wire-draw"
                style={{ animationDelay: `${Math.min(i * 9, 1400)}ms` }}
              />
            );
          })}
        </g>

        {/* Glowing nodes */}
        {nodes.map((node, i) => {
          const [cx, cy] = project(node);
          return (
            <g key={i}>
              <circle
                cx={fmt(cx)}
                cy={fmt(cy)}
                r="26"
                fill="url(#bus-node-halo)"
                className="animate-node-pulse"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <circle cx={fmt(cx)} cy={fmt(cy)} r="5" fill="#e5262c" />
              <circle cx={fmt(cx)} cy={fmt(cy)} r="2" fill="#f4ddd8" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
