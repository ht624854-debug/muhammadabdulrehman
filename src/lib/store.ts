"use client";

import { create } from "zustand";

export type ViewName =
  | "home"
  | "services"
  | "service-details"
  | "portfolio"
  | "pricing"
  | "about"
  | "contact"
  | "register-details"
  | "register-form";

interface NavState {
  view: ViewName;
  // ID of the selected service when navigating to service-details
  selectedServiceSlug: string | null;
  // optional portfolio category preset
  portfolioCategory: string | null;
  navigate: (view: ViewName, opts?: { serviceSlug?: string; portfolioCategory?: string }) => void;
  reset: () => void;
}

export const useNavStore = create<NavState>((set) => ({
  view: "home",
  selectedServiceSlug: null,
  portfolioCategory: null,
  navigate: (view, opts) => {
    set({
      view,
      selectedServiceSlug: opts?.serviceSlug ?? null,
      portfolioCategory: opts?.portfolioCategory ?? null,
    });
    // Scroll to top on view change
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },
  reset: () => set({ view: "home", selectedServiceSlug: null, portfolioCategory: null }),
}));
