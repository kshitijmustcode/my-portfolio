import { Hints } from "./Hints";
import { DeskCat } from "./DeskCat";
import { playNightShift } from "./music";
import { Terminal } from "./Terminal";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useMotion } from "./motion";
import "./personal.css";
export function Bio() {
  return (
    <>
      <p>
        I’m an engineer based in India. I work at Procedure Technology, building
        backend systems for our client BiteSpeed. I use AI to draft code and
        brainstorm edge cases. I own the design and test what happens when
        things go wrong.
      </p>
      <p>
        I’m an easygoing ambivert. Quiet at first, curious about everything,
        occasionally sarcastic. Give me a simple idea and I’ll probably
        overthink it. Exhibit A: this website.
      </p>
      <p>
        Most days away from my desk involve the gym, a long walk, cricket or
        “one last match” of BGMI.
      </p>
      <Link
        to="/outside"
        onClick={(e) => e.currentTarget.closest("dialog")?.close()}
      >
        Outside the IDE ↗
      </Link>
    </>
  );
}
const notes = [
  [
    "Travel",
    "I love beaches. Bali is my favourite place so far. I’m curious about how people in different cultures balance ambition, health, relationships and time for themselves.",
  ],
  [
    "Gym",
    "I like lifting weights and taking long walks. My developer fuel is a protein shake. Coffee didn’t make the team.",
  ],
  [
    "Play",
    "I play BGMI and love cricket. “One last match” is a very flexible unit of time.",
  ],
  [
    "Music & films",
    "My playlist depends entirely on my mood. Ask for my favourite film or series and you’ll get a shortlist that isn’t short.",
  ],
  [
    "Life goal",
    "Travel the world, stay healthy, do meaningful work and spend time with people who matter.",
  ],
];
export function Outside() {
  const [tab, set] = useState(0);
  return (
    <article id="outside">
      <small>BALI · AFTER HOURS</small>
      <h2>Outside the IDE</h2>
      <p>Touching grass. Occasionally sand.</p>
      <div className="choices">
        {notes.map(([title], i) => (
          <button key={title} aria-pressed={tab === i} onClick={() => set(i)}>
            {title}
          </button>
        ))}
      </div>
      <p aria-live="polite">{notes[tab][1]}</p>
      <Link to="/">← Back to the room</Link>
    </article>
  );
}
function purr() {
  const ctx = new AudioContext();
  const tone = ctx.createOscillator(),
    volume = ctx.createGain(),
    pulse = ctx.createOscillator(),
    depth = ctx.createGain();
  tone.frequency.value = 88;
  pulse.frequency.value = 24;
  depth.gain.value = 0.018;
  volume.gain.value = 0.023;
  pulse.connect(depth).connect(volume.gain);
  tone.connect(volume).connect(ctx.destination);
  const now = ctx.currentTime;
  volume.gain.linearRampToValueAtTime(0, now + 0.85);
  depth.gain.linearRampToValueAtTime(0, now + 0.85);
  tone.onended = () => void ctx.close();
  pulse.start();
  tone.start();
  pulse.stop(now + 0.85);
  tone.stop(now + 0.85);
}
function Cache() {
  const { pets, blocked } = useMotion();
  return (
    <button
      id="cache"
      aria-label="Pet Cache"
      onClick={() => {
        useMotion.setState({ pets: pets + 1 });
        purr();
      }}
    >
      <span aria-live="polite">
        {blocked
          ? "Cat lock · typing paused"
          : pets
            ? "♥ " + pets + " · Cache purrs"
            : "Pet Cache"}
      </span>
    </button>
  );
}
export function Desk() {
  const [message, set] = useState("");
  useEffect(() => {
    const resume = document.getElementById("resume");
    let visits = 0;
    function count() {
      if (++visits === 3) set("I appreciate the thorough background check.");
    }
    resume?.addEventListener("click", count);
    const late = new Date().getHours() < 5;
    if (late) set("You should probably be sleeping. So should I.");
    return () => resume?.removeEventListener("click", count);
  }, []);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => set(""), 5500);
    return () => clearTimeout(timer);
  }, [message]);
  const audio = useRef<null | (() => void)>(null);
  const [playing, update] = useState(false);
  const { sun, clear } = useMotion();
  useEffect(
    () => () => {
      audio.current?.();
      useMotion.setState({ sun: false, clear: false, boost: false });
    },
    [],
  );
  function music() {
    if (audio.current) {
      audio.current();
      audio.current = null;
      update(false);
      set("");
      return;
    }
    const ctx = new AudioContext();
    void ctx.resume();
    audio.current = playNightShift(ctx);
    update(true);
    set("♫ Night Shift · 78 BPM");
  }
  return (
    <>
      <Hints />
      <Cache />
      <DeskCat />
      <button
        hidden
        id="interrupt"
        title="Interrupt Kshitij"
        onClick={() => set("Do you mind? I’m trying to look productive.")}
      />
      <button
        hidden
        id="water"
        title="Water the plant"
        onClick={() => {
          const { water } = useMotion.getState();
          useMotion.setState({ water: Math.min(water + 1, 4) });
          set(
            water >= 4
              ? "Enough water. I’m a plant, not a database pool."
              : "Plant watered · +1 leaf of faith",
          );
        }}
      />
      <div className="fallbackKeys">
        {[
          ["go", "Monitor"],
          ["work", "Work"],
          ["terminal", "Keyboard"],
          ["shake", "Shaker"],
          ["light", "Lamp"],
          ["water", "Plant"],
          ["interrupt", "Developer"],
          ["music", "Headphones"],
          ["weather", "Window"],
        ].map(([id, label]) => (
          <button
            key={id}
            title={label}
            className={"hit-" + id}
            aria-label={label}
            onClick={() => document.getElementById(id)?.click()}
          />
        ))}
      </div>
      <div className="desk">
        {message && (
          <button className="toast" onClick={() => set("")}>
            <span role="status">{message}</span>
            <b aria-hidden="true">×</b>
          </button>
        )}
        <div>
          <button
            id="shake"
            title="Protein shaker"
            aria-label="Shake protein"
            onClick={() => {
              useMotion.setState({ boost: true });
              set("+25g protein. +0 debugging skills.");
              setTimeout(() => useMotion.setState({ boost: false }), 4500);
            }}
          >
            🥤
          </button>
          <button
            id="light"
            title="Desk lamp"
            aria-label="Desk lamp"
            aria-pressed={sun}
            onClick={() => useMotion.setState({ sun: !sun })}
          >
            💡
          </button>
          <button
            id="weather"
            title="Window"
            aria-label="Toggle weather"
            aria-pressed={clear}
            onClick={() => useMotion.setState({ clear: !clear })}
          >
            {clear ? "☀️" : "🌧️"}
          </button>
          <button
            id="music"
            title="Headphones"
            aria-label={playing ? "Stop Night Shift" : "Play Night Shift"}
            aria-pressed={playing}
            onClick={music}
          >
            🎧
          </button>
          <Terminal />
          <Link to="/outside">Off Duty ↗</Link>
        </div>
      </div>
    </>
  );
}
