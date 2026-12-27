"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import AOS from "aos";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/assets";
import { BRAND, INSTAGRAM_REELS, type InstagramReelItem } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

interface ReelsShowcaseSectionProps {
  images: Record<string, string>;
  gallery: GalleryPhoto[];
}

function getInstagramEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /instagram\.com\/(?:[^/]+\/)?(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i
  );
  if (!match?.[1]) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

export function ReelsShowcaseSection({ images, gallery }: ReelsShowcaseSectionProps) {
  const portfolioRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const reelsSectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeReel, setActiveReel] = useState<InstagramReelItem | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [shouldStream, setShouldStream] = useState(false);

  const activePhoto = lightboxIdx !== null ? gallery[lightboxIdx] : null;

  // Keep GSAP ScrollTrigger locked in sync with Lenis smooth scroll
  useLenis(() => {
    ScrollTrigger.update();
  });

  // Locked GSAP Horizontal Pinned Scroll on BOTH Desktop & Mobile:
  // Vertical scroll stays pinned inside Portfolio until all cards finish gliding horizontally,
  // and ONLY unpins into Reels after the final project card is reached.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = portfolioRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();
    let ctx: gsap.Context | undefined;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ctx = gsap.context(() => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(getScrollDistance(), 1)}`,
            pin: true,
            pinSpacing: true,
            pinType: "fixed",
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              AOS.refresh();
            },
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (counterRef.current && gallery.length > 0) {
                const idx = Math.min(
                  gallery.length,
                  Math.max(1, Math.round(self.progress * (gallery.length - 1)) + 1)
                );
                counterRef.current.textContent = String(idx).padStart(2, "0");
              }
            },
          },
        });
      }, section);
    });

    // Refresh after assets settle or genuine width resize (ignoring mobile URL-bar height shifts)
    let lastWidth = window.innerWidth;
    let resizeTimer: number | null = null;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        AOS.refresh();
      }, 220);
    };
    const handleLoad = () => {
      ScrollTrigger.refresh();
      AOS.refresh();
    };
    const initRefresh = window.setTimeout(() => {
      ScrollTrigger.refresh();
      AOS.refresh();
    }, 300);

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("load", handleLoad, { passive: true });

    return () => {
      window.clearTimeout(initRefresh);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleLoad);
      ctx?.revert();
      mm.revert();
    };
  }, [gallery.length]);

  // Lazy-activate real MP4 videos when approaching #reels
  useEffect(() => {
    const el = reelsSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldStream(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeReel && lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveReel(null);
        setLightboxIdx(null);
      } else if (lightboxIdx !== null && e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      } else if (lightboxIdx !== null && e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : prev === 0 ? gallery.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReel, lightboxIdx, gallery.length]);

  const ensurePlaying = (reelId: string) => {
    const vid = videoRefs.current[reelId];
    if (vid && vid.paused) {
      vid.play().catch(() => {});
    }
  };

  return (
    <>
      {/* 1. SEE OUR PORTFOLIO — Locked GSAP Horizontal Pinned Scroll (Desktop & Mobile) */}
      <section
        id="portfolio-showcase"
        ref={portfolioRef}
        aria-label="See Our Portfolio Pinned Horizontal Scroll"
        className="relative z-20 flex h-[100svh] w-full flex-col justify-between overflow-hidden border-t border-[#D4DCE6] bg-[#F7F8FA] pt-[84px] pb-5 sm:pt-[94px] sm:pb-8"
      >
        {/* Minimal Centered Top Header Inside Locked Viewport */}
        <div className="mx-auto flex w-full max-w-[1380px] shrink-0 flex-col items-center px-5 text-center sm:px-8 lg:px-12">
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#7A5610]">
            04 — Portfolio
          </span>
          <h2 className="mt-1.5 font-serif text-[clamp(1.85rem,4vw,3.3rem)] font-light leading-[1.06] text-[#0B0B0B]">
            See Our{" "}
            <span className="text-gold-hero-sharp italic">Portfolio</span>
          </h2>
        </div>

        {/* Locked Horizontal Track Viewport */}
        <div
          ref={viewportRef}
          className="flex w-full flex-1 items-center overflow-x-auto py-3 motion-safe:overflow-hidden sm:py-6"
        >
          <div
            ref={trackRef}
            className="flex w-max items-center gap-4 px-5 will-change-transform sm:gap-7 sm:px-10 lg:gap-8 lg:px-14"
          >
            {gallery.map((photo, idx) => {
              const numLabel = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect project ${numLabel}: ${photo.name}`}
                  className="group relative flex w-[74vw] max-w-[320px] shrink-0 aspect-[3/4] flex-col overflow-hidden border border-[#DFE5ED] bg-white p-2 text-left shadow-[0_14px_34px_-20px_rgba(11,18,32,0.28)] transition-[border-color,box-shadow] duration-500 hover:border-[#D4AF37] hover:shadow-[0_22px_44px_-20px_rgba(122,86,16,0.38)] cursor-pointer sm:w-auto sm:max-w-none sm:h-[58svh] sm:max-h-[540px] lg:h-[62svh]"
                >
                  <div className="relative h-full w-full overflow-hidden bg-[#EEF1F5]">
                    <img
                      src={photo.src}
                      alt={photo.name}
                      draggable={false}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      onLoad={() => {
                        if (idx === gallery.length - 1) {
                          ScrollTrigger.refresh();
                          AOS.refresh();
                        }
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute left-3 top-3 border border-white/60 bg-white/88 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0B] backdrop-blur-xs">
                      {numLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Locked Progress Bar & Counter */}
        <div className="mx-auto flex w-full max-w-[1380px] shrink-0 items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 font-serif text-[15px] text-[#0B0B0B] sm:text-[17px]">
            <span
              ref={counterRef}
              className="font-semibold tabular-nums text-[#7A5610]"
            >
              01
            </span>
            <span className="text-[#94A3B8]">/</span>
            <span className="tabular-nums text-[#526074]">
              {String(gallery.length).padStart(2, "0")}
            </span>
          </div>

          <div className="h-[2px] flex-1 max-w-[440px] overflow-hidden bg-[#DCE3EC]">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
              className="bg-gold-metallic h-full w-full will-change-transform"
            />
          </div>

          <span className="text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#526074] sm:text-[10px] sm:tracking-[0.24em]">
            Scroll ↓ Next
          </span>
        </div>
      </section>

      {/* 2. AS SEEN ON REELS — Unlocks & Resumes Normal Vertical Scroll Only After Project 20 */}
      <section
        id="reels"
        ref={reelsSectionRef}
        aria-label="As Seen on Instagram Reels"
        className="relative z-10 border-t border-[#E6DEC9] bg-[#FAF7EF] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div data-aos="fade-up" className="mb-12 text-center sm:mb-14">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#A27A22]">
              05 — Seen on Instagram Reels
            </span>

            <div className="mt-3 flex items-center justify-center gap-4 sm:gap-7">
              <span
                aria-hidden="true"
                className="hidden h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C99B2E] sm:block sm:w-24"
              />
              <h2 className="font-serif text-[clamp(2.2rem,4.8vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#15120C]">
                As Seen on <span className="italic">Reels</span>
              </h2>
              <span
                aria-hidden="true"
                className="hidden h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C99B2E] sm:block sm:w-24"
              />
            </div>

            <div className="mt-3.5 flex justify-center">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#2C2418]/40 pb-1 text-[13px] font-medium tracking-[0.02em] text-[#2A2215] transition-colors hover:border-[#A27A22] hover:text-[#7A5610]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
                </svg>
                <span>Follow @interiorsby_vivekkapoor</span>
              </a>
            </div>
          </div>

          {/* Clean Borderless 4-Card Continuous Auto-Playing Reels Row */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {INSTAGRAM_REELS.map((reel, idx) => {
              const posterSrc =
                reel.posterUrl || images[reel.posterKey] || images["hero-atelier"];

              return (
                <button
                  key={reel.id}
                  type="button"
                  data-aos="fade-up"
                  data-aos-delay={idx * 75}
                  onMouseEnter={() => {
                    setShouldStream(true);
                    ensurePlaying(reel.id);
                  }}
                  onTouchStart={() => {
                    setShouldStream(true);
                    ensurePlaying(reel.id);
                  }}
                  onClick={() => setActiveReel(reel)}
                  aria-label={`Open full video: ${reel.title}`}
                  className="group relative aspect-[9/16] w-full overflow-hidden rounded-[18px] bg-[#14100A] text-left shadow-[0_14px_34px_-16px_rgba(20,16,10,0.42)] transition-transform duration-500 hover:-translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {reel.videoUrl && shouldStream ? (
                    <video
                      ref={(node) => {
                        videoRefs.current[reel.id] = node;
                      }}
                      src={reel.videoUrl}
                      poster={posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onCanPlay={(e) => {
                        e.currentTarget.play().catch(() => {});
                      }}
                      onLoadedMetadata={(e) => {
                        if (reel.playbackRate) {
                          e.currentTarget.playbackRate = reel.playbackRate;
                        }
                        e.currentTarget.play().catch(() => {});
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : posterSrc ? (
                    <img
                      src={posterSrc}
                      alt={reel.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : null}

                  {/* Minimal Top-Right White Instagram Reels Clapper Icon Only */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-3.5 z-10 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <path d="M3 8.5h18" />
                      <path d="M8.5 3l2.5 5.5" />
                      <path d="M14.5 3l2.5 5.5" />
                      <polygon
                        points="10.2 12 10.2 17.5 15 14.75 10.2 12"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </span>

                  {/* Bottom Dark Scrim + Plain Left-Aligned Title & Stats Text */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-4 pb-4 pt-16 text-left">
                    <p className="text-[14px] font-semibold leading-snug tracking-tight text-white sm:text-[15.5px]">
                      {reel.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11.5px] font-normal text-white/90 sm:text-[12px]">
                      <span className="text-[8.5px]" aria-hidden="true">
                        ▶
                      </span>
                      <span>{reel.statsLabel}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expanded Theater Reel Player Modal */}
      <AnimatePresence>
        {activeReel ? (
          <motion.div
            key="reel-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070604]/88 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel preview"
              className="fixed right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#14100A] text-[#F8E89A] hover:border-white hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeReel.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90svh] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#0F0C08] shadow-2xl"
            >
              {activeReel.videoUrl ? (
                <video
                  src={activeReel.videoUrl}
                  poster={
                    activeReel.posterUrl || images[activeReel.posterKey]
                  }
                  controls
                  autoPlay
                  loop
                  playsInline
                  onLoadedMetadata={(e) => {
                    if (activeReel.playbackRate) {
                      e.currentTarget.playbackRate = activeReel.playbackRate;
                    }
                    e.currentTarget.play().catch(() => {});
                  }}
                  className="max-h-[76svh] w-full bg-black object-contain"
                />
              ) : getInstagramEmbedUrl(activeReel.reelUrl) ? (
                <iframe
                  src={getInstagramEmbedUrl(activeReel.reelUrl)!}
                  title={activeReel.title}
                  scrolling="no"
                  className="h-[74svh] w-full border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : null}

              <div className="flex items-center justify-between gap-3 border-t border-[#2D2418] bg-[#14100A] px-4 py-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2DC84]">
                    {activeReel.city} · {activeReel.statsLabel}
                  </p>
                  <p className="font-serif text-[17px] text-white">
                    {activeReel.title}
                  </p>
                </div>
                <a
                  href={activeReel.reelUrl || BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#1F180D] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F8E89A] hover:border-[#F8E89A]"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Portfolio Image Click-to-Zoom Lightbox */}
      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            key="reels-portfolio-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070C16]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="fixed right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D4AF37]/70 bg-[#0F1829] text-[#F8E89A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) =>
                  prev === null ? 0 : prev === 0 ? gallery.length - 1 : prev - 1
                );
              }}
              aria-label="Previous image"
              className="fixed left-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#D4AF37]/60 bg-[#0F1829]/90 text-[#F8E89A] hover:border-white cursor-pointer sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) =>
                  prev === null ? 0 : (prev + 1) % gallery.length
                );
              }}
              aria-label="Next image"
              className="fixed right-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#D4AF37]/60 bg-[#0F1829]/90 text-[#F8E89A] hover:border-white cursor-pointer sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.img
              key={activePhoto.src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
              src={activePhoto.src}
              alt={activePhoto.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86svh] max-w-[90vw] border border-[#D4AF37]/50 object-contain shadow-2xl"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
