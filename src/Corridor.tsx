import type { CSSProperties } from "react";

// CSS perspective keeps the same camera path available without GPU rendering.
export const stations = [
  { color: "#ffad49", symbol: "01" },
  { color: "#54e1ff", symbol: "λ" },
  { color: "#bf91ff", symbol: "◇" },
  { color: "#59ffba", symbol: "✓" },
];
export function Corridor({ page }: { page: number }) {
  return (
    <div className="corridor" aria-hidden="true">
      <div
        className="track"
        style={{ transform: "translateZ(" + page * 100 + "vmax)" }}
      >
        {stations.map(({ color, symbol }, i) => (
          <div
            className="station"
            key={symbol}
            style={
              {
                "--neon": color,
                transform: "translateZ(" + -i * 100 + "vmax)",
              } as CSSProperties
            }
          >
            <div className="lane" />
            <div className="rack left" />
            <div className="rack right" />
            <div className="portal">
              <span>{symbol}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
