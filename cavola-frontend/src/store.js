import { create } from "zustand";

export const useStore = create((set) => ({
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),
}));
