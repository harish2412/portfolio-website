"use client";

import { useEffect, useRef } from "react";

const SIZE = 420;
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = ref.current;
    const hero = spot?.parentElement;
    if (!spot || !hero) return;

    const media = window.matchMedia(QUERY);
    let frame = 0;
    let x = 0;
    let y = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      x = Math.round(e.clientX - box.left - SIZE / 2);
      y = Math.round(e.clientY - box.top - SIZE / 2);
      // Pointer events can fire faster than the screen refreshes, so write at most once per frame.
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          spot.style.setProperty("--sx", `${x}px`);
          spot.style.setProperty("--sy", `${y}px`);
          spot.classList.add("is-on");
        });
      }
    };
    const leave = () => spot.classList.remove("is-on");

    const attach = () => {
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", leave);
    };
    const detach = () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
      frame = 0;
      leave();
    };
    const sync = () => (media.matches ? attach() : detach());

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      detach();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="hero-spotlight" />;
}
