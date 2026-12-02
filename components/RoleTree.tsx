"use client";

import { fitsRole, projects, roles, type Role } from "@/data/projects";
import NotebookCell from "./NotebookCell";
import { useHighlight } from "./SkillFilter";

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")}${items.length > 2 ? "," : ""} or ${items.at(-1)}` : items[0];

function rule(role: Role) {
  const parts = [];
  if (role.domains) parts.push(`domain is ${list(role.domains)}`);
  if (role.skills) parts.push(`uses ${list(role.skills)}`);
  return parts.join(" or ");
}

export default function RoleTree() {
  const { selection, toggleRole } = useHighlight();
  const active = selection?.kind === "role" ? roles.find((r) => r.id === selection.id) : undefined;
  const leaf = active ? projects.filter((p) => fitsRole(p, active)) : [];

  return (
    <NotebookCell cmd={2} label="tree.predict(role)" status={active ? `${leaf.length} matches` : "ready"}>
      <div className="px-4 py-6 sm:px-6">
        <div className="flex flex-col items-center">
          <p
            id="role-question"
            className="rounded-lg border border-line bg-bg px-4 py-2 font-sans text-sm font-semibold text-fg"
          >
            What are you hiring for?
          </p>
          {/* Connectors drawn in CSS. They hide on small screens, where the branches wrap into a grid. */}
          <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
          <span aria-hidden="true" className="hidden h-px w-[75%] bg-line sm:block" />
        </div>

        <div role="group" aria-labelledby="role-question" className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:grid-cols-4">
          {roles.map((role) => {
            const pressed = active?.id === role.id;
            return (
              <div key={role.id} className="flex flex-col items-center">
                <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
                <button
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleRole(role.id)}
                  className={`w-full rounded-lg border px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    pressed ? "border-fg bg-fg text-bg" : "border-line bg-surface text-fg hover:border-brand hover:text-brand"
                  }`}
                >
                  {role.label}
                </button>
              </div>
            );
          })}
        </div>

        {/* Fixed height, so choosing a branch never pushes the cards down. */}
        <div aria-live="polite" className="mt-5 min-h-[6.75rem] rounded-lg border border-dashed border-line bg-bg/60 px-4 py-3 text-xs">
          {active ? (
            <>
              <p className="text-muted">leaf · {active.label}</p>
              <ul className="mt-1 flex flex-wrap gap-x-4">
                {leaf.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`#project-${p.slug}`}
                      className="inline-flex items-center gap-2 py-1 font-sans text-sm text-fg hover:text-brand"
                    >
                      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-muted">rule · {rule(active)}</p>
            </>
          ) : (
            <p className="text-muted">leaf · Pick a branch to see the matching projects. Pick it again to clear.</p>
          )}
        </div>
      </div>
    </NotebookCell>
  );
}
