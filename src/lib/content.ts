export interface AtelierService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  image: string;
  alt: string;
}

export interface StackProject {
  id: string;
  index: string;
  title: string;
  location: string;
  typology: string;
  area: string;
  year: string;
  summary: string;
  narrative: string;
  credits: { role: string; name: string }[];
  highlights: string[];
  image: string;
  alt: string;
}

export interface MethodologyStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  duration: string;
}

export interface Principal {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
  alt: string;
}

export interface MaterialSwatch {
  id: string;
  code: string;
  name: string;
  origin: string;
  finish: string;
  note: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  project: string;
  city: string;
}

export interface InstagramReelItem {
  id: string;
  title: string;
  city: string;
  statsLabel: string;
  alt: string;
  posterKey: string;
  posterUrl?: string;
  reelUrl?: string;
  videoUrl?: string;
  playbackRate?: number;
  featured?: boolean;
}

/**
 * 4 Real Instagram Reels for Interiors by Vivek Kapoor (@interiorsby_vivekkapoor & @vivekkapoor.official).
 * Videos are served locally from `public/videos/` for instant continuous muted autoplay loops.
 * Update `statsLabel` below if you want to display exact Instagram Insights play/view counts.
 */
export const INSTAGRAM_REELS: InstagramReelItem[] = [
  {
    id: "reel-1",
    title: "Paschim Vihar Turnkey Tour",
    city: "Delhi NCR",
    statsLabel: "158 likes",
    alt: "Residential and Salon turnkey walkthrough reel by Interiors by Vivek Kapoor",
    posterKey: "hero-atelier",
    posterUrl: "/videos/reel-1.webp",
    videoUrl: "/videos/reel-1.mp4",
    reelUrl: "https://www.instagram.com/reel/DZPQ_EuygvR/",
  },
  {
    id: "reel-2",
    title: "Terracotta & Salon Tour",
    city: "@interiorsby_vivekkapoor",
    statsLabel: "6,018 likes",
    alt: "Luxury turnkey salon walkthrough reel by Interiors by Vivek Kapoor",
    posterKey: "project-white-pavilion",
    posterUrl: "/videos/reel-2.webp",
    videoUrl: "/videos/reel-2.mp4",
    reelUrl: "https://www.instagram.com/reel/DgsHUS7yMcC/",
  },
  {
    id: "reel-3",
    title: "On-Site Brick & Arch Reveal",
    city: "Turnkey Execution",
    statsLabel: "235 likes",
    alt: "On-site terracotta tiles and arches execution reel by Vivek Kapoor",
    posterKey: "project-penthouse-aurum",
    posterUrl: "/videos/reel-3.webp",
    videoUrl: "/videos/reel-3.mp4",
    reelUrl: "https://www.instagram.com/reel/DhGGzGfyeTT/",
  },
  {
    id: "reel-4",
    title: "Empty Space to Luxury Salon",
    city: "@vivekkapoor.official",
    statsLabel: "3,023 likes",
    alt: "Before and after turnkey salon interior transformation reel by Vivek Kapoor",
    posterKey: "service-hospitality",
    posterUrl: "/videos/reel-4.webp",
    videoUrl: "/videos/reel-4.mp4",
    reelUrl: "https://www.instagram.com/vivekkapoor.official/reel/DYzxKO6zFRT/",
  },
];

export const BRAND = {
  name: "Interiors by Vivek Kapoor",
  monogram: "IVK",
  tagline:
    "20+ years of Residential & Commercial Turnkey Interior Design across Pitampura, Delhi NCR, Bangalore, Hyderabad, Surat & Nagpur.",
  email: "vivekkapoor.vkp@gmail.com",
  bookingEmail: "vivekkapoor.vkp@gmail.com",
  phone: "+91 88607 65765",
  whatsappUrl:
    "https://wa.me/918860765765?text=Hello%20Interiors%20by%20Vivek%20Kapoor%2C%20I%20would%20like%20to%20book%20a%20turnkey%20interior%20design%20consultation.",
  instagramUrl: "https://instagram.com/interiorsby_vivekkapoor",
  youtubeUrl: "https://youtube.com/channel/UCpWTbqmp6c6Lh6ma1b7Xr9A",
  linkedinUrl: "https://linkedin.com/company/interiors-by-vivek-kapoor",
  cities: [
    "Pitampura, Delhi NCR",
    "Bangalore",
    "Hyderabad",
    "Surat",
    "Nagpur",
  ],
  logoPath: "/images/logo-mark.webp",
} as const;

export const PAN_INDIA_MARQUEE_PRIMARY = [
  "Pitampura · Delhi NCR",
  "Bangalore",
  "Hyderabad",
  "Nagpur",
  "Surat",
  "Influencers & Studios",
  "Residential 1BHK–3BHK",
  "Commercial Turnkey",
] as const;

export const PAN_INDIA_MARQUEE_SECONDARY = [
  { city: "Bangalore", note: "Turnkey Luxury Residences" },
  { city: "Hyderabad", note: "Flagship Commercial & Salons" },
  { city: "Nagpur", note: "Bespoke Villas & Ceilings" },
  { city: "Surat", note: "Modern Suites & Joinery" },
  { city: "Pitampura · Delhi NCR", note: "Principal Design Studio HQ" },
  { city: "Influencers", note: "Creator Spaces & Collabs" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#atelier" },
  { label: "Portfolio", href: "/#portfolio-showcase" },
  { label: "Contact", href: "/#contact" },
] as const;

export const STUDIO_METRICS = [
  { target: 20, suffix: "+", value: "20+", label: "Years of Experience", note: "Turnkey Excellence" },
  { target: 250, suffix: "+", value: "250+", label: "Completed Spaces", note: "Residential & Commercial" },
  { target: 5, suffix: "", value: "5", label: "Major Cities", note: "Delhi NCR · Hyd · Blr · Surat · Nagpur" },
  { target: 100, suffix: "%", value: "100%", label: "Turnkey Execution", note: "Concept to handover" },
] as const;

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: "spatial-architecture",
    index: "01",
    title: "Spatial Architecture",
    subtitle: "Structural volume, proportion & daylight mastery",
    description:
      "We re-engineer structural axes, vaulted apertures, and circulation planes so natural daylight shapes every surface with gallery precision.",
    deliverables: ["Architectural Planning", "Daylight Modeling", "Ceiling Geometry"],
    timeline: "8–16 Weeks",
    image: "/images/service-architecture.png",
    alt: "Luxury turnkey interior design corridor in Pitampura Delhi NCR by Interiors by Vivek Kapoor",
  },
  {
    id: "private-residences",
    index: "02",
    title: "Private Residences",
    subtitle: "Bespoke penthouses, villas & collector homes",
    description:
      "Calm sanctuary living crafted on optical pure-white stone and lime plaster, balanced with hand-brushed metallic gold detailing that ages gracefully.",
    deliverables: ["Full Interior Architecture", "Kitchen & Bath Suites", "Art Curation"],
    timeline: "16–32 Weeks",
    image: "/images/service-residential.png",
    alt: "Luxury 3BHK turnkey interior design living room in Pitampura Delhi by Vivek Kapoor",
  },
  {
    id: "boutique-hospitality",
    index: "03",
    title: "Boutique Hospitality",
    subtitle: "Flagship clinics, private salons & luxury hotels",
    description:
      "Serene hospitality destinations choreographed from threshold to suite—elevating arrival rituals with luminous calm and tactile restraint.",
    deliverables: ["Lobby & Arrival Design", "Guest Suite Prototyping", "Lighting Choreography"],
    timeline: "20–40 Weeks",
    image: "/images/service-hospitality.png",
    alt: "Commercial office interior designer reception lobby in Delhi NCR by Interiors by Vivek Kapoor",
  },
  {
    id: "bespoke-furnishings",
    index: "04",
    title: "Bespoke Furnishings",
    subtitle: "Numbered furniture editions & architectural brasswork",
    description:
      "Custom monolith tables, bouclé lounge forms, and CNC-milled satin brass lighting sculpted exclusively to anchor each commission.",
    deliverables: ["Custom Furniture CAD", "Brass Hardware Fabrication", "Textile Specification"],
    timeline: "6–14 Weeks",
    image: "/images/service-bespoke.png",
    alt: "Bespoke luxury furniture and turnkey interior detailing by Interiors by Vivek Kapoor",
  },
];

export const STACK_PROJECTS: StackProject[] = [
  {
    id: "n-salon-arches",
    index: "01",
    title: "N Salon Luxe — Illuminated Arches",
    location: "Hyderabad, India",
    typology: "Commercial Turnkey",
    area: "3,800 sq. ft.",
    year: "2026",
    summary:
      "Warm terracotta backlit arches, bespoke brass-wire lounge seating, and green veined Indian marble flooring executed end-to-end as a flagship turnkey commission.",
    narrative:
      "Designed and delivered turnkey by Interiors by Vivek Kapoor, this Hyderabad flagship transforms architectural circulation into a rhythmic sequence of glowing arched bays anchored by custom curved emerald-marble floor inlays.",
    credits: [
      { role: "Turnkey Interior Design", name: "Interiors by Vivek Kapoor" },
      { role: "Location", name: "Hyderabad · Pan-India Studio" },
      { role: "Scope", name: "Commercial Interior Design & Execution" },
    ],
    highlights: ["LED Backlit Arches", "Emerald Marble Floor", "Custom Brass Chairs"],
    image: "/images/project-white-pavilion.png",
    alt: "Turnkey Commercial Interior Design in Hyderabad by Interiors by Vivek Kapoor featuring illuminated terracotta arches and green marble",
  },
  {
    id: "amber-arch-sweep",
    index: "02",
    title: "The Amber Vault Lounge",
    location: "Pitampura, Delhi NCR",
    typology: "Luxury Turnkey Commission",
    area: "4,400 sq. ft.",
    year: "2026",
    summary:
      "Sweeping sculptural arches, custom curved tan leather banquette seating, and warm architectural cove illumination engineered for timeless poise.",
    narrative:
      "Combining bespoke millwork, seamless acoustic curves, and rich natural stones, our Pitampura & Delhi NCR design team delivers turnkey residential 2BHK/3BHK homes and flagship commercial destinations with zero compromise.",
    credits: [
      { role: "Turnkey Interior Design", name: "Interiors by Vivek Kapoor" },
      { role: "Principal Studio", name: "Pitampura, Delhi NCR" },
      { role: "Scope", name: "Architecture, Lighting & Custom Seating" },
    ],
    highlights: ["Curved Banquette Seating", "Fluted Wood Joinery", "Turnkey Lighting Design"],
    image: "/images/project-penthouse-aurum.png",
    alt: "Luxury Turnkey Interior Designer in Delhi NCR — Amber illuminated arches and curved lounge seating by Vivek Kapoor",
  },
  {
    id: "spa-wash-sanctuary",
    index: "03",
    title: "Bespoke Lounge & Timber Wall",
    location: "Bangalore & Hyderabad",
    typology: "Commercial Hospitality",
    area: "3,200 sq. ft.",
    year: "2025",
    summary:
      "Warm backlit timber display paneling paired with custom ribbed cognac lounge seating and serene acoustic lighting.",
    narrative:
      "Every detail—from concealed linear grazing light along walnut shelving to ergonomic leather seating proportions—reflects 20+ years of turnkey design and site execution mastery.",
    credits: [
      { role: "Turnkey Interior Design", name: "Interiors by Vivek Kapoor" },
      { role: "Cities Served", name: "Delhi NCR · Bangalore · Hyderabad · Surat" },
      { role: "Scope", name: "Turnkey Build & Custom Millwork" },
    ],
    highlights: ["Backlit Timber Shelving", "Custom Lounge Chairs", "Concealed Cove Lighting"],
    image: "/images/project-maison-lumiere.png",
    alt: "Luxury Commercial Lounge Turnkey Interior Design with warm wood paneling by Interiors by Vivek Kapoor",
  },
  {
    id: "terracotta-stair-atrium",
    index: "04",
    title: "Terracotta & Marble Staircase",
    location: "Delhi NCR · Pitampura",
    typology: "Residential & Commercial",
    area: "5,600 sq. ft.",
    year: "2026",
    summary:
      "Granite treads with warm terracotta tile risers, deep green marble stair capping, bespoke wood wainscoting, and brass lantern sconces.",
    narrative:
      "Crafted to elevate everyday transition spaces into memorable architectural moments, featuring hand-finished plaster panels and warm metallic brass wall fixtures.",
    credits: [
      { role: "Turnkey Interior Design", name: "Interiors by Vivek Kapoor" },
      { role: "Principal Studio", name: "Pitampura, Delhi NCR" },
      { role: "Scope", name: "Turnkey Staircase & Wall Paneling" },
    ],
    highlights: ["Green Marble Handrail", "Terracotta Tile Risers", "Brass Wall Sconces"],
    image: "/images/project-gallery-residence.png",
    alt: "Turnkey 3BHK and Commercial Staircase Interior Design in Delhi NCR by Vivek Kapoor",
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    index: "01",
    phase: "Phase I",
    title: "Spatial Discovery",
    description:
      "Architectural survey, sun-path evaluation, lifestyle briefing, and precision baseline documentation—mirroring clinical diagnostic rigor.",
    duration: "Weeks 01–02",
  },
  {
    index: "02",
    phase: "Phase II",
    title: "Concept Choreography",
    description:
      "Proportion studies, optical white light testing, circulation narratives, and photoreal architectural perspectives tuned across day and night.",
    duration: "Weeks 03–06",
  },
  {
    index: "03",
    phase: "Phase III",
    title: "Material Curation",
    description:
      "Direct quarry selection of cool-veined Statuario marble, custom satin brass sheen calibration, and full-scale joinery mockups.",
    duration: "Weeks 07–14",
  },
  {
    index: "04",
    phase: "Phase IV",
    title: "Artisanal Handover",
    description:
      "White-glove site supervision, custom lighting scene programming, sculptural staging, and final archival photographic documentation.",
    duration: "Completion",
  },
];

export const PRINCIPALS: Principal[] = [
  {
    name: "Vivek Kapoor",
    role: "Founder & Principal Interior Architect",
    credentials: "20+ Years Turnkey Experience · Pitampura, Delhi NCR · Pan-India",
    bio: "From Blueprint to Beauty — personally directing architectural planning, luxury residential 1BHK–3BHK homes, flagship commercial salons & offices, and end-to-end site supervision across Delhi NCR, Bangalore, Hyderabad, Surat, and Nagpur.",
    image: "/images/principal-vivek.webp",
    alt: "Vivek Kapoor, Founder of Interiors by Vivek Kapoor, seated at an outdoor architectural studio table with laptop",
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: "statuario",
    code: "MAT—01",
    name: "Carved Terracotta & Marble",
    origin: "Pitampura Studio · Pan-India",
    finish: "Sculpted botanical relief & stone plinth",
    note: "Hand-crafted architectural arch cladding anchored with emerald-green marble skirtings.",
    image: "/images/material-statuario.png",
    alt: "Bespoke terracotta botanical arch cladding and marble flooring by Interiors by Vivek Kapoor",
  },
  {
    id: "brass",
    code: "MAT—02",
    name: "Architectural Trim & Brass Sconces",
    origin: "Custom Studio Detailing",
    finish: "Brushed brass & fluted wall molding",
    note: "Precision vertical molding profiles paired with warm fluted-glass brass wall sconces.",
    image: "/images/material-brass.png",
    alt: "Wall molding paneling and brushed brass glass sconces in Pitampura Delhi by Vivek Kapoor",
  },
  {
    id: "plaster",
    code: "MAT—03",
    name: "Hand-Painted Botanical Mural",
    origin: "Artisanal Site Commission",
    finish: "Mineral matte mural art & warm grazing",
    note: "Custom site-executed nature artwork illuminated with sculptural upward and downward sconces.",
    image: "/images/material-plaster.png",
    alt: "Hand-painted bespoke terracotta botanical mural wall by Interiors by Vivek Kapoor",
  },
  {
    id: "oak",
    code: "MAT—04",
    name: "Textured Stucco & Veined Stone",
    origin: "Residential & Commercial Finish",
    finish: "Tactile lime plaster & emerald stone",
    note: "Warm minimalist textured plaster walls balanced against deep green marble floors and saddle leather.",
    image: "/images/material-oak.png",
    alt: "Luxury textured plaster wall, sculptural seating and green marble interior by Vivek Kapoor",
  },
];

export const PRESS_PUBLICATIONS = [
  "ARCHITECTURAL DIGEST",
  "WALLPAPER*",
  "ELLE DECOR",
  "VOGUE LIVING",
  "DEZEEN",
  "FRAME MAGAZINE",
  "WORLD INTERIORS",
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Walking into our residence feels like exhaling inside a private gallery. Pure light holds every corner, and every brass line was executed to the millimeter.",
    author: "R. & S. Singhania",
    project: "The White Pavilion",
    city: "Mumbai",
  },
  {
    quote:
      "They approach interior architecture with the precision of a Swiss laboratory and the poise of a couture house. Zero noise, zero compromise.",
    author: "Claire Deveraux",
    project: "Penthouse Aurum",
    city: "London",
  },
  {
    quote:
      "Most studios soften white into beige. interior design studio proved how luminous, calm, and unmistakably regal pure optical white with metallic gold truly feels.",
    author: "Dr. Kabir Deshmukh",
    project: "Maison Lumière & Private Clinic",
    city: "New Delhi",
  },
];

export interface GoogleReview {
  name: string;
  city: string;
  projectType: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Rohan & Sneha Kulkarni",
    city: "Mumbai",
    projectType: "4 BHK Residence",
    rating: 5,
    timeAgo: "2 weeks ago",
    text: "Every room looks calm, balanced, and built to exact drawings. The marble veining and brushed brass details exceeded what we imagined—delivered right on the promised handover date.",
  },
  {
    name: "Dr. Meera Nair",
    city: "New Delhi",
    projectType: "Flagship Dermatology Clinic",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Patients immediately notice how peaceful and spotless the clinic feels. The reception desk, lighting tone, and acoustic privacy transformed our entire brand experience.",
  },
  {
    name: "Aditya Sharma",
    city: "Mumbai",
    projectType: "3 BHK Turnkey Home",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Zero confusion, zero hidden surprises. From BHK layout planning to custom wardrobes and final chandelier install, the team stayed communicative every single week.",
  },
  {
    name: "Claire Deveraux",
    city: "London",
    projectType: "Penthouse Commission",
    rating: 5,
    timeAgo: "3 months ago",
    text: "Architectural discipline paired with true warmth. Their material samples and daylight checks ensured every surface looked refined morning through night.",
  },
  {
    name: "Karan & Priya Malhotra",
    city: "New Delhi",
    projectType: "Commercial Office Suite",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Our executive office now feels like a quiet luxury lounge. Clients constantly compliment the stone finishes, concealed lighting, and clean proportions.",
  },
  {
    name: "Devika Rao",
    city: "Mumbai",
    projectType: "2 BHK Apartment",
    rating: 5,
    timeAgo: "5 months ago",
    text: "They maximized every inch of our 2 BHK without clutter. Storage is seamless, light flows effortlessly, and the gold hardware touches feel genuinely timeless.",
  },
];
