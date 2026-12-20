import { layout } from "./anchors";
import { useEffect, useRef } from "react";
import { useMotion } from "./motion";

// The background is a 900×550 cover crop. Keep the paws in its coordinates.
export function DeskCat() {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useMotion((s) => s.paused);
  useEffect(() => {
    const el = ref.current!;
    let frame = 0,
      active = true;
    const start = performance.now();
    function tick(now: number) {
      if (!active) return;
      if (el.offsetWidth) {
        const t = paused ? 0 : ((now - start) / 1000) % 26;
        const smooth = (a: number, b: number) => {
          const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
          return x * x * (3 - 2 * x);
        };
        const travel = smooth(5, 10) - smooth(16, 21);
        const i = Math.min(
          69,
          Math.floor(
            t < 5.4
              ? (t * 10) / 5.4
              : t < 10
                ? 10 + ((t - 5.4) * 20) / 4.6
                : t < 16
                  ? 30 + ((t - 10) * 10) / 6
                  : t < 21
                    ? 40 + (t - 16) * 4
                    : 60 + (t - 21) * 2,
          ),
        );
        el.style.backgroundPosition =
          ((i % 10) * 100) / 9 + "% " + (Math.floor(i / 10) * 100) / 6 + "%";
        el.style.left = 57.5 + travel * 6.1 + "%";
        el.style.top = 67.7 + travel * 1.3 + "%";
        layout();
        const blocked = t >= 10 && t < 15;
        if (useMotion.getState().blocked !== blocked)
          useMotion.setState({ blocked });
      }
      frame = requestAnimationFrame(tick);
    }
    import("./cacheFrames").then(({ frames }) => {
      if (active) {
        el.style.backgroundImage = "url(" + frames + ")";
        tick(performance.now());
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      useMotion.setState({ blocked: false });
    };
  }, [paused]);
  return (
    <div className="catPlane">
      <div
        ref={ref}
        className="deskCat"
        title="Pet Cache"
        onClick={() => document.getElementById("cache")?.click()}
      />
    </div>
  );
}
