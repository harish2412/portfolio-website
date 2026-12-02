import type { ReactNode } from "react";

type Props = { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode };

export default function Section({ id, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-[4.5rem]">
      <div data-reveal className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
