"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PRINCIPALS } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface PrincipalsSectionProps {
  images: Record<string, string>;
}

export function PrincipalsSection({ images }: PrincipalsSectionProps) {
  const revealRef = useRef<HTMLDivElement>(null);
  const inView = useInView(revealRef, { once: true, amount: 0.12 });
  const founder = PRINCIPALS[0];

  if (!founder) return null;

  const slotKey = founder.image
    .replace("/images/", "")
    .replace(/\.[^.]+$/, "");

  return (
    <section
      id="principals"
      className="relative overflow-hidden border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#D4DCE6] pb-10 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              05 — Leadership &amp; Authority
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]">
              The <span className="text-gold-metallic italic">Founder</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[420px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Every residence, penthouse, and commercial flagship is personally directed
            by Vivek Kapoor—zero delegation of turnkey precision.
          </p>
        </div>

        {/* Single Centered Showcase Card — Opens Outward from the Center */}
        <div ref={revealRef} className="mx-auto max-w-[760px]">
          <motion.article
            initial={{ clipPath: "inset(0% 50% 0% 50%)", opacity: 0.35, scale: 0.96 }}
            animate={
              inView
                ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
                : { clipPath: "inset(0% 50% 0% 50%)", opacity: 0.35, scale: 0.96 }
            }
            transition={{ duration: 0.95, ease: EASE_ARCHITECTURAL }}
            className="card-emerald group flex flex-col overflow-hidden will-change-transform"
          >
            <div className="bg-gold-hairline h-[2px] w-full" />

            {/* Single Clean Portrait Image Above */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
              <motion.div
                initial={{ scale: 1.1 }}
                animate={inView ? { scale: 1 } : { scale: 1.1 }}
                transition={{ duration: 1.25, ease: EASE_ARCHITECTURAL }}
                className="h-full w-full"
              >
                <EditorialPlate
                  src={images[slotKey]}
                  slot={slotKey}
                  alt={founder.alt}
                  objectPositionClass="object-center"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </motion.div>
            </div>

            {/* Center-Expanding Metallic Gold Seam */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ delay: 0.25, duration: 0.85, ease: EASE_ARCHITECTURAL }}
              style={{ transformOrigin: "center" }}
              className="bg-gold-hairline h-[2px] w-full"
            />

            {/* Single Clean Architectural Bio Block Below */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ delay: 0.32, duration: 0.72, ease: EASE_ARCHITECTURAL }}
              className="flex flex-col items-center p-7 text-center sm:p-10"
            >
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#F2DC84]">
                {founder.role}
              </span>
              <h3 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-light leading-tight text-white">
                {founder.name}
              </h3>
              <p className="mt-2 text-[11.5px] font-medium tracking-[0.14em] text-[#A7CBC0]">
                {founder.credentials}
              </p>
              <div className="bg-gold-hairline my-5 h-[1px] w-20 opacity-85" />
              <p className="max-w-[580px] text-[14.5px] font-light leading-[1.85] text-[#D7E6E0]">
                {founder.bio}
              </p>
            </motion.div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
