import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTENSIONS = [".webp", ".avif", ".png", ".jpg", ".jpeg"];

export interface GalleryPhoto {
  name: string;
  src: string;
  isCustom: boolean;
}

/**
 * Scans public/images once per server render and maps slot stems
 * (e.g. "hero-atelier") to their highest-priority resolved public URL.
 * Prefers compressed .webp/.avif for mobile-first speed while allowing
 * Codex-generated .png/.jpg drops to swap in automatically.
 */
export function getAvailableImages(): Record<string, string> {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const resolved: Record<string, string> = {};
  const bestPriority: Record<string, number> = {};

  if (!fs.existsSync(imagesDir)) {
    return resolved;
  }

  let files: string[] = [];
  try {
    files = fs.readdirSync(imagesDir);
  } catch {
    return resolved;
  }

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const priority = SUPPORTED_EXTENSIONS.indexOf(ext);
    if (priority === -1) continue;
    const stem = path.basename(file, ext);
    if (bestPriority[stem] === undefined || priority < bestPriority[stem]) {
      bestPriority[stem] = priority;
      resolved[stem] = `/images/${file}`;
    }
  }

  return resolved;
}

/**
 * Scans public/images/portfolio/ for user-supplied portfolio images.
 * Any image dropped into that folder appears automatically on /portfolio.
 */
export function getPortfolioGalleryImages(): { name: string; src: string; isCustom: boolean }[] {
  const customDir = path.join(process.cwd(), "public", "images", "portfolio");
  const items: { name: string; src: string; isCustom: boolean }[] = [];

  if (fs.existsSync(customDir)) {
    try {
      const files = fs.readdirSync(customDir).sort((a, b) => {
        const numA = Number.parseInt(a, 10) || 0;
        const numB = Number.parseInt(b, 10) || 0;
        // Surface newly added uploads (14+) cleanly at the top while keeping each project sequence ordered
        const aNew = numA >= 14 ? 0 : 1;
        const bNew = numB >= 14 ? 0 : 1;
        if (aNew !== bNew) return aNew - bNew;
        return a.localeCompare(b);
      });
      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (!SUPPORTED_EXTENSIONS.includes(ext)) continue;
        const label = path
          .basename(file, ext)
          .replace(/[-_]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
        items.push({ name: label, src: `/images/portfolio/${file}`, isCustom: true });
      }
    } catch {
      // ignore read failure
    }
  }

  if (items.length > 0) {
    return items;
  }

  // Fallback to curated interior images already in public/images until custom photos are added
  const available = getAvailableImages();
  const showcaseOrder: { key: string; name: string }[] = [
    { key: "hero-atelier", name: "Luxury Living Room Turnkey Interior Design in Pitampura Delhi by Vivek Kapoor" },
    { key: "project-white-pavilion", name: "Luxury 3BHK Turnkey Interior Design in Pitampura Delhi NCR by Vivek Kapoor" },
    { key: "project-penthouse-aurum", name: "Modern Residential Dining Turnkey Interior Design in Delhi NCR" },
    { key: "project-maison-lumiere", name: "Luxury Master Bedroom 2BHK and 3BHK Interior Design by Vivek Kapoor" },
    { key: "project-gallery-residence", name: "Turnkey Villa Staircase Architecture by Interiors by Vivek Kapoor" },
    { key: "service-architecture", name: "Pan-India Interior Design Studio Corridor in Hyderabad and Bangalore" },
    { key: "service-residential", name: "Residential Turnkey Interior Design Lounge in Surat and Delhi NCR" },
    { key: "service-hospitality", name: "Commercial Office Interior Designer Reception Lobby in Delhi NCR" },
    { key: "service-bespoke", name: "Bespoke Residential and Commercial Interior Detailing by Vivek Kapoor" },
  ];

  for (const entry of showcaseOrder) {
    if (available[entry.key]) {
      items.push({ name: entry.name, src: available[entry.key], isCustom: false });
    }
  }

  return items;
}
