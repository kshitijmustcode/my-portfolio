import { Brands } from "./Brands";
import { Link } from "react-router-dom";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { projects, pathFor } from "./projects";
import { useMotion } from "./motion";
export function Home() {
  return (
    <main>
      <small>● &nbsp; INDIA</small>
      <h1>
        Kshitij
        <br />
        Kumar
      </h1>
      <div className="intro">
        I was supposed to build a portfolio.
        <br />
        Things got a little out of hand.
      </div>
      <Link id="go" to="/explore">
        Explore my world ↗
      </Link>
      <p className="desktop-tip">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M1 20h22" />
        </svg>
        <span>
          Best experienced
          <br />
          on a laptop or desktop.
        </span>
      </p>
    </main>
  );
}
export function Work() {
  return (
    <article id="list">
      <small>EXPERIENCE & PROJECTS</small>
      <h2>Selected work</h2>
      {projects.map((p, i) => (
        <Link key={p.slug} to={pathFor(i)}>
          {p.highlights && <Brands />}
          {p.label} ↗<span>{p.summary}</span>
        </Link>
      ))}
      <Link to="/">← Home</Link>
    </article>
  );
}
export function Story({ index }: { index: number }) {
  const ref = useRef<HTMLElement>(null);
  const paused = useMotion((s) => s.paused);
  useLayoutEffect(() => {
    if (paused) return;
    const animation = gsap.from(ref.current, {
      opacity: 0,
      x: -22,
      duration: 0.45,
    });
    return () => {
      animation.revert();
    };
  }, [index, paused]);
  const p = projects[index];
  return (
    <article ref={ref} id="story">
      <small>
        0{index + 1} / 0{projects.length}{" "}
        {p.highlights ? "EXPERIENCE" : "PROJECT"}
      </small>
      {p.highlights && <Brands />}
      <h2>{p.title}</h2>
      <p>{p.body}</p>
      {p.highlights && (
        <>
          <p>Software Development Engineer II · Oct 2025 – Present</p>
          <p>{p.summary}</p>
        </>
      )}
      <p>
        {p.highlights && (
          <Link className="caseLink" to="/experience/procedure">
            Explore my engineering work ↗
          </Link>
        )}
        {p.demo && <a href={p.demo}>Try it ↗ </a>}
        {p.source && <a href={p.source}>View source ↗</a>}
      </p>
      <Link id="prev" to={pathFor(index - 1)}>
        ← Back
      </Link>
      <Link id="next" to={pathFor(index + 1)}>
        {index === projects.length - 1 ? "Return home ↗" : "Next →"}
      </Link>
    </article>
  );
}
