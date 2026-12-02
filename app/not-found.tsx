import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const classes = ["page you wanted", "not found"];

// One request, one mistake. The page you wanted was predicted as not found.
const counts = [
  [0, 1],
  [0, 0],
];

export default function NotFound() {
  return (
    <main id="main" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-backdrop absolute inset-0" />
      <div aria-hidden="true" className="hero-dots absolute inset-0" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="rise font-mono text-sm font-semibold uppercase tracking-[0.2em] text-brand">Error 404</p>
          <h1 className="rise mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">This page was misclassified</h1>
          <p className="rise mt-5 max-w-lg text-lg leading-relaxed text-muted">
            The page you wanted was predicted as not found, so recall for this link is zero. Everything on this site
            lives on the home page.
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

        <figure className="rise overflow-hidden rounded-2xl border border-line bg-surface font-mono text-xs">
          <figcaption className="border-b border-line bg-raised/60 px-4 py-2 text-muted">
            confusion_matrix(y_true, y_pred)
          </figcaption>
          <table className="m-4 border-separate border-spacing-1.5">
            <caption className="sr-only">Confusion matrix for this request</caption>
            <thead>
              <tr>
                <td />
                {classes.map((c) => (
                  <th key={c} scope="col" className="px-2 pb-1 text-center font-normal text-muted">
                    <span className="sr-only">Predicted, </span>
                    <span aria-hidden="true" className="block text-[0.65rem] uppercase tracking-wider">
                      predicted
                    </span>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {classes.map((actual, row) => (
                <tr key={actual}>
                  <th scope="row" className="pr-2 text-right font-normal text-muted">
                    <span className="sr-only">Actual, </span>
                    <span aria-hidden="true" className="block text-[0.65rem] uppercase tracking-wider">
                      actual
                    </span>
                    {actual}
                  </th>
                  {counts[row].map((n, col) => (
                    <td
                      key={col}
                      className={`h-20 w-20 rounded-lg text-center text-2xl font-semibold sm:w-32 ${
                        n ? "bg-[color-mix(in_oklab,var(--brand)_18%,transparent)] text-fg ring-2 ring-brand" : "bg-raised text-muted"
                      }`}
                    >
                      {n}
                      {n > 0 && <span className="block text-[0.65rem] font-normal text-brand">you are here</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>
    </main>
  );
}
