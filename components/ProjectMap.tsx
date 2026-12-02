import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import NotebookCell from "./NotebookCell";

const linkTarget = (slug: string) => `#project-${slug}`;

// Left to right, so Tab moves across the map the way it reads.
const points = [...projects].sort((a, b) => a.map.x - b.map.x);

export default function ProjectMap() {
  return (
    <NotebookCell cmd={1} label="display(projects)" status={`${projects.length} points`}>
      {/* The full map needs room for seven labels, so narrower screens get the simple dot row below. */}
      <div className="map-field relative hidden h-[8.25rem] lg:block">
        <div aria-hidden="true" className="map-density absolute inset-0" />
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
