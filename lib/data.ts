// ─────────────────────────────────────────────────────────────
// MAGALAS — Clean Homepage Content Architecture & Ecosystem Data
// Brand Palette:
// - Forest Ink:   #172923
// - Warm Ivory:   #F5F4EF
// - Digital Lime: #B9E769
// - Soft Slate:   #69766F
// ─────────────────────────────────────────────────────────────

import {
  BLENDY_SMOOTHIE_PROMPT,
  DISTILL_READABILITY_PROMPT,
  EMBERS_FOUNDRY_PROMPT,
  FOLIO_ROOM_PROMPT,
  HINA_WARDROBE_PROMPT,
  HIVEN_HONEY_PROMPT,
  MAGALAS_SCROLL_STORY_PROMPT,
  MAISON_VERREL_PROMPT,
  NOA_SEA_RING_PROMPT,
  NOWHERE_LOOKBOOK_PROMPT,
  ORVANTE_AGENCY_PROMPT,
  OSTRA_FOR_NOOR_PROMPT,
  PERLE_BOUTIQUE_PROMPT,
  REELMARK_HERO_PROMPT,
  SOLENE_PRODUCT_MODAL_PROMPT,
  STRIDE_PROTEIN_PROMPT,
  TARGO_HERO_PROMPT,
  VAULT_PASSWORD_HERO_PROMPT,
} from "./website-prompts";

import { SITE_CONFIG, buildWhatsAppUrl } from "./config";

export const CONTACT = {
  email: SITE_CONFIG.email,
  phoneDisplay: SITE_CONFIG.phoneDisplay,
  whatsapp: SITE_CONFIG.whatsappNumber,
  location: SITE_CONFIG.location,
  socials: SITE_CONFIG.socials,
};

export const whatsappLink = buildWhatsAppUrl;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMega: "services" as const },
  { label: "Work", href: "/work", hasMega: "work" as const },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const WORK_DROPDOWN = [
  {
    title: "Selected Work & Products",
    href: "/work",
    tag: "Portfolio",
  },
  {
    title: "Live Website Builds",
    href: "/websites",
    tag: "18 Live",
  },
  {
    title: "Software & Business Management Systems",
    href: "/work?category=Software+%26+Systems",
    tag: "Systems",
  },
  {
    title: "Creative Tools Lab",
    href: "/tools",
    tag: "Tools",
  },
];

export const SERVICES_MEGA = [
  {
    num: "01",
    slug: "website-design-development",
    title: "Website Development & Digital Experiences",
    desc: "Business websites, landing pages, e-commerce and custom web apps.",
    href: "/services/website-design-development",
    icon: "web" as const,
  },
  {
    num: "02",
    slug: "business-management-systems",
    title: "Software & Business Management Systems",
    desc: "Custom software, POS, inventory, booking and operational dashboards.",
    href: "/services/business-management-systems",
    icon: "system" as const,
  },
  {
    num: "03",
    slug: "graphic-design-branding",
    title: "Creative Design & Branding",
    desc: "Brand identity, guidelines, marketing assets and visual systems.",
    href: "/services/graphic-design-branding",
    icon: "brand" as const,
  },
  {
    num: "04",
    slug: "digital-marketing-seo",
    title: "Digital Marketing & Growth",
    desc: "Digital presence strategy, campaigns, content planning and reach.",
    href: "/services/digital-marketing-seo",
    icon: "marketing" as const,
  },
  {
    num: "05",
    slug: "business-hardware-it",
    title: "Business Hardware & IT Solutions",
    desc: "IT consulting, hardware sourcing, networking and workspace support.",
    href: "/services/business-hardware-it",
    icon: "hardware" as const,
  },
  {
    num: "06",
    slug: "business-automation",
    title: "Business Automation & Digital Transformation",
    desc: "Workflow automation, digitization and connected system integrations.",
    href: "/services/business-automation",
    icon: "automation" as const,
  },
];

export const WEBSITES_MEGA = [
  {
    title: "Distill",
    href: "/websites/distill-ai-readability",
    tag: "AI Scanner",
  },
  {
    title: "Orvante",
    href: "/websites/orvante-agency",
    tag: "Agency",
  },
  {
    title: "Embers Foundry",
    href: "/websites/embers-foundry",
    tag: "Cinematic",
  },
  {
    title: "PERLÉ",
    href: "/websites/perle-boutique-rail",
    tag: "Boutique",
  },
  {
    title: "Stride",
    href: "/websites/stride-protein-bar",
    tag: "3D Bar",
  },
];

export const TOOLS_MEGA = [
  {
    slug: "text-animations",
    title: "Typography Playground",
    desc: "Word and character reveal presets with copyable GSAP code.",
    badge: "Type",
    href: "/tools#text-animations",
  },
  {
    slug: "custom-cursors",
    title: "Hover & Field Effects",
    desc: "Dot Grid Warp and tactile cursor feedback experiments.",
    badge: "Motion",
    href: "/tools#custom-cursors",
  },
  {
    slug: "image-motion",
    title: "Image & Layout Motion",
    desc: "Clip-path reveals, smooth transitions and loop showcases.",
    badge: "Visual",
    href: "/tools#image-motion",
  },
  {
    slug: "creative-utilities",
    title: "Creative Utilities",
    desc: "Easing curves, color contrast tokens and layout references.",
    badge: "Toolkit",
    href: "/tools#creative-utilities",
  },
];

// 02 — What We Create (4 Core Pillars — Concise)
export const WHAT_WE_CREATE = [
  {
    num: "01",
    title: "Websites & Experiences",
    description: "Responsive sites and landing pages.",
    href: "/websites",
    tag: "Web",
  },
  {
    num: "02",
    title: "Software & Systems",
    description: "Custom platforms and POS software.",
    href: "/work",
    tag: "Systems",
  },
  {
    num: "03",
    title: "Design & Branding",
    description: "Visual identity and UI/UX systems.",
    href: "/inspiration",
    tag: "Brand",
  },
  {
    num: "04",
    title: "Automation & IT",
    description: "Connected workflows and tech setups.",
    href: "/services",
    tag: "Tech",
  },
];

// Preserved for /websites & compatibility
export const ECOSYSTEM_DESTINATIONS = [
  {
    number: "01",
    title: "Websites",
    subtitle: "Website Showcase",
    description: "Explore website designs, demos, previews and inspiration.",
    cta: "Explore Websites",
    href: "/websites",
    image: "/images/websites/web-hotel.jpg",
    layout: "featured" as const,
    stats: ["Live Preview", "Copy Prompt"],
  },
  {
    number: "02",
    title: "Creative Tools",
    subtitle: "Creative Playground",
    description: "Tools, effects, experiments and interactive components.",
    cta: "Explore Tools",
    href: "/tools",
    image: "/images/hero/hero-motion.jpg",
    layout: "tall" as const,
    stats: ["Typography", "Motion"],
  },
  {
    number: "03",
    title: "Inspiration",
    subtitle: "Design References",
    description: "Design inspiration, layouts, typography and color palettes.",
    cta: "Discover Inspiration",
    href: "/inspiration",
    image: "/images/websites/web-architecture.jpg",
    layout: "compact" as const,
    stats: ["Layouts", "Typography"],
  },
  {
    number: "04",
    title: "Selected Work",
    subtitle: "Real Projects",
    description: "JOYVITE, RetailOS, NEXLink and VeagroHub case studies.",
    cta: "View Selected Work",
    href: "/work",
    image: "/images/projects/proj-joyvite.jpg",
    layout: "horizontal" as const,
    stats: ["JOYVITE", "RetailOS", "NEXLink", "VeagroHub"],
  },
];

export type WebsiteCategory =
  | "Business"
  | "Portfolio"
  | "SaaS"
  | "E-commerce"
  | "Creative"
  | "Landing Pages"
  | "3D & Interactive";

export type WebsiteShowcaseItem = {
  slug: string;
  title: string;
  author: string;
  category: WebsiteCategory;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
  liveUrl: string;
  prompt: string;
  defaultTheme: {
    bg: string;
    fg: string;
    accent: string;
    headline: string;
    subheadline: string;
  };
};

// Real MAGALAS-created website prompts & runnable live builds (all samples removed)
export const WEBSITE_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    slug: "distill-ai-readability",
    title: "Distill — AI Readability Scanner Hero",
    author: "Created by MAGALAS",
    category: "SaaS",
    description:
      "Full-viewport AI-readability comparison hero where 6 Kessler mini-websites drift through a glowing #FF5A1F scanner beam, dissolving into 2D canvas pixel particles and revealing token-light HTML source.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Canvas Dissolve", "AI Readability", "Single-File HTML"],
    featured: true,
    liveUrl: "/demos/distill-ai-readability/index.html",
    prompt: DISTILL_READABILITY_PROMPT,
    defaultTheme: {
      bg: "#EEF0F2",
      fg: "#0F1115",
      accent: "#FF5A1F",
      headline: "Built for people. Read by machines.",
      subheadline: "Distill detects AI agents at the edge and serves them a clean, token-light version of every page.",
    },
  },
  {
    slug: "orvante-agency",
    title: "Orvante — Monochrome Branding Agency",
    author: "Created by MAGALAS",
    category: "Business",
    description:
      "Strict monochrome editorial branding-agency landing page with a #dadada portrait hero, sliding nav pill, frosted ORVANTE plate, scroll-filling manifesto, and bordered 56M+/10+ trust panel.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Editorial", "Monochrome", "Scroll Reveal"],
    featured: true,
    liveUrl: "/demos/orvante-agency/index.html",
    prompt: ORVANTE_AGENCY_PROMPT,
    defaultTheme: {
      bg: "#dadada",
      fg: "#111111",
      accent: "#000000",
      headline: "PURE DESIGN",
      subheadline: "Building stunning website that every brand deserves to be seen.",
    },
  },
  {
    slug: "embers-foundry",
    title: "Embers Foundry — Two-State Camera Courtyard",
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Dark cinematic full-viewport courtyard experience with giant 'Embers' typography behind charcoal rock mounds, WebCodecs MP4 frame-cache camera scrub, and 55-keyframe glide-then-settle transitions.",
    image: "/images/websites/web-3d.jpg",
    tags: ["WebCodecs Camera", "Single-File HTML", "Cinematic"],
    featured: true,
    liveUrl: "/demos/embers-foundry/index.html",
    prompt: EMBERS_FOUNDRY_PROMPT,
    defaultTheme: {
      bg: "#121110",
      fg: "#EDE3DA",
      accent: "#C5794B",
      headline: "FORGING ANCIENT FIRE INTO LASTING WISDOM.",
      subheadline: "A timeless craft, where heat and patience shape something greater than metal.",
    },
  },
  {
    slug: "perle-boutique-rail",
    title: "PERLÉ — Boutique Rail Hero",
    author: "Created by MAGALAS",
    category: "E-commerce",
    description:
      "Photo-real blush boutique room with a rose-gold rail carrying 12 satin and tulle dresses that turn front-on and part neighbours on hover, Modelled/Hanger product window, and flying dress-into-bag animation.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Boutique Rail", "Single-File HTML", "Web Animations"],
    featured: true,
    liveUrl: "/demos/perle-boutique-rail/index.html",
    prompt: PERLE_BOUTIQUE_PROMPT,
    defaultTheme: {
      bg: "#F2E1D8",
      fg: "#3A2620",
      accent: "#B88068",
      headline: "DRESS UP. GLOW UP.",
      subheadline: "Soft satin, pearl buttons and a little shine for tonight.",
    },
  },
  {
    slug: "stride-protein-bar",
    title: "Stride — Travelling 3D Protein Bar",
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Four-section Three.js WebGL plant protein bar landing page with one travelling 3D bar that sweeps into the hero arc, flips 180° in a pinned story, spins through a 20-piece storm, and lands on its shop card.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Three.js 3D", "Scroll Traveller", "E-commerce"],
    featured: true,
    liveUrl: "/demos/stride-protein-bar/index.html",
    prompt: STRIDE_PROTEIN_PROMPT,
    defaultTheme: {
      bg: "#ab9ac4",
      fg: "#1c1a1f",
      accent: "#f0e8e0",
      headline: "BERRY OAT",
      subheadline: "Five bold flavours of plant protein bar. Pressed, not baked.",
    },
  },
  {
    slug: "hina-wardrobe",
    title: "HINA — Little Wardrobe Garment Rail",
    author: "Created by MAGALAS",
    category: "E-commerce",
    description:
      "Calm pastel studio garment-rail hero with 12 sprite children's pieces on a diagonal white rail, hover pull-out swing, and a 3-tab blurred-stack detail view.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Garment Rail", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/hina-wardrobe/index.html",
    prompt: HINA_WARDROBE_PROMPT,
    defaultTheme: {
      bg: "#ECE6EB",
      fg: "#32333F",
      accent: "#9D9FE4",
      headline: "SMOCK DRESS",
      subheadline: "HINA — Little Wardrobe.",
    },
  },
  {
    slug: "noa-sea-ring",
    title: "Noa Ellsworth — Sea Ring Portfolio",
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Two-view single-file dark portfolio with an odometer loader, sunlit turquoise sea panel, 3D cylindrical ring of 16 motion cards and fill-in-the-blanks Build brief.",
    image: "/images/websites/web-3d.jpg",
    tags: ["3D Sea Ring", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/noa-sea-ring/index.html",
    prompt: NOA_SEA_RING_PROMPT,
    defaultTheme: {
      bg: "#0A0E11",
      fg: "#EEF4F6",
      accent: "#3AA8D0",
      headline: "Noa Ellsworth.",
      subheadline: "I craft products for startups, showreels for labels and free toolkits for learners.",
    },
  },
  {
    slug: "vault-password-hero",
    title: "Vault — Password Manager Security Hero",
    author: "Created by MAGALAS",
    category: "SaaS",
    description:
      "Full-viewport looping video hero in Helvetica Now Display Bold + Inter with inline Lucide Zap/LockKeyhole/Fingerprint icons, #7342E2 CTAs and slide-in mobile sheet.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Security SaaS", "Video Hero", "Framer Motion"],
    featured: true,
    liveUrl: "/demos/vault-password-hero/index.html",
    prompt: VAULT_PASSWORD_HERO_PROMPT,
    defaultTheme: {
      bg: "#ECEAE4",
      fg: "#192837",
      accent: "#7342E2",
      headline: "Lock Down Your Passwords",
      subheadline: "with Ironclad Security",
    },
  },
  {
    slug: "targo-hero",
    title: "Targo — Hero + About Video Landing",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    description:
      "Two-section futuristic infrastructure landing page in Quantico type and #15BCDF cyan accent with autoplay looping hero & hue-tinted About video and chamfered CTAs.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Video Hero", "Quantico", "Single-File HTML"],
    featured: true,
    liveUrl: "/demos/targo-hero/index.html",
    prompt: TARGO_HERO_PROMPT,
    defaultTheme: {
      bg: "#F2F1F0",
      fg: "#2B3033",
      accent: "#15BCDF",
      headline: "SCALING THE PLATFORM",
      subheadline: "FOR YOUR BUSINESS",
    },
  },
  {
    slug: "solene-product-modal",
    title: "SOLÈNE — Product Modal, Key Benefits & Cart",
    author: "Created by MAGALAS",
    category: "E-commerce",
    description:
      "Luxury botanical quick-view product modal with subtle scaling & colour-lifting Key Benefits hover cards, flying Add to Bag animation, and a slide-in Cart Drawer.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Product Modal", "Add to Cart", "Single-File HTML"],
    featured: true,
    liveUrl: "/demos/solene-product-modal/index.html",
    prompt: SOLENE_PRODUCT_MODAL_PROMPT,
    defaultTheme: {
      bg: "#F7F4EE",
      fg: "#1C1917",
      accent: "#244035",
      headline: "SOLÈNE",
      subheadline: "Quiet luxury for resilient skin.",
    },
  },
  {
    slug: "reelmark-hero",
    title: "Reelmark — Snackable Reels Hero",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    description:
      "Soft mint studio hero with a 10-card cylindrical curved video carousel powered by a single shared 5x2 MP4 grid, drag inertia and self-drawing green notes.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Video Carousel", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/reelmark-hero/index.html",
    prompt: REELMARK_HERO_PROMPT,
    defaultTheme: {
      bg: "#F5F8EF",
      fg: "#101410",
      accent: "#08482D",
      headline: "Captivate Crowds",
      subheadline: "with Snackable Reels",
    },
  },
  {
    slug: "ostra-for-noor",
    title: 'ostra · "For Noor" Pitch Letter & Photo Globe',
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Editorial pitch letter on warm paper broken by an interactive Three.js curved-tile 3D photo globe with SDF rounded corners, scroll spin and infinite work row.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Three.js Globe", "Editorial Letter", "WebGL Shader"],
    featured: true,
    liveUrl: "/demos/ostra-for-noor/index.html",
    prompt: OSTRA_FOR_NOOR_PROMPT,
    defaultTheme: {
      bg: "#E4DED3",
      fg: "#1B1815",
      accent: "#8A0B12",
      headline: "For Noor,",
      subheadline: "and what comes next",
    },
  },
  {
    slug: "folio-room",
    title: "Folio Room — 3D Book-Orbit Library Hero",
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Interactive 3D hardcover book-orbit hero on warm paper with 12 CSS-3D books, superellipse spring physics, drag-to-throw inertia, live search and swinging Focus cover view.",
    image: "/images/websites/web-3d.jpg",
    tags: ["3D Book Orbit", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/folio-room/index.html",
    prompt: FOLIO_ROOM_PROMPT,
    defaultTheme: {
      bg: "#F4F1EA",
      fg: "#141414",
      accent: "#B9E769",
      headline: "Folio Room",
      subheadline: "One Shelf for Every Curious Mind.",
    },
  },
  {
    slug: "hiven-raw-honey",
    title: "HIVEN Raw Honey — Four-Scene Product Story",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    description:
      "Four-scene pinned-product storytelling hero with lakeside water video loop, canvas-cleaned jar and hand cutouts, botanical ingredient ring and dark kitchen pedestal finale.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Pinned Story", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/hiven-raw-honey/index.html",
    prompt: HIVEN_HONEY_PROMPT,
    defaultTheme: {
      bg: "#2B1F14",
      fg: "#F6EEE2",
      accent: "#B9E769",
      headline: "HIVEN",
      subheadline: "Pure, Raw & Unfiltered Honey.",
    },
  },
  {
    slug: "nowhere-circle-lookbook",
    title: "NOWHERE® — Stay out of the loop (Circle Lookbook)",
    author: "Created by MAGALAS",
    category: "3D & Interactive",
    description:
      "Elliptical spring-physics streetwear lookbook with 9 editorial models, Ring/Grid view morph, FLIP focus inspection, garment tags and a printing torn-edge receipt.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Spring Lookbook", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/nowhere-circle-lookbook/index.html",
    prompt: NOWHERE_LOOKBOOK_PROMPT,
    defaultTheme: {
      bg: "#ECECEC",
      fg: "#000000",
      accent: "#B9E769",
      headline: "NOWHERE®",
      subheadline: "Stay out of the loop.",
    },
  },
  {
    slug: "maison-verrel-rail",
    title: 'Maison Verrel — "The Rail" Boutique Hero',
    author: "Created by MAGALAS",
    category: "E-commerce",
    description:
      "One-screen luxury fashion storefront with a curved gold clothing rail, 20 hanging garments with drag inertia & sway, hover 3D turn, full-screen quick-view and flying cart drawer.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Luxury Storefront", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/maison-verrel-rail/index.html",
    prompt: MAISON_VERREL_PROMPT,
    defaultTheme: {
      bg: "#FAF7F2",
      fg: "#1A1716",
      accent: "#B9E769",
      headline: "Maison Verrel",
      subheadline: "Autumn / Winter — The Rail.",
    },
  },
  {
    slug: "blendy-smoothie-hero",
    title: "Blendy — Smoothie Flavour Slider Hero",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    description:
      "Full-viewport 4-flavour pastel smoothie slider (Berry, Kiwi, Banana, Strawberry) with CSS cut-out sheet crops, 970ms measured clip-path wipe and parallax fruit layers.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Product Slider", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/blendy-smoothie-hero/index.html",
    prompt: BLENDY_SMOOTHIE_PROMPT,
    defaultTheme: {
      bg: "#C2B0DC",
      fg: "#FFFFFF",
      accent: "#B4D58A",
      headline: "Berry",
      subheadline: "Blendy — Real fruit smoothies.",
    },
  },
  {
    slug: "magalas-build-innovate-grow",
    title: 'MAGALAS — "Build. Innovate. Grow." Scroll Story',
    author: "Created by MAGALAS",
    category: "Creative",
    description:
      "Four-part scroll story with 7 pixel icons morphing into 'Build. Innovate. Grow.', 12 UI screen cards, 3D phone tile-grid zoom and horizontal manifesto.",
    image: "/images/websites/web-3d.jpg",
    tags: ["Scroll Story", "Single-File HTML", "Vanilla JS"],
    featured: true,
    liveUrl: "/demos/magalas-scroll-story/index.html",
    prompt: MAGALAS_SCROLL_STORY_PROMPT,
    defaultTheme: {
      bg: "#172923",
      fg: "#F5F4EF",
      accent: "#B9E769",
      headline: "Build. Innovate. Grow.",
      subheadline: "Technology Designed Around Your Business.",
    },
  },
];

export type TextAnimPreset = {
  id:
    | "rise-settle"
    | "fade-cascade"
    | "blur-in"
    | "slide-left"
    | "pop-scale"
    | "curtain-up"
    | "typewriter"
    | "flip-in";
  name: string;
  tagline: string;
  timing: string;
  easing: string;
  code: string;
};

export const TEXT_ANIM_PRESETS: TextAnimPreset[] = [
  {
    id: "rise-settle",
    name: "Rise & Settle",
    tagline: "Masked vertical word entrance with smooth deceleration.",
    timing: "900ms · 90ms stagger",
    easing: "cubic-bezier(.16, 1, .3, 1)",
    code: `gsap.fromTo(".word", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "expo.out" });`,
  },
  {
    id: "fade-cascade",
    name: "Fade Cascade",
    tagline: "Soft vertical drift paired with progressive opacity stagger.",
    timing: "800ms · 80ms stagger",
    easing: "cubic-bezier(.22, 1, .36, 1)",
    code: `gsap.fromTo(".word", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" });`,
  },
  {
    id: "blur-in",
    name: "Blur In",
    tagline: "Optical focus reveal from soft blur to sharp clarity.",
    timing: "880ms · 85ms stagger",
    easing: "cubic-bezier(.16, 1, .3, 1)",
    code: `gsap.fromTo(".word", { opacity: 0, filter: "blur(12px)", y: 12 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.88, stagger: 0.085 });`,
  },
  {
    id: "curtain-up",
    name: "Curtain Up",
    tagline: "Full clip-path curtain reveal from bottom baseline.",
    timing: "950ms · 100ms stagger",
    easing: "cubic-bezier(.65, 0, .35, 1)",
    code: `gsap.fromTo(".word", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.95, stagger: 0.1 });`,
  },
  {
    id: "slide-left",
    name: "Slide From Left",
    tagline: "Horizontal editorial sweep.",
    timing: "780ms · 75ms stagger",
    easing: "cubic-bezier(.16, 1, .3, 1)",
    code: `gsap.fromTo(".word", { opacity: 0, x: -32 }, { opacity: 1, x: 0, duration: 0.78, stagger: 0.075 });`,
  },
  {
    id: "pop-scale",
    name: "Pop Scale",
    tagline: "Spring scale entrance for short statements.",
    timing: "700ms · 70ms stagger",
    easing: "cubic-bezier(.34, 1.56, .64, 1)",
    code: `gsap.fromTo(".word", { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.07 });`,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    tagline: "Sequential character cadence with Digital Lime caret.",
    timing: "650ms · 32ms/char",
    easing: "steps(1, end)",
    code: `gsap.fromTo(".char", { opacity: 0 }, { opacity: 1, duration: 0.04, stagger: 0.032 });`,
  },
  {
    id: "flip-in",
    name: "Flip In",
    tagline: "3D rotation across the horizontal baseline.",
    timing: "900ms · 90ms stagger",
    easing: "cubic-bezier(.16, 1, .3, 1)",
    code: `gsap.fromTo(".word", { opacity: 0, rotateX: -75 }, { opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.09 });`,
  },
];

export const CREATIVE_TOOLS_LIST = [
  {
    slug: "text-animations",
    title: "Typography Playground",
    category: "Text Motion",
    description: "Test masked word and character animations and copy clean GSAP snippets.",
    metric: "Live Demo",
  },
  {
    slug: "custom-cursors",
    title: "Interactive Hover Field",
    category: "Cursors",
    description: "Dot Grid Warp and pointer-reactive surface experiments.",
    metric: "60fps Canvas",
  },
  {
    slug: "image-motion",
    title: "Motion & Shader Lab",
    category: "Shaders",
    description: "WebGL2 Glow ASCII shader, Fan Sweep motion loop and clip-path reveals.",
    metric: "WebGL2",
  },
];

// Selected Work / Projects (Honest status labels: Live Product / In Development / Concept)
export type ProjectTag = "PRODUCT" | "PLATFORM" | "SYSTEM" | "CLIENT" | "DEMO" | "CONCEPT";
export type ProjectCategory =
  | "Websites"
  | "Software & Systems"
  | "Digital Products"
  | "Creative Design";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  year: string;
  tag: ProjectTag;
  statusLabel: "Live Product" | "In Development" | "Concept";
  industry: string;
  services: string[];
  technologies: string[];
  summary: string;
  challenge: string;
  solution: string;
  palette: { bg: string; fg: string; accent: string };
  mock: "site" | "dashboard" | "brand" | "app";
  image?: string;
  liveDemoUrl?: string;
  exploreUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "joyvite",
    title: "JoyVite",
    category: "Digital Products",
    type: "Digital Event Invitations & Event Management",
    year: "2026",
    tag: "PRODUCT",
    statusLabel: "Live Product",
    industry: "Events & Hospitality",
    services: ["Digital Invitations", "RSVP Tracking", "QR Check-in", "Guest Messaging"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "WhatsApp/SMS API"],
    summary:
      "Digital invitations, RSVP tracking, guest list management, seating and instant QR check-in in one platform.",
    challenge:
      "Events involve many moving parts—invitations, replies, guest lists, seating and day-of check-in—which are slow to manage across separate spreadsheets and messaging threads.",
    solution:
      "JoyVite unifies the event journey: publish tailored digital invitations, collect structured RSVPs, communicate with guests and welcome attendees with fast QR check-in.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "app",
    image: "/images/projects/proj-joyvite.jpg",
    liveDemoUrl: "/work/joyvite",
  },
  {
    slug: "bulk-sms-messaging-system",
    title: "Bulk SMS Platform",
    category: "Digital Products",
    type: "Business Communication Platform",
    year: "2026",
    tag: "PRODUCT",
    statusLabel: "In Development",
    industry: "Business Communications",
    services: ["Contact Groups", "Bulk Compose", "Campaign Scheduling", "Delivery Tracking"],
    technologies: ["Next.js", "TypeScript", "REST Webhooks", "SMS Gateways"],
    summary:
      "Organise contact groups, send structured bulk SMS campaigns and follow message delivery from a clear dashboard.",
    challenge:
      "Reaching customers or members quickly by SMS is hard to manage manually—contact lists, message versions and delivery outcomes are easily lost or duplicated.",
    solution:
      "One focused messaging workspace to segment contacts, compose and schedule bulk campaigns, and review delivery logs without manual copy-pasting.",
    palette: { bg: "#F5F4EF", fg: "#172923", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-messaging.jpg",
    liveDemoUrl: "/work/bulk-sms-messaging-system",
  },
  {
    slug: "seating-management-system",
    title: "Seating Management System",
    category: "Software & Systems",
    type: "Interactive Event Floor Plan & Seat Lookup",
    year: "2026",
    tag: "SYSTEM",
    statusLabel: "In Development",
    industry: "Events & Conferences",
    services: ["Visual Floor Plans", "Table Layouts", "Guest Assignment", "Mobile Seat Lookup"],
    technologies: ["React", "TypeScript", "Canvas / SVG", "Mobile Web"],
    summary:
      "Visual table layouts, guest-to-seat assignment and instant mobile seat lookup for conferences and receptions.",
    challenge:
      "Seating plans maintained on paper or static spreadsheets break whenever last-minute guest changes arrive, causing queues at venue entrances.",
    solution:
      "An interactive floor plan editor where organisers arrange tables and assign guests while attendees check their table instantly on their phone.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-seating.jpg",
    liveDemoUrl: "/work/seating-management-system",
  },
  {
    slug: "business-management-system",
    title: "Business Management System (BMS)",
    category: "Software & Systems",
    type: "POS, Inventory & Operations Suite",
    year: "2026",
    tag: "SYSTEM",
    statusLabel: "In Development",
    industry: "Retail, Hospitality & Distribution",
    services: ["POS Checkout", "Inventory Control", "Multi-Branch", "Daily Reporting"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Role-Based Access"],
    summary:
      "Point-of-sale checkout, live stock control, branch reporting and cashflow tracking designed around daily operations.",
    challenge:
      "Growing retail and service businesses lose visibility when daily sales books, warehouse stock counts and branch expenses live in disconnected sheets.",
    solution:
      "BMS brings POS billing, stock alerts, staff permissions and operational summaries together into a dependable, mobile-accessible system.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-bms.jpg",
    liveDemoUrl: "/work/business-management-system",
  },
  {
    slug: "website-template-platform",
    title: "Website Solutions & Interactive Builds",
    category: "Websites",
    type: "Custom Websites & Interactive Concepts",
    year: "2026",
    tag: "PLATFORM",
    statusLabel: "Live Product",
    industry: "Multi-Sector Businesses",
    services: ["Custom Design", "Interactive Previews", "Responsive Web", "Performance"],
    technologies: ["Next.js", "Three.js", "GSAP", "Vanilla HTML/CSS/JS"],
    summary:
      "Interactive website concepts and production-ready web foundations showcasing editorial typography, motion and modern e-commerce.",
    challenge:
      "Businesses need websites that immediately earn trust and communicate clearly, rather than generic templates that blend into every competitor.",
    solution:
      "A curated library of live, interactive website experiences engineered by MAGALAS that demonstrate visual direction and can be tailored to client goals.",
    palette: { bg: "#EBE9E1", fg: "#172923", accent: "#69766F" },
    mock: "site",
    image: "/images/projects/proj-websites.jpg",
    liveDemoUrl: "/websites",
    exploreUrl: "/websites",
  },
  {
    slug: "magalas-brand-identity-system",
    title: "MAGALAS Design & Brand Architecture",
    category: "Creative Design",
    type: "Visual Identity & Digital Design System",
    year: "2026",
    tag: "CONCEPT",
    statusLabel: "Concept",
    industry: "Technology & Creative Studio",
    services: ["Brand Identity", "Color & Type Tokens", "UI Systems", "Creative Direction"],
    technologies: ["Design Tokens", "Figma", "Editorial Grids", "Motion Spec"],
    summary:
      "A structured visual system uniting Forest Ink, Warm Ivory and Digital Lime with disciplined typography across web and print.",
    challenge:
      "Growing brands often lose visual coherence as they expand across websites, social channels, decks and product interfaces.",
    solution:
      "A repeatable design language built on strict color contrast, editorial grid proportions and reusable UI components ready for multi-channel growth.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "brand",
    image: "/images/projects/proj-profile.jpg",
    liveDemoUrl: "/work/magalas-brand-identity-system",
  },
];

// Inspiration (4 clean discovery collections + Heroes & UI Wall sets)
export type InspirationCollection = {
  id: string;
  title: string;
  category: string;
  count: string;
  span: "large" | "tall" | "wide" | "compact";
  image: string;
  note: string;
  tokens: string[];
};

export const INSPIRATION_COLLECTIONS: InspirationCollection[] = [
  {
    id: "typography",
    title: "Typography & Hierarchy",
    category: "Typography",
    count: "Manrope + Inter",
    span: "large",
    image: "/images/websites/web-architecture.jpg",
    note: "Clear geometric sans scale paired with disciplined hierarchy.",
    tokens: ["Display Scale", "Editorial Rhythm", "High Contrast"],
  },
  {
    id: "layouts",
    title: "Heroes & Editorial Framing",
    category: "Heroes",
    count: "Full-Bleed & Split",
    span: "tall",
    image: "/images/hero/hero-studio.jpg",
    note: "Asymmetric grids, architectural framing and spacious pacing.",
    tokens: ["12-Col Grid", "Negative Space", "Asymmetry"],
  },
  {
    id: "colors",
    title: "Brand Surface Contrast",
    category: "Color Systems",
    count: "WCAG AAA Tokens",
    span: "compact",
    image: "/images/projects/proj-graphic.jpg",
    note: "Forest Ink, Warm Ivory and Digital Lime in harmony.",
    tokens: ["#172923", "#F5F4EF", "#B9E769", "#69766F"],
  },
  {
    id: "ui-ideas",
    title: "UI Wall & Patterns",
    category: "UI Wall",
    count: "Interactive Components",
    span: "wide",
    image: "/images/websites/web-saas.jpg",
    note: "Tactile interactions, modals and responsive controls.",
    tokens: ["Clean Controls", "Motion Easing", "Mobile First"],
  },
];

export type InspirationHeroPiece = {
  id: string;
  title: string;
  styleTag: string;
  headline: string;
  subline: string;
  image: string;
  layoutSpec: string;
  paletteSpec: string;
  prompt: string;
};

export const INSPIRATION_HEROES: InspirationHeroPiece[] = [
  {
    id: "coral-editorial",
    title: "Hospitality Full-Bleed Hero",
    styleTag: "Editorial Hospitality",
    headline: "Stay by the Ocean.",
    subline: "Full-viewport photography with calm bottom-left type lockup.",
    image: "/images/websites/web-hotel.jpg",
    layoutSpec: "Full-bleed 92vh · Masked Headline · Sticky Booking Pill",
    paletteSpec: "Forest Ink #172923 · Warm Ivory #F5F4EF",
    prompt: "Editorial coastal boutique hotel hero with full-bleed architectural photo, calm Manrope headline, and instant reservation pill.",
  },
  {
    id: "monograph-split",
    title: "Architectural Split Hero",
    styleTag: "Swiss Monograph",
    headline: "Quiet Permanence.",
    subline: "Oversized Manrope display paired with 5:7 studio photography.",
    image: "/images/websites/web-architecture.jpg",
    layoutSpec: "12-Col Asymmetric Split · Hairline Borders · Warm Ivory",
    paletteSpec: "Warm Ivory #F5F4EF · Forest Ink #172923",
    prompt: "Minimalist studio monograph hero with clean Warm Ivory surface, crisp grid hairlines, and tall architectural visual.",
  },
  {
    id: "spatial-dark",
    title: "Kinetic Dark Stage Hero",
    styleTag: "Creative Technology",
    headline: "Shape Digital Matter.",
    subline: "Center-lit WebGL atmosphere with tactile pill navigation.",
    image: "/images/websites/web-3d.jpg",
    layoutSpec: "Centered Atmospheric Stage · Volumetric Light · Kinetic Sub",
    paletteSpec: "Forest Ink #172923 · Digital Lime #B9E769",
    prompt: "Dark Forest Ink creative studio hero with volumetric Digital Lime bloom and sharp Manrope statement.",
  },
  {
    id: "fintech-conversion",
    title: "High-Contrast SaaS Hero",
    styleTag: "Fintech & Product",
    headline: "Settled in Seconds.",
    subline: "Product telemetry card floating over clean dark hero copy.",
    image: "/images/websites/web-fintech.jpg",
    layoutSpec: "Left Copy + Right Live Telemetry Card · Lime Primary CTA",
    paletteSpec: "Forest Ink #172923 · Digital Lime #B9E769",
    prompt: "B2B fintech launch hero pairing crisp value proposition with live settlement UI preview card.",
  },
];

export type UiWallTile = {
  id: string;
  title: string;
  tag: string;
  metric: string;
  image: string;
  note: string;
  span: "wide" | "tall" | "std";
};

export const INSPIRATION_UI_WALL: UiWallTile[] = [
  {
    id: "ui-telemetry",
    title: "Live Cashflow Surface",
    tag: "SaaS UI",
    metric: "14.6:1 Contrast",
    image: "/images/websites/web-saas.jpg",
    note: "High-density ledger cards framed with generous breathing room.",
    span: "wide",
  },
  {
    id: "ui-roasters",
    title: "Tactile Product Selector",
    tag: "E-Commerce",
    metric: "1-Tap Bag",
    image: "/images/websites/web-coffee.jpg",
    note: "Clean origin selectors and slide-out cart choreography.",
    span: "std",
  },
  {
    id: "ui-brandkit",
    title: "Master Brand Specimen",
    tag: "Identity",
    metric: "Grid System",
    image: "/images/projects/proj-graphic.jpg",
    note: "Geometric identity mark paired with modular token rules.",
    span: "tall",
  },
  {
    id: "ui-estate",
    title: "Property Spec Drawer",
    tag: "Real Estate",
    metric: "Floorplan Sync",
    image: "/images/websites/web-realestate.jpg",
    note: "Interactive viewing scheduler with instant unit filtering.",
    span: "std",
  },
  {
    id: "ui-menu",
    title: "Editorial Reservation Bar",
    tag: "Hospitality",
    metric: "2-Step Book",
    image: "/images/websites/web-restaurant.jpg",
    note: "Warm Ivory surface menus with zero visual clutter.",
    span: "std",
  },
  {
    id: "ui-studio",
    title: "Studio Command Palette",
    tag: "Navigation",
    metric: "Ctrl+K Ready",
    image: "/images/hero/hero-studio.jpg",
    note: "Instant keyboard search across projects, tools and services.",
    span: "wide",
  },
];

// 07 — Services (Six official categories plus a legacy product page)
export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  problem: string;
  solution: string;
  suitableFor: string;
  includes: string[];
  deliverables: string;
  previewImage: string;
  previewCaption: string;
  icon: "web" | "system" | "mobile" | "uiux" | "brand" | "marketing" | "hardware" | "automation";
};

export const SERVICE_PAGES: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Development & Digital Experiences",
    short: "Business websites, corporate sites, landing pages, e-commerce and custom web apps.",
    intro:
      "Modern, conversion-focused websites engineered for speed, clear storytelling and reliable performance on every screen.",
    problem:
      "Outdated, slow or generic websites erode trust before a prospective client ever gets in touch.",
    solution:
      "We plan, design and engineer bespoke responsive websites, CMS builds and e-commerce platforms structured around clear client action.",
    suitableFor:
      "Growing businesses, corporate teams, hospitality brands, institutions and founders launching online.",
    includes: [
      "Business & corporate websites",
      "Landing pages & portfolios",
      "E-commerce & website redesign",
      "Custom CMS & web applications",
    ],
    deliverables: "Responsive Build · CMS Setup · SEO & Performance · Launch Support",
    previewImage: "/images/websites/web-hotel.jpg",
    previewCaption: "Clear message, clear action across desktop and mobile.",
    icon: "web",
  },
  {
    slug: "business-management-systems",
    title: "Software & Business Management Systems",
    short: "Custom business systems, POS, inventory, booking, CRM and operational dashboards.",
    intro:
      "Practical software tailored around how your team actually operates—bringing sales, stock, customers and reporting into one system.",
    problem:
      "Disconnected spreadsheets, paper ledgers and manual handoffs slow teams down and hide operational leaks.",
    solution:
      "We architect dependable web applications, databases, POS checkout flows and custom dashboards built for everyday reliability.",
    suitableFor:
      "Retailers, hospitality operators, distributors, clinics, schools and multi-branch teams.",
    includes: [
      "Custom management & POS systems",
      "Inventory & stock tracking",
      "Booking & customer management (CRM)",
      "Operational dashboards & databases",
    ],
    deliverables: "Custom System · Role Access · Database & Backups · Team Training",
    previewImage: "/images/projects/proj-bms.jpg",
    previewCaption: "One source of truth connecting daily operations.",
    icon: "system",
  },
  {
    slug: "graphic-design-branding",
    title: "Creative Design & Branding",
    short: "Brand identity, visual guidelines, company profiles, flyers and campaign assets.",
    intro:
      "Distinctive visual communication that gives your business a consistent, credible presence online and in print.",
    problem:
      "Inconsistent visuals and ad-hoc graphics make strong businesses look smaller or less trustworthy than they are.",
    solution:
      "We build cohesive brand identities, usable guidelines and ready-to-deploy marketing collateral across every customer touchpoint.",
    suitableFor:
      "New ventures establishing identity and established businesses refreshing their market presence.",
    includes: [
      "Brand identity & brand guidelines",
      "Business profiles & pitch materials",
      "Social media, posters & flyers",
      "Digital campaign creative assets",
    ],
    deliverables: "Logo System · Brand Guide · Print & Social Kits · Source Files",
    previewImage: "/images/hero/hero-studio.jpg",
    previewCaption: "Grid-based identity and consistent brand applications.",
    icon: "brand",
  },
  {
    slug: "digital-products-platforms",
    title: "Digital Products & Platforms",
    short: "SaaS platforms, MVP development, product design and continuous feature iteration.",
    intro:
      "End-to-end product thinking, interface architecture and full-stack engineering for digital platforms built to scale.",
    problem:
      "Turning a product idea into a usable, maintainable platform stalls when UX design and software engineering work in silos.",
    solution:
      "We take products from concept and MVP validation through UX design, scalable platform architecture and ongoing feature growth.",
    suitableFor:
      "Startups, venture teams and organisations building proprietary digital platforms or SaaS tools.",
    includes: [
      "SaaS & multi-tenant platforms",
      "MVP scoping & rapid development",
      "UI/UX & platform architecture",
      "Feature development & iteration",
    ],
    deliverables: "Product Architecture · Interactive UI · Working MVP · Roadmap",
    previewImage: "/images/projects/proj-joyvite.jpg",
    previewCaption: "Product strategy paired with clean interface craft and engineering.",
    icon: "uiux",
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & Growth",
    short: "Digital presence strategy, social support, campaign design and online visibility.",
    intro:
      "Structured digital presence and campaign execution that keeps your business visible and consistent where customers look.",
    problem:
      "Sporadic posting and unfocused promotion consume time without building recognition or qualified inquiries.",
    solution:
      "We pair clear messaging, planned content calendars and cohesive campaign design to strengthen discoverability and steady reach.",
    suitableFor:
      "Consumer brands, service businesses and B2B companies expanding regional or international reach.",
    includes: [
      "Digital presence strategy",
      "Social media support & planning",
      "Digital campaign design",
      "Online visibility & marketing assets",
    ],
    deliverables: "Channel Plan · Content Calendar · Campaign Assets · Review",
    previewImage: "/images/hero/hero-websites.jpg",
    previewCaption: "Planned campaigns and consistent online storytelling.",
    icon: "marketing",
  },
  {
    slug: "business-hardware-it",
    title: "Business Hardware & IT Solutions",
    short: "IT consulting, technology setup, hardware sourcing, networking and ongoing support.",
    intro:
      "Dependable office technology foundations—recommended, configured and supported so your team stays productive.",
    problem:
      "Unreliable networks, mismatched hardware and reactive troubleshooting interrupt sales and daily work.",
    solution:
      "We advise on practical hardware, plan clean workspace networks and deliver structured IT setup and ongoing support.",
    suitableFor:
      "Offices, retail counters, hospitality venues and growing teams upgrading their technology setup.",
    includes: [
      "IT consulting & recommendations",
      "Hardware & POS equipment solutions",
      "Office & branch networking setup",
      "Ongoing business tech support",
    ],
    deliverables: "Infrastructure Audit · Network & Hardware Setup · Support",
    previewImage: "/images/industries/logistics.jpg",
    previewCaption: "Dependable hardware, connectivity and workspace support.",
    icon: "hardware",
  },
  {
    slug: "business-automation",
    title: "Business Automation & Digital Transformation",
    short: "Workflow automation, process digitization, system integrations and communication alerts.",
    intro:
      "Connect your tools, digitize repetitive manual work and streamline customer communication across your business.",
    problem:
      "Manual data re-entry, slow follow-ups and disconnected tools waste staff hours and cause preventable mistakes.",
    solution:
      "We map operational bottlenecks and build dependable integrations, automated notifications and digitized internal workflows.",
    suitableFor:
      "Operations-heavy teams ready to reduce manual work across sales, finance and customer messaging.",
    includes: [
      "Workflow & process automation",
      "Business process digitization",
      "System & payment integrations",
      "WhatsApp & SMS communication automation",
    ],
    deliverables: "Workflow Map · Connected APIs · Automated Alerts · Documentation",
    previewImage: "/images/websites/web-saas.jpg",
    previewCaption: "Connected workflows that eliminate repetitive manual steps.",
    icon: "automation",
  },
];

// Existing product URLs remain valid, while enquiries and menus use six categories.
export const SERVICES = SERVICE_PAGES.filter((page) => page.slug !== "digital-products-platforms");


// Our Process (6 Stages: Discover -> Plan -> Design -> Develop -> Test -> Launch)
export const PROCESS = [
  {
    num: "01",
    title: "Discover",
    text: "Understand the client's business, challenges, goals, and requirements.",
    deliverable: "Brief & Discovery",
    metric: "Stage 01",
  },
  {
    num: "02",
    title: "Plan",
    text: "Define project scope, strategy, deliverables, and realistic timeline.",
    deliverable: "Scope & Strategy",
    metric: "Stage 02",
  },
  {
    num: "03",
    title: "Design",
    text: "Create the user experience, interface architecture, and visual direction.",
    deliverable: "UX & Visual System",
    metric: "Stage 03",
  },
  {
    num: "04",
    title: "Develop",
    text: "Build, integrate, and implement the complete digital solution.",
    deliverable: "Engineering Build",
    metric: "Stage 04",
  },
  {
    num: "05",
    title: "Test",
    text: "Review functionality, quality, responsiveness, accessibility, and performance.",
    deliverable: "QA & Verification",
    metric: "Stage 05",
  },
  {
    num: "06",
    title: "Launch",
    text: "Deliver, deploy to production, and provide structured ongoing support.",
    deliverable: "Deploy & Support",
    metric: "Stage 06",
  },
];

// About MAGALAS (Honest Capabilities — zero fabricated statistics)
export const COMPANY_METRICS = [
  { num: "07", label: "Core Service Divisions" },
  { num: "06", label: "Structured Delivery Phases" },
  { num: "18", label: "Interactive Web Builds" },
  { num: "01", label: "Integrated Studio Partner" },
];

export const WHY_PRINCIPLES = [
  {
    num: "01",
    title: "Business-focused solutions",
    detail: "We start with your operational goals and customer needs before selecting tools.",
  },
  {
    num: "02",
    title: "Thoughtful design",
    detail: "Every layout, typographic scale and interaction serves clarity and trust.",
  },
  {
    num: "03",
    title: "Modern technology",
    detail: "Clean, maintainable engineering stacks chosen for speed and dependability.",
  },
  {
    num: "04",
    title: "Practical problem-solving",
    detail: "Direct solutions to real bottlenecks instead of unnecessary complexity.",
  },
  {
    num: "05",
    title: "Scalable development",
    detail: "Foundations designed to grow cleanly as your products and team expand.",
  },
  {
    num: "06",
    title: "Direct collaboration",
    detail: "Work directly with the designers and engineers building your project.",
  },
  {
    num: "07",
    title: "Reliable communication",
    detail: "Plain language, structured milestones and clear updates at every stage.",
  },
];

export const HOMEPAGE_FAQS = [
  {
    q: "What can we hire MAGALAS to build?",
    a: "Websites, business software, branding, growth systems, IT setups and workflow automation.",
  },
  {
    q: "How long does a project take?",
    a: "Websites take 3–5 weeks; custom platforms take 6–12 weeks depending on scope.",
  },
  {
    q: "How do we start a project?",
    a: "Click Start a Project or message us on WhatsApp — we reply within 24 hours.",
  },
];

// Preserved exports for inner pages (/industries, /about, /insights)
export type Industry = {
  slug: string;
  title: string;
  image: string;
  solution: string;
  challenges: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "retail-ecommerce",
    title: "Retail & E-commerce",
    image: "/images/industries/retail.jpg",
    solution: "RetailOS POS, inventory systems, online stores and mobile payments.",
    challenges: ["Stock losses & manual counting", "Selling beyond the physical shop", "Tracking daily sales"],
  },
  {
    slug: "hospitality-tourism",
    title: "Hospitality & Events",
    image: "/images/industries/hospitality.jpg",
    solution: "Booking websites, JOYVITE event platforms and guest experiences.",
    challenges: ["Third-party booking commissions", "Event guest & RSVP management", "Direct international reach"],
  },
  {
    slug: "education",
    title: "Education",
    image: "/images/industries/education.jpg",
    solution: "School management systems, portals and e-learning platforms.",
    challenges: ["Fee tracking & reporting", "Parent communication", "Results & records management"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    image: "/images/industries/healthcare.jpg",
    solution: "Clinic management, patient records and appointment booking.",
    challenges: ["Paper patient records", "Long waiting times", "Billing & insurance claims"],
  },
  {
    slug: "finance-saccos",
    title: "Finance & SACCOs",
    image: "/images/industries/finance.jpg",
    solution: "SACCO & microfinance systems, member portals and loan tracking.",
    challenges: ["Loan & savings tracking", "Member transparency", "Regulatory reporting"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    image: "/images/industries/realestate.jpg",
    solution: "Property listing websites, tenant & rent management systems.",
    challenges: ["Showcasing properties online", "Rent collection", "Lead management"],
  },
];

export const PILLARS = WHY_PRINCIPLES.map((p) => ({
  title: p.title,
  text: p.detail,
}));

export const STATS = [
  { value: 100, suffix: "%", label: "Custom-engineered & mobile-first" },
  { value: 24, suffix: "h", label: "Direct response time" },
  { value: 5, suffix: "", label: "Core agency services" },
  { value: 4, suffix: "", label: "Flagship software platforms" },
];

export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "why-your-business-needs-a-pos-system",
    title: "Why your business needs a modern management system in 2026",
    category: "Business Systems",
    date: "Nov 2026",
    readTime: "5 min",
    excerpt: "Manual sales books cost more than you think. Here's how a connected POS & inventory system pays for itself.",
    body: [
      "For many small and medium businesses, the paper ledger is still the main source of truth. It works — until it doesn't. Missing pages, calculation errors and unrecorded sales quietly eat into profit every single day.",
      "A modern management system like RetailOS records every transaction automatically, updates stock in real time and gives owners a clear view of performance from their phone.",
      "When you know which products move, which branch performs and when stock runs low, you buy smarter, price better and grow with confidence.",
    ],
  },
  {
    slug: "mobile-first-design-for-african-markets",
    title: "Editorial, mobile-first design for African markets",
    category: "Design",
    date: "Oct 2026",
    readTime: "4 min",
    excerpt: "Most of your customers will experience your brand on a phone first. Design for clarity and speed.",
    body: [
      "In Tanzania and across East Africa, the majority of digital traffic comes from mobile devices.",
      "Mobile-first editorial design means starting with strong typographic hierarchy, disciplined color contrast and purposeful motion that never blocks reading.",
      "The result is a faster, clearer experience for every visitor — and stronger conversion across both mobile and desktop.",
    ],
  },
  {
    slug: "website-vs-social-media",
    title: "Website or social media: why your business needs a digital flagship",
    category: "Strategy",
    date: "Sep 2026",
    readTime: "6 min",
    excerpt: "Social media builds attention. An art-directed website builds authority and conversion.",
    body: [
      "Social media is excellent for daily reach, but you don't own the platform — algorithms shift and posts disappear in hours.",
      "Your website is your permanent digital headquarters: it ranks on search engines, demonstrates your craft and earns trust while you sleep.",
      "The strongest brands use social channels to spark curiosity and their website to convert that attention into lasting client relationships.",
    ],
  },
];

export const TEAM = [
  { name: "Magalas B.", role: "Founder · Creative & Technical Director" },
  { name: "Design Lead", role: "UI/UX & Brand Systems" },
  { name: "Systems Lead", role: "Software Platforms & Architecture" },
  { name: "Frontend Lead", role: "Interactive Web & Motion" },
];


// Official Packages & Quotation Layout (Brand Guidelines v1.1 Page 49)
export type ServicePackage = {
  id: string;
  tier: string;
  audience: string;
  priceLabel: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  href: string;
};

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "starter",
    tier: "STARTER",
    audience: "For small businesses getting online",
    priceLabel: "Request quote",
    features: [
      "Brand-aligned website",
      "Up to 5 pages",
      "Mobile-first build",
      "Basic SEO",
    ],
    ctaLabel: "Discuss Starter Scope",
    href: "/contact?type=project&service=Website+Design+%26+Development",
  },
  {
    id: "business",
    tier: "BUSINESS",
    audience: "For growing companies",
    priceLabel: "Request quote",
    featured: true,
    badge: "Popular",
    features: [
      "Everything in Starter",
      "Custom UI/UX design",
      "Booking or e-commerce",
      "Analytics + 3 months support",
    ],
    ctaLabel: "Start a Project",
    href: "/contact?type=project&service=Website+Design+%26+Development",
  },
  {
    id: "custom",
    tier: "CUSTOM",
    audience: "For systems & automation",
    priceLabel: "Request quote",
    features: [
      "POS / inventory / custom software",
      "Payments, WhatsApp & SMS APIs",
      "Training + SLA support",
      "Phased delivery",
    ],
    ctaLabel: "Discuss Custom Scope",
    href: "/contact?type=project&service=Software+%26+Business+Systems",
  },
];

// Official Core Values (7 Studio Values)
export const BRAND_VALUES = [
  {
    num: "01",
    title: "Innovation",
    desc: "Applying modern technology thoughtfully where it creates genuine advantage.",
  },
  {
    num: "02",
    title: "Quality",
    desc: "Disciplined engineering, clean visual systems and thorough verification.",
  },
  {
    num: "03",
    title: "Integrity",
    desc: "Honest scopes, transparent status reporting and dependable follow-through.",
  },
  {
    num: "04",
    title: "Creativity",
    desc: "Original art direction and memorable digital experiences, never generic templates.",
  },
  {
    num: "05",
    title: "Collaboration",
    desc: "Direct partnership with clients from discovery through launch and growth.",
  },
  {
    num: "06",
    title: "Growth",
    desc: "Building scalable foundations that support evolving teams and markets.",
  },
  {
    num: "07",
    title: "Practicality",
    desc: "Prioritising clear, usable tools that solve real operational problems.",
  },
];
