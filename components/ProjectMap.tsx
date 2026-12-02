import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import NotebookCell from "./NotebookCell";

// Labels near the edges open inward so they never clip against the frame.
function tipPosition(x: number, y: number) {
  const horizontal = x < 22 ? "left-0" : x > 72 ? "right-0" : "left-1/2 -translate-x-1/2";
  const vertical = y < 45 ? "top-full mt-2" : "bottom-full mb-2";
  return `${horizontal} ${vertical}`;
}

const linkTarget = (slug: string) => `#project-${slug}`;

// Left to right, so Tab moves across the map the way it reads.
const points = [...projects].sort((a, b) => a.map.x - b.map.x);

export default function ProjectMap() {
  return (
    <NotebookCell cmd={2} label="display(projects)" status={`${projects.length} points`}>
      <div className="map-field relative hidden h-44 sm:block md:h-48">
        <div aria-hidden="true" className="map-density absolute inset-0" />
        <ul aria-label="Project map">
          {points.map((p, i) => (
            <li
              key={p.slug}
              className="absolute"
              style={{ left: `${p.map.x}%`, top: `${p.map.y}%` } as CSSProperties}
            >
              <a
                href={linkTarget(p.slug)}
                style={{ "--accent": p.accent, "--delay": `${200 + i * 60}ms` } as CSSProperties}
                className="map-dot rise group absolute -translate-x-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full outline-none"
              >
                <span aria-hidden="true" className="map-halo absolute inset-0 rounded-full" />
                <span aria-hidden="true" className="relative h-3 w-3 rounded-full bg-[var(--accent)]" />
                <span
                  className={`map-tip pointer-events-none absolute z-10 whitespace-nowrap rounded-lg border border-line bg-bg px-3 py-2 text-left text-xs shadow-lg ${tipPosition(p.map.x, p.map.y)}`}
                >
                  <span className="block font-sans text-sm font-semibold text-fg">{p.title}</span>
                  <span className="block text-muted">{p.domain}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul aria-label="Projects" className="flex items-center justify-between gap-1 px-4 py-4 sm:hidden">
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
