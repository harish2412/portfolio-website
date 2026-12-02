"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { projects, usesSkill, type Project } from "@/data/projects";

type Filter = { active: string | null; toggle: (skill: string) => void };

const FilterContext = createContext<Filter>({ active: null, toggle: () => {} });

export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const toggle = (skill: string) => setActive((current) => (current === skill ? null : skill));
  return <FilterContext.Provider value={{ active, toggle }}>{children}</FilterContext.Provider>;
}

const countFor = (skill: string) => projects.filter((p) => usesSkill(p, skill)).length;

export function SkillChip({ skill }: { skill: string }) {
  const { active, toggle } = useContext(FilterContext);

  if (countFor(skill) === 0) {
    return <span className="inline-block rounded-full border border-transparent bg-raised px-3 py-1.5 text-sm">{skill}</span>;
  }

  const pressed = active === skill;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => toggle(skill)}
      className={`rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        pressed ? "border-fg bg-fg text-bg" : "border-line bg-surface hover:border-brand hover:text-brand"
      }`}
    >
      {skill}
    </button>
  );
}

export function FilterStatus({ showLink = false }: { showLink?: boolean }) {
  const { active, toggle } = useContext(FilterContext);
  const count = active ? countFor(active) : 0;

  // The line always takes the same height, so picking a skill never moves the page.
  return (
    <p aria-live="polite" className="flex min-h-10 flex-wrap items-center gap-x-3 text-sm text-muted">
      {active ? (
        <>
          <span>
            {count === 1 ? "1 project uses" : `${count} projects use`} <strong className="text-fg">{active}</strong>.
          </span>
          {showLink && (
            <a href="#projects" className="font-medium text-brand underline-offset-4 hover:underline">
              See {count === 1 ? "it" : "them"}
            </a>
          )}
          <button
            type="button"
            onClick={() => toggle(active)}
            className="rounded-md px-1 py-2 font-medium text-fg underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-brand"
          >
            Clear
          </button>
        </>
      ) : (
        <span>Select a skill to highlight the projects that use it.</span>
      )}
    </p>
  );
}

type CardProps = { project: Project; className: string; style: CSSProperties; children: ReactNode };

export function FilterableCard({ project, className, style, children }: CardProps) {
  const { active } = useContext(FilterContext);
  const state = active === null ? undefined : usesSkill(project, active) ? "match" : "dim";
  return (
    <article data-filter={state} style={style} className={className}>
      {children}
    </article>
  );
}
