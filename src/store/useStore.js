import { create } from "zustand";

const useStore = create((set) => ({
  // Example: navbar toggle for mobile
  isNavOpen: false,
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),

  // Example: global quote modal state
  isQuoteOpen: false,
  openQuote: () => set({ isQuoteOpen: true }),
  closeQuote: () => set({ isQuoteOpen: false }),
}));

export default useStore;
