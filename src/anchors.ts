import type { Camera, Vector3 } from "three";
import { objects } from "./Hints";
const points: Record<string, number[]> = {
  go: [1, 2.47, 0.1],
  work: [4, 2.23, 0.1],
  terminal: [0.91, 1.34, 1.21],
  music: [1.8, 2.77, 2.09],
  shake: [0.2, 1.54, 1],
  light: [-0.49, 2.76, 0.25],
  weather: [0.18, 3.9, -2],
  water: [-1.15, 1.84, 1],
  interrupt: [2.57, 2.95, 1.85],
};
export function layout(camera?: Camera, v?: Vector3, cat?: Vector3) {
  const root = document.getElementById("anchors");
  if (!root || !root.querySelector(".guide,.spot:not([hidden])")) return;
  const frame = document
    .querySelector(camera ? ".stage" : ".catPlane")
    ?.getBoundingClientRect();
  if (!frame) return;
  const { width: w, height: h, left, top } = frame;
  const hero = document.querySelector("main")?.getBoundingClientRect();
  const bounds = document.querySelector(".deskCat")?.getBoundingClientRect();
  for (const [id, , px, py] of objects) {
    let x = left + (w * px) / 100,
      y = top + (h * py) / 100;
    if (camera && v && cat) {
      if (id === "cache") {
        v.copy(cat);
        v.y += 0.19;
      } else v.fromArray(points[id]);
      v.project(camera);
      x = left + ((1 + v.x) * w) / 2;
      y = top + ((1 - v.y) * h) / 2;
    } else if (id === "cache" && bounds) {
      x = bounds.x + bounds.width * 0.5;
      y = bounds.y + bounds.height * 0.54;
    }
    const el = root.querySelector<HTMLElement>('[data-spot="' + id + '"]')!;
    const covered =
      hero &&
      x > hero.left - 18 &&
      x < hero.right + 18 &&
      y > hero.top - 18 &&
      y < hero.bottom + 18;
    el.style.visibility =
      covered || x < 16 || x > innerWidth - 16 || y < 16 || y > innerHeight - 16
        ? "hidden"
        : "visible";
    el.style.transform =
      "translate(" + Math.round(x - 18) + "px," + Math.round(y - 18) + "px)";
    if (id === "cache") {
      root.style.setProperty("--catX", x + "px");
      root.style.setProperty("--catY", y + "px");
    }
  }
}
