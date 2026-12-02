import type { ReactNode } from "react";

type Props = { cmd: number; label: string; status: string; className?: string; children: ReactNode };

export default function NotebookCell({ cmd, label, status, className = "", children }: Props) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-line bg-surface font-mono ${className}`}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-line bg-raised/60 px-4 py-2 text-xs">
        <span>
          <span className="text-muted">Cmd {cmd}</span>
          <span aria-hidden="true" className="px-1.5 text-muted">
            ·
          </span>
          <span className="text-fg">{label}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {status}
        </span>
      </figcaption>
      {children}
    </figure>
  );
}
