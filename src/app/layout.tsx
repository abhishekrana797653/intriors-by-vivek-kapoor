import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { FloatingSocials } from "@/components/FloatingSocials";
import { SiteCurtainReveal } from "@/components/SiteCurtainReveal";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://interiorsbyvivekkapoor.com";

const PAGE_TITLE =
  "Interiors by Vivek Kapoor | Best Turnkey Interior Designer in Delhi NCR";
const PAGE_DESCRIPTION =
  "20+ years of experience in luxury Residential (2BHK, 3BHK, Villas) and Commercial Turnkey Interior Design across Pitampura, Delhi NCR, Bangalore, Hyderabad, and Surat. Book a consultation today.";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#eef1f5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Turnkey interior designer in Delhi NCR",
    "Luxury interior designer in Pitampura",
    "Residential and commercial interior design",
    "3BHK turnkey interior design",
    "2BHK turnkey interior design",
    "Office interior designer",
    "Pan-India interior design studio",
    "Interior designer in Delhi Hyderabad Bangalore Surat Nagpur",
    "Interiors by Vivek Kapoor",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Interiors by Vivek Kapoor",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury 3BHK Turnkey Interior Design in Pitampura Delhi by Vivek Kapoor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/images/logo-mark.webp", type: "image/webp" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["InteriorDesign", "LocalBusiness"],
  name: "Interiors by Vivek Kapoor",
  description: PAGE_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/images/og-image.jpg`,
  logo: `${SITE_URL}/images/logo-mark.webp`,
  telephone: "+91 88607 65765",
  email: "vivekkapoor.vkp@gmail.com",
  foundingDate: "2005",
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pitampura",
    addressLocality: "Pitampura",
    addressRegion: "Delhi NCR",
    addressCountry: "IN",
  },
  areaServed: [
    "Delhi NCR",
    "Pitampura",
    "Bangalore",
    "Hyderabad",
    "Surat",
    "Nagpur",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Turnkey Interior Design Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Residential Turnkey Interior Design (1BHK, 2BHK, 3BHK & Villas)",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial & Office Turnkey Interior Design",
        },
      },
    ],
  },
  sameAs: [
    "https://instagram.com/interiorsby_vivekkapoor",
    "https://youtube.com/channel/UCpWTbqmp6c6Lh6ma1b7Xr9A",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} bg-[#EEF1F5]`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#EEF1F5] text-[#0B0B0B] antialiased selection:bg-[#D4AF37]/25 selection:text-[#0B0B0B]">
        <MotionProvider>
          <SiteCurtainReveal />
          {children}
          <FloatingSocials />
        </MotionProvider>
      </body>
    </html>
  );
}
