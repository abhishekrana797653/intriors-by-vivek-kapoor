"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AOS_CONFIG, LENIS_CONFIG } from "@/lib/motion";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    // Always open fresh page loads at the very top Hero unless a hash anchor is explicitly requested
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    AOS.init({
      ...AOS_CONFIG,
      disable: prefersReducedMotion,
    });

    let lastWidth = window.innerWidth;
    let resizeTimer: number | null = null;

    // Ignore mobile browser URL-bar height shifts; debounce genuine width resizes
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        AOS.refresh();
      }, 220);
    };

    const handleLoad = () => {
      AOS.refresh();
    };

    const timer = window.setTimeout(() => {
      AOS.refreshHard();
    }, 650);

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("load", handleLoad, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <ReactLenis root options={LENIS_CONFIG}>
      {children}
    </ReactLenis>
  );
}
