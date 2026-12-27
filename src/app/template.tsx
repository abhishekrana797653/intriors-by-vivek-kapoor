import type { ReactNode } from "react";

/**
 * Pass-through template — intentionally avoids transform/clip-path/will-change
 * wrappers so fixed headers, sticky stacked cards, and GSAP ScrollTrigger pins
 * always bind cleanly to the real browser viewport.
 */
export default function Template({ children }: { children: ReactNode }) {
  return children;
}
