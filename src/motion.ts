import { create } from "zustand";
const preference = matchMedia("(prefers-reduced-motion: reduce)");
export const useMotion = create(() => ({
  paused: preference.matches,
  sun: false,
  clear: false,
  boost: false,
  pets: 0,
  water: 0,
  blocked: false,
}));
preference.addEventListener("change", ({ matches }) => {
  useMotion.setState({ paused: matches });
});
