import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import NotebookCell from "./NotebookCell";

const linkTarget = (slug: string) => `#project-${slug}`;

// Left to right, so Tab moves across the map the way it reads.
const points = [...projects].sort((a, b) => a.map.x - b.map.x);

type Point = [number, number];

// Regions are worked out in a 1000 by 132 frame, close to the map's real shape, then stretched to fit.
const W = 1000;
const H = 132;

// Keeps the part of a polygon that is closer to site a than to site b.
function clipCloser(polygon: Point[], a: Point, b: Point): Point[] {
  const mid: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const side = (p: Point) => (p[0] - mid[0]) * (b[0] - a[0]) + (p[1] - mid[1]) * (b[1] - a[1]);
  const kept: Point[] = [];
  polygon.forEach((p, i) => {
    const q = polygon[(i + 1) % polygon.length];
    const sp = side(p);
    const sq = side(q);
    if (sp <= 0) kept.push(p);
    if (sp * sq < 0) {
      const t = sp / (sp - sq);
      kept.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return kept;
}

// Nearest-neighbor regions, like a 1-NN classifier's decision boundaries. Each dot sits inside its own region.
const sites = projects.map((p) => ({ p, at: [(p.map.x / 100) * W, (p.map.y / 100) * H] as Point }));
const regions = sites.map(({ p, at }) => ({
  p,
  points: sites
    .reduce<Point[]>((poly, other) => (other.p === p ? poly : clipCloser(poly, at, other.at)), [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H],
    ])
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" "),
}));

export default function ProjectMap() {
  return (
    <NotebookCell cmd={1} label="display(projects)" note="k-NN decision regions" status={`${projects.length} points`}>
      {/* The full map needs room for seven labels, so narrower screens get the simple dot row below. */}
      <div className="map-field relative hidden h-[8.25rem] lg:block">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {regions.map(({ p, points: poly }) => (
            <polygon key={p.slug} points={poly} className="map-region" style={{ fill: p.accent }} />
          ))}
        </svg>
        <ul aria-label="Project map">
          {points.map((p, i) => (
            <li key={p.slug} className="absolute" style={{ left: `${p.map.x}%`, top: `${p.map.y}%` }}>
              <a
                href={linkTarget(p.slug)}
                style={{ "--accent": p.accent, "--delay": `${200 + i * 60}ms` } as CSSProperties}
                className="map-dot rise group absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none"
              >
                <span aria-hidden="true" className="map-halo absolute inset-0 rounded-full" />
                <span aria-hidden="true" className="map-point relative h-3 w-3 rounded-full bg-[var(--accent)]" />
                <span
                  className={`map-label pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[0.72rem] ${
                    p.map.side === "right" ? "left-full ml-1" : "right-full mr-1 text-right"
                  }`}
                >
                  <span className="block text-fg/80">{p.title}</span>
                  <span className="map-domain absolute top-full block w-full text-muted">{p.domain}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul aria-label="Projects" className="flex items-center justify-between gap-1 px-4 py-4 lg:hidden">
        {points.map((p) => (
          <li key={p.slug}>
            <a
              href={linkTarget(p.slug)}
              aria-label={`${p.title}, ${p.domain}`}
              className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-brand"
            >
              <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full" style={{ background: p.accent }} />
            </a>
          </li>
        ))}
      </ul>
    </NotebookCell>
  );
}
