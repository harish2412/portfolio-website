import Image from "next/image";
import type { CSSProperties } from "react";
import { repoUrl, type Project } from "@/data/projects";
import { ArrowIcon } from "./Icons";
import { FilterableCard } from "./SkillFilter";

type Props = { project: Project; lone?: boolean; delay?: number };

export default function ProjectCard({ project, lone = false, delay = 0 }: Props) {
  const style = { "--accent": project.accent } as CSSProperties;

  return (
    <div
      id={`project-${project.slug}`}
      data-reveal
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      className={lone ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : undefined}
    >
      <FilterableCard
        project={project}
        style={style}
        className="accent lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface hover:border-[color-mix(in_oklab,var(--accent)_55%,transparent)] hover:shadow-[0_24px_48px_-28px_var(--accent)] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[var(--accent-ink)]"
      >
        <div className="relative aspect-[2/1] shrink-0 overflow-hidden border-b border-line bg-bg">
          <Image
            src={`/thumbnails/${project.slug}.png`}
            alt=""
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
            className="thumb zoom object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[0.78rem]">
            <span className="font-bold uppercase tracking-wider text-[var(--accent-ink)]">{project.domain}</span>
            <span className="font-medium text-fg/80">{project.credit}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-xl font-semibold tracking-tight">
              <a
                href={repoUrl(project.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none after:absolute after:inset-0"
              >
                {project.title}
              </a>
            </h3>
            {project.status && (
              <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_45%,transparent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[var(--accent-ink)]">
                {project.status}
              </span>
            )}
          </div>

          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.outlook}</p>

          <p className="mt-4 border-l-2 border-[var(--accent)] pl-3 text-sm font-medium text-[var(--accent-ink)]">
            {project.result}
          </p>

          <ul aria-label="Tech" className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-raised px-2.5 py-1 font-mono text-[0.72rem] text-muted"
              >
                {t}
              </li>
            ))}
          </ul>

          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-fg">
            View on GitHub
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </FilterableCard>
    </div>
  );
}
