"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { fitsRole, projects, roles, usesSkill, type Project } from "@/data/projects";

// One highlight at a time. Picking a skill clears any role and the other way around.
type Selection = { kind: "skill"; name: string } | { kind: "role"; id: string } | null;

type Highlight = {
  selection: Selection;
  toggleSkill: (name: string) => void;
  toggleRole: (id: string) => void;
};

const HighlightContext = createContext<Highlight>({ selection: null, toggleSkill: () => {}, toggleRole: () => {} });

export const useHighlight = () => useContext(HighlightContext);

export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<Selection>(null);
  const toggleSkill = (name: string) =>
    setSelection((s) => (s?.kind === "skill" && s.name === name ? null : { kind: "skill", name }));
  const toggleRole = (id: string) => setSelection((s) => (s?.kind === "role" && s.id === id ? null : { kind: "role", id }));
  return <HighlightContext.Provider value={{ selection, toggleSkill, toggleRole }}>{children}</HighlightContext.Provider>;
}

export function matches(project: Project, selection: Selection) {
  if (!selection) return false;
  if (selection.kind === "skill") return usesSkill(project, selection.name);
  const role = roles.find((r) => r.id === selection.id);
  return role ? fitsRole(project, role) : false;
}

const countFor = (skill: string) => projects.filter((p) => usesSkill(p, skill)).length;

type ChipProps = { skill: string; icon?: string };

function ChipLabel({ skill, icon }: ChipProps) {
  return (
    <>
      {icon && (
        <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0 fill-current">
          <use href={`#${icon}`} />
        </svg>
      )}
      {skill}
    </>
  );
}

export function SkillChip({ skill, icon }: ChipProps) {
  const { selection, toggleSkill } = useHighlight();
  const shape = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm";

  if (countFor(skill) === 0) {
    return (
      <span className={`${shape} border-transparent bg-raised`}>
        <ChipLabel skill={skill} icon={icon} />
      </span>
    );
  }

  const pressed = selection?.kind === "skill" && selection.name === skill;
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => toggleSkill(skill)}
      className={`${shape} transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        pressed ? "border-fg bg-fg text-bg" : "border-line bg-surface hover:border-brand hover:text-brand"
      }`}
    >
      <ChipLabel skill={skill} icon={icon} />
    </button>
  );
}

export function FilterStatus({ showLink = false }: { showLink?: boolean }) {
  const { selection, toggleSkill } = useHighlight();
  const skill = selection?.kind === "skill" ? selection.name : null;
  const count = skill ? countFor(skill) : 0;

  // The line always takes the same height, so picking a skill never moves the page.
  return (
    <p aria-live="polite" className="flex min-h-10 flex-wrap items-center gap-x-3 text-sm text-muted">
      {skill ? (
        <>
          <span>
            {count === 1 ? "1 project uses" : `${count} projects use`} <strong className="text-fg">{skill}</strong>.
          </span>
          {showLink && (
            <a href="#projects" className="font-medium text-brand underline-offset-4 hover:underline">
              See {count === 1 ? "it" : "them"}
            </a>
          )}
          <button
            type="button"
            onClick={() => toggleSkill(skill)}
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
  const { selection } = useHighlight();
  const state = selection === null ? undefined : matches(project, selection) ? "match" : "dim";
  return (
    <article data-filter={state} style={style} className={className}>
      {children}
    </article>
  );
}
