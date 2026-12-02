"use client";

import { MoonIcon, SunIcon } from "./Icons";

function applyTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Private windows can block storage. The theme still changes for this visit.
  }
}

export default function ThemeToggle() {
  function toggle() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduced) {
      document.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  }

  // Both icons render and CSS picks one, so the button needs no state and never flashes the wrong icon.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  );
}
