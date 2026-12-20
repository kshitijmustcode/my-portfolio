import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMotion } from "./motion";

const commands = [
  "help",
  "whoami",
  "skills",
  "work",
  "explore",
  "bali",
  "pet",
  "shake",
  "weather",
  "lights",
  "music",
  "contact",
  "deploy",
  "clear",
  "exit",
];
const actions: Record<string, string> = {
  pet: "cache",
  shake: "shake",
  weather: "weather",
  lights: "light",
  music: "music",
  contact: "contact",
  "sudo hire kshitij": "contact",
  resume: "resume",
};
const routes: Record<string, string> = {
  work: "/work",
  projects: "/work",
  explore: "/explore",
  bali: "/outside",
};
export function Terminal() {
  const ref = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  const [lines, set] = useState<string[]>([
    "Welcome to Kshitij’s desk. Type help.",
  ]);
  const history = useRef<string[]>([]),
    index = useRef(0);
  const navigate = useNavigate();
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        e.key === "\x60" &&
        !document.querySelector("dialog[open]") &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        e.preventDefault();
        document.getElementById("terminal")?.click();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);
  function run(raw: string) {
    const cmd = raw.toLowerCase().trim();
    if (!cmd) return;
    history.current.push(raw);
    index.current = history.current.length;
    if (cmd === "clear") {
      set([]);
      return;
    }
    const replies: Record<string, string> = {
      help: commands.join(" · ") + " · resume",
      whoami: "Kshitij Kumar · India · Backend systems & AI infrastructure",
      skills: "Java · TypeScript · Python · AWS · Redis · PostgreSQL · ONNX",
      deploy:
        "Simulated deploy blocked. Cache is sitting on the approval button.",
      "npm run production": "On a Friday? Bold.",
      cat: "Cache has requested write access to the keyboard.",
      coffee: "404. Try shake instead.",
    };
    if (
      cmd === "exit" ||
      Object.hasOwn(routes, cmd) ||
      Object.hasOwn(actions, cmd)
    ) {
      ref.current?.close();
      if (Object.hasOwn(routes, cmd)) navigate(routes[cmd]);
      else if (cmd !== "exit") document.getElementById(actions[cmd])?.click();
      return;
    }
    set((old) => [
      ...old.slice(-80),
      "$ " + raw,
      Object.hasOwn(replies, cmd) ? replies[cmd] : "Unknown command. Try help.",
    ]);
  }
  return (
    <>
      <button
        id="terminal"
        title="Open terminal (backtick)"
        onClick={() => {
          ref.current?.showModal();
          input.current?.focus();
        }}
      >
        &gt;_
      </button>
      <dialog ref={ref} className="shell" aria-label="Portfolio terminal">
        <button
          aria-label="Close terminal"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        <small>
          kshitij@desk ~ {useMotion((s) => s.blocked) ? " · CAT LOCK" : ""}
        </small>
        <div ref={log} role="log">
          {lines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input.current!.value);
            input.current!.value = "";
          }}
        >
          <label>
            ${" "}
            <input
              aria-label="Command"
              autoComplete="off"
              spellCheck={false}
              ref={input}
              onKeyDown={(e) => {
                const field = e.currentTarget;
                if (e.key === "Tab" && field.value && !e.shiftKey) {
                  const match = commands.find(
                    (c) => c.startsWith(field.value) && c !== field.value,
                  );
                  if (match) {
                    e.preventDefault();
                    field.value = match;
                  }
                }
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  index.current = Math.max(
                    0,
                    Math.min(
                      history.current.length,
                      index.current + (e.key === "ArrowUp" ? -1 : 1),
                    ),
                  );
                  field.value = history.current[index.current] ?? "";
                }
              }}
            />
          </label>
        </form>
      </dialog>
    </>
  );
}
