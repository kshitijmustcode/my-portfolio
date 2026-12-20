import { useEffect, useState } from "react";
import "./hints.css";

// Fallback anchors are percentages of the uncropped desk render.
export const objects = [
  ["cache", "Pet Cache", 57, 60],
  ["go", "Enter the machine", 60, 41],
  ["work", "View projects", 94, 47],
  ["terminal", "Open terminal", 61, 70],
  ["music", "Play or stop music", 77, 40],
  ["shake", "Shake protein", 53, 62],
  ["light", "Switch the lamp", 45, 40],
  ["weather", "Toggle rain", 46, 20],
  ["water", "Water the plant", 37, 55],
  ["interrupt", "Interrupt Kshitij", 85, 34],
] as const;
const key = "kk.room.v1";
function read() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
const saved = read();
let first = saved === null;
let found = objects
  .map(([id]) => String(id))
  .filter((id) => saved?.split(",").includes(id));
let celebrate = false;
function save() {
  first = false;
  try {
    localStorage.setItem(key, found.join(","));
  } catch {
    /* in-memory progress is still available */
  }
}
export function Hints() {
  const [done, setDone] = useState(found);
  const [mode, setMode] = useState<"off" | "intro" | "list">("off");
  const [line, say] = useState("");
  useEffect(() => {
    const welcome = setTimeout(() => {
      if (celebrate) {
        celebrate = false;
        say("🏆 Professional Procrastinator! Every room secret found.");
      } else if (first) {
        save();
        setMode("intro");
        say("Hi, I’m Cache. Tap the glowing dots. Start with me, obviously.");
      }
    }, 1700);
    function discover(event: MouseEvent) {
      const id = (event.target as Element).closest("button,a")?.id;
      if (!id || !objects.some(([name]) => name === id)) return;
      if (!found.includes(id)) {
        found = [...found, id];
        setDone(found);
        if (found.length === objects.length) {
          const navigating = id === "work" || id === "go";
          celebrate = navigating;
          if (!navigating)
            say("🏆 Professional Procrastinator! Every room secret found.");
          setMode("off");
        } else if (id === "cache")
          say("Excellent choice. Have you tried the headphones?");
        else if (id === "music")
          say("Good taste. Try the keyboard before I sit on it.");
        else say("");
      }
      save();
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        say("");
        setMode("off");
      }
    };
    document.addEventListener("click", discover, true);
    document.addEventListener("keydown", escape);
    return () => {
      clearTimeout(welcome);
      document.removeEventListener("click", discover, true);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    if (!line) return;
    const timer = setTimeout(() => say(""), 6500);
    return () => clearTimeout(timer);
  }, [line]);
  useEffect(() => {
    if (mode !== "intro") return;
    const timer = setTimeout(() => setMode("off"), 15000);
    return () => clearTimeout(timer);
  }, [mode]);
  const trigger = (id: string) => document.getElementById(id)?.click();
  return (
    <>
      <button
        id="hints"
        aria-expanded={mode === "list"}
        onClick={() => {
          save();
          say("");
          setMode(mode === "list" ? "off" : "list");
        }}
      >
        ✧ Hints · {done.length === objects.length ? "🏆 " : ""}
        {done.length}/{objects.length}
      </button>
      <div id="anchors" aria-hidden={false}>
        {objects.map(([id, label], i) => (
          <button
            key={id}
            data-spot={id}
            aria-label={label}
            title={label}
            className={"spot " + (done.includes(id) ? "known" : "")}
            style={{ animationDelay: i * 0.23 + "s" }}
            hidden={mode === "off" || (mode === "intro" && done.includes(id))}
            onClick={() => trigger(id)}
          />
        ))}
        {line && (
          <button className="guide" aria-live="polite" onClick={() => say("")}>
            {line} <b>×</b>
          </button>
        )}
      </div>
      {mode === "list" && (
        <aside className="mapList">
          <strong>
            {done.length === objects.length
              ? "🏆 Professional Procrastinator"
              : "Room discoveries"}
          </strong>
          {objects.map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setMode("off");
                trigger(id);
              }}
            >
              <b>{done.includes(id) ? "✓" : "○"}</b> {label}
            </button>
          ))}
        </aside>
      )}
    </>
  );
}
