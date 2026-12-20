import { Experience } from "./Experience";
import { Desk, Outside, Bio } from "./Personal";
import { Corridor } from "./Corridor";
import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useMatch,
  useLocation,
} from "react-router-dom";
import { Home, Work, Story } from "./Pages";
import { projects } from "./projects";
import { useMotion } from "./motion";
import "./style.css";
const Stage = lazy(() => import("./Stage"));
class GraphicsBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const rain = Array.from({ length: 175 }, (_, i) => (
  <i
    key={i}
    style={{
      left: Math.random() * 104 + "%",
      height: 10 + Math.random() * 27,
      opacity: 0.17 + Math.random() * 0.54,
      animationDuration: 0.65 + Math.random() * 0.86 + "s",
      animationDelay: -Math.random() * 3 + "s",
    }}
  />
));
function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [contact, setContact] = useState(false);
  function open(isContact: boolean) {
    setContact(isContact);
    dialog.current?.showModal();
  }
  return (
    <>
      <header>
        <Link id="logo" aria-label="Home" to="/">
          KK<b>.</b>
        </Link>
        <nav>
          <NavLink id="work" to="/work">
            Work
          </NavLink>
          <button id="about" onClick={() => open(false)}>
            About
          </button>
          <a
            id="resume"
            href="https://drive.google.com/file/d/1n01sWp-Fzzkq02VAUqWLdQRBUkW_3wGu/view?usp=sharing"
            target="_blank"
            rel="noopener"
          >
            Résumé ↗
          </a>
          <button id="contact" onClick={() => open(true)}>
            Contact
          </button>
        </nav>
      </header>
      <dialog ref={dialog} aria-labelledby="heading">
        <button
          id="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h2 id="heading">{contact ? "Let’s connect." : "Hi, I’m Kshitij."}</h2>
        {contact ? (
          <a href="mailto:kshitij.kumar.careers@gmail.com">
            kshitij.kumar.careers@gmail.com
          </a>
        ) : (
          <Bio />
        )}
      </dialog>
    </>
  );
}
function App() {
  const match = useMatch("/explore/:slug?");
  const index = match
    ? projects.findIndex(
        (p) =>
          p.slug ===
          (match.params.slug === "lambda"
            ? "events"
            : (match.params.slug ?? "events")),
      )
    : -1;
  const { pathname } = useLocation();
  const { paused, sun, clear } = useMotion();
  const outside = pathname === "/outside";
  useEffect(() => {
    document.title =
      pathname === "/experience/procedure"
        ? "Procedure Technology · Kshitij Kumar"
        : pathname === "/"
          ? "Kshitij Kumar · Software Engineer"
          : (projects[index]?.title ??
              (pathname === "/outside"
                ? "Outside the IDE"
                : pathname === "/work"
                  ? "Work"
                  : "Home")) + " · Kshitij Kumar";
  }, [pathname, index]);
  return (
    <div
      className={[
        outside ? "escape" : "",
        clear ? "clear" : "",
        sun ? "sun" : "",
        paused ? "still" : "",
        index >= 0 ? "tour" : "",
      ].join(" ")}
    >
      {index >= 0 && <Corridor page={index} />}
      {pathname !== "/experience/procedure" && (
        <GraphicsBoundary>
          <Suspense fallback={null}>
            <Stage page={outside ? -2 : index} />
          </Suspense>
        </GraphicsBoundary>
      )}
      <div className="shade" />
      <div id="rain" aria-hidden>
        {rain}
      </div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <Desk />
            </>
          }
        />
        <Route path="/outside" element={<Outside />} />
        <Route path="/experience/procedure" element={<Experience />} />
        <Route path="/work" element={<Work />} />
        <Route
          path="/explore/:slug?"
          element={
            index >= 0 ? (
              <Story key={index} index={index} />
            ) : (
              <Navigate to="/work" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer>
        <nav>
          <a href="https://github.com/kshitijmustcode">GitHub ↗</a>
          <a href="https://linkedin.com/in/kshitij2703">LinkedIn ↗</a>
        </nav>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
