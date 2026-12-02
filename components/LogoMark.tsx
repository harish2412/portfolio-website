// "HP" in a 5 row dot matrix on an 11 by 7 grid, echoing the hero dot grid. Unlit grid points stay faint.
// Colors come from theme variables, so the mark follows the theme toggle.
const GLYPHS = ["X..X.XXX.", "X..X.X..X", "XXXX.XXX.", "X..X.X...", "X..X.X..."];

const lit = new Set(GLYPHS.flatMap((row, r) => [...row].flatMap((c, col) => (c === "X" ? [`${col + 1},${r + 1}`] : []))));

const points = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 11 }, (_, col) => ({ col, row, on: lit.has(`${col},${row}`) })),
).flat();

export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="11" style={{ fill: "var(--logo-tile)" }} />
      {points.map(({ col, row, on }) => (
        <circle
          key={`${col}-${row}`}
          cx={4 + col * 4}
          cy={12 + row * 4}
          r={on ? 1.55 : 0.8}
          style={on ? { fill: "var(--logo-on)" } : { fill: "var(--logo-off)", fillOpacity: "var(--logo-off-opacity)" }}
        />
      ))}
    </svg>
  );
}
