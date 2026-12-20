import { create } from "zustand";
export const useMotion = create<{ paused: boolean; toggle: () => void }>(
  (set) => ({
    paused: matchMedia("(prefers-reduced-motion: reduce)").matches,
    toggle: () => set((state) => ({ paused: !state.paused })),
  }),
);
