"use client";

import { MapPin } from "lucide-react";
import {
  PAN_INDIA_MARQUEE_PRIMARY,
  PAN_INDIA_MARQUEE_SECONDARY,
} from "@/lib/content";

export function PanIndiaPresence() {
  return (
    <section
      id="pan-india"
      aria-label="Pan-India Interior Design Presence"
      className="relative overflow-hidden border-y border-[#D4DCE6] bg-white"
    >
      {/* Top Hairline Metallic Gold Divider */}
      <div className="bg-gold-hairline h-[1.5px] w-full" />

      {/* Section Micro Header */}
      <div className="border-b border-[#E8EDF3] bg-[#F8FAFC] px-4 py-3 text-center">
        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7A5610]">
          <span className="bg-gold-metallic inline-block h-1.5 w-1.5 rotate-45" />
          <span>Pan-India Turnkey Interior Delivery · Residential &amp; Commercial</span>
          <span className="bg-gold-metallic inline-block h-1.5 w-1.5 rotate-45" />
        </span>
      </div>

      {/* Track 1: Non-Stop Right -> Left Architectural City Marquee */}
      <div className="pointer-events-none select-none relative overflow-hidden border-b border-[#EDF1F6] bg-white py-4 sm:py-5">
        <div className="animate-marquee items-center gap-12">
          {[...PAN_INDIA_MARQUEE_PRIMARY, ...PAN_INDIA_MARQUEE_PRIMARY].map(
            (item, idx) => (
              <span
                key={`rtl-${item}-${idx}`}
                className="flex items-center gap-12 whitespace-nowrap font-serif text-[22px] font-medium tracking-[0.14em] text-[#0B0B0B] sm:text-[26px]"
              >
                <span className="uppercase">{item}</span>
                <span className="bg-gold-metallic h-2 w-2 rotate-45 opacity-90" />
              </span>
            )
          )}
        </div>
      </div>

      {/* Track 2: Non-Stop Left -> Right Luxury City & Typology Pill Ticker */}
      <div className="pointer-events-none select-none relative overflow-hidden bg-[#FAF7EF] py-3.5 sm:py-4">
        <div className="animate-marquee-reverse items-center gap-4">
          {[...PAN_INDIA_MARQUEE_SECONDARY, ...PAN_INDIA_MARQUEE_SECONDARY].map(
            (entry, idx) => (
              <div
                key={`ltr-${entry.city}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-white px-4 py-1.5 shadow-[0_4px_12px_-8px_rgba(122,86,16,0.35)]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#A0731B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B0B0B]">
                  {entry.city}
                </span>
                <span className="text-[#D4AF37]">·</span>
                <span className="text-[11px] font-normal text-[#526074]">
                  {entry.note}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
