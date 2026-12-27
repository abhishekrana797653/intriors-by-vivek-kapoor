"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Pure Crimson Velvet Theater Curtains — opens from the center outward
 * directly into the live website (zero intermediate splash screen).
 */
export function SiteCurtainReveal() {
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setReducedMotion(true);
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => window.clearTimeout(timer);
  }, []);

  if (reducedMotion || !visible) return null;

  const velvetBackground =
    "repeating-linear-gradient(90deg, #3c030c 0px, #720b1c 16px, #9d152d 32px, #680918 50px, #2b0107 66px, #580614 84px)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] overflow-hidden"
    >
      {/* Left Red Velvet Curtain (Parts Center -> Left Directly Revealing Website) */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-104%" }}
        transition={{
          delay: 0.14,
          duration: 1.05,
          ease: [0.65, 0, 0.2, 1],
        }}
        style={{ backgroundImage: velvetBackground }}
        className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#D4AF37]/80 shadow-[12px_0_38px_rgba(0,0,0,0.72)] will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,0,3,0.68) 0%, rgba(0,0,0,0.08) 38%, rgba(12,0,3,0.6) 100%)",
          }}
        />
        <div className="bg-gold-hairline absolute inset-x-0 top-0 h-[3px]" />
      </motion.div>

      {/* Right Red Velvet Curtain (Parts Center -> Right Directly Revealing Website) */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "104%" }}
        transition={{
          delay: 0.14,
          duration: 1.05,
          ease: [0.65, 0, 0.2, 1],
        }}
        style={{ backgroundImage: velvetBackground }}
        className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#D4AF37]/80 shadow-[-12px_0_38px_rgba(0,0,0,0.72)] will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,0,3,0.68) 0%, rgba(0,0,0,0.08) 38%, rgba(12,0,3,0.6) 100%)",
          }}
        />
        <div className="bg-gold-hairline absolute inset-x-0 top-0 h-[3px]" />
      </motion.div>
    </div>
  );
}
