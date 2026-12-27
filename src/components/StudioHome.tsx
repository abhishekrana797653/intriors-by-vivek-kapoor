"use client";

import { useState } from "react";
import type { GalleryPhoto } from "@/lib/assets";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PanIndiaPresence } from "./PanIndiaPresence";
import { ManifestoSection } from "./ManifestoSection";
import { AtelierMenuSection } from "./AtelierMenuSection";
import { CardStackProjects } from "./CardStackProjects";
import { MethodologySection } from "./MethodologySection";
import { PrincipalsSection } from "./PrincipalsSection";
import { MaterialitySection } from "./MaterialitySection";
import { ConsultationPathway } from "./ConsultationPathway";
import { PressAndTestimonials } from "./PressAndTestimonials";
import { ReelsShowcaseSection } from "./ReelsShowcaseSection";
import { TrustReviewsSection } from "./TrustReviewsSection";
import { BookingModal, FooterSection } from "./FooterAndModal";

interface StudioHomeProps {
  images: Record<string, string>;
  gallery: GalleryPhoto[];
}

interface BookingPreset {
  source?: string;
  projectType?: string;
  notes?: string;
}

export function StudioHome({ images, gallery }: StudioHomeProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>();

  const handleOpenBooking = (preset?: BookingPreset) => {
    setBookingPreset(preset);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#EEF1F5] text-[#0B0B0B]">
      <Navbar logoSrc={images["logo-mark"]} onOpenBooking={handleOpenBooking} />
      <main>
        <HeroSection
          heroSrc={images["hero-atelier"]}
          onOpenBooking={handleOpenBooking}
        />
        <PanIndiaPresence />
        <ManifestoSection />
        <AtelierMenuSection images={images} onOpenBooking={handleOpenBooking} />
        <CardStackProjects images={images} onOpenBooking={handleOpenBooking} />
        <ReelsShowcaseSection images={images} gallery={gallery} />
        <MethodologySection />
        <PrincipalsSection images={images} />
        <MaterialitySection images={images} />
        <ConsultationPathway onOpenBooking={handleOpenBooking} />
        <TrustReviewsSection />
        <PressAndTestimonials />
      </main>
      <FooterSection
        logoSrc={images["logo-mark"]}
        onOpenBooking={handleOpenBooking}
      />
      <BookingModal
        open={bookingOpen}
        preset={bookingPreset}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
