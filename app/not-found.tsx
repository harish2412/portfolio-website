import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-backdrop absolute inset-0" />
      <div aria-hidden="true" className="hero-dots absolute inset-0" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-start justify-center px-5 py-20 sm:px-8">
        <p className="rise font-mono text-sm font-semibold uppercase tracking-[0.2em] text-brand">Error 404</p>
        <h1 className="rise mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">This page does not exist</h1>
        <p className="rise mt-5 max-w-lg text-lg leading-relaxed text-muted">
          The link may be old or mistyped. Everything on this site lives on the home page.
        </p>
        <div className="rise mt-9 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Back to home
          </Link>
          <Link
            href="/#projects"
            className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-fg/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            See my projects
          </Link>
        </div>
      </div>
    </main>
  );
}
