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
  FOLIO_ROOM_PROMPT,
  HIVEN_HONEY_PROMPT,
  MAGALAS_SCROLL_STORY_PROMPT,
  MAISON_VERREL_PROMPT,
  NOWHERE_LOOKBOOK_PROMPT,
  OSTRA_FOR_NOOR_PROMPT,
  REELMARK_HERO_PROMPT,
} from "./website-prompts";

export const CONTACT = {
  email: "hello@magalas.co.tz",
  phoneDisplay: "+255 700 000 000",
  whatsapp: "255700000000",
  location: "Tanzania · Working internationally",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X", href: "https://x.com" },
    { label: "Behance", href: "https://behance.net" },
  ],
};

export const whatsappLink = (
  text = "Hello MAGALAS, I'd like to discuss a project."
) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Websites", href: "/websites", hasMega: "websites" as const },
  { label: "Tools", href: "/tools", hasMega: "tools" as const },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services", hasMega: "services" as const },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES_MEGA = [
  {
    num: "01",
    slug: "website-design-development",
    title: "Digital Experiences",
    desc: "Business websites, landing pages and tailored e-commerce platforms.",
    href: "/services/website-design-development",
    icon: "web" as const,
  },
  {
    num: "02",
    slug: "business-management-systems",
    title: "Business Systems",
    desc: "Custom software, POS checkout, inventory and BMS operational suites.",
    href: "/services/business-management-systems",
    icon: "system" as const,
  },
  {
    num: "03",
    slug: "ui-ux-design",
    title: "Creative Studio",
    desc: "UI/UX systems, visual identity, brand guidelines and interactive craft.",
    href: "/services/ui-ux-design",
    icon: "uiux" as const,
  },
  {
    num: "04",
    slug: "digital-marketing-seo",
    title: "Digital Growth",
    desc: "Structured campaigns, search visibility and consistent brand presence.",
    href: "/services/digital-marketing-seo",
    icon: "marketing" as const,
  },
  {
    num: "05",
    slug: "business-hardware-it",
    title: "Technology Solutions",
    desc: "Business IT infrastructure, workspace networking and POS hardware.",
    href: "/services/business-hardware-it",
    icon: "hardware" as const,
  },
  {
    num: "06",
    slug: "business-automation",
    title: "Business Automation",
    desc: "Connected workflows, payment webhooks and WhatsApp/SMS notifications.",
    href: "/services/business-automation",
    icon: "automation" as const,
  },
];

export const WEBSITES_MEGA = [
  {
    title: "Reelmark — Snackable Reels Hero",
    desc: "Cylindrical 10-card curved video carousel synced from one 5x2 MP4 grid with hand-drawn notes.",
    href: "/websites/reelmark-hero",
    tag: "Created by MAGALAS",
    image: "/images/websites/web-3d.jpg",
  },
  {
    title: 'ostra · "For Noor" Pitch & Photo Globe',
    desc: "Warm editorial pitch letter broken by an interactive Three.js curved-tile 3D photo globe.",
    href: "/websites/ostra-for-noor",
    tag: "Created by MAGALAS",
    image: "/images/websites/web-3d.jpg",
  },
  {
    title: "Folio Room — 3D Book-Orbit Library",
    desc: "12 CSS-3D hardcovers orbiting on a spring superellipse with drag-to-throw and Focus cover view.",
    href: "/websites/folio-room",
    tag: "Created by MAGALAS",
    image: "/images/websites/web-3d.jpg",
  },
  {
    title: "HIVEN Raw Honey — Four-Scene Story",
    desc: "Pinned honey jar journey with lakeside video plate, botanical ring and dark kitchen finale.",
    href: "/websites/hiven-raw-honey",
    tag: "Created by MAGALAS",
    image: "/images/websites/web-3d.jpg",
  },
  {
    title: "NOWHERE® — Circle Lookbook",
    desc: "9-look elliptical spring lookbook with Ring/Grid morph, FLIP focus and shoppable receipt.",
    href: "/websites/nowhere-circle-lookbook",
    tag: "Created by MAGALAS",
    image: "/images/websites/web-3d.jpg",
  },
  {
    title: "All 8 Live Website Prompts",
    desc: "Explore all 8 live builds (including Maison Verrel, Blendy & MAGALAS) with free copyable prompts.",
    href: "/websites",
    tag: "8 Live Builds",
    image: "/images/websites/web-3d.jpg",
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
    title: "Interactive Hover & Field Effects",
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

// Selected Work / Projects (Official MAGALAS Company Profile 2026)
export type ProjectTag = "PRODUCT" | "PLATFORM" | "SYSTEM" | "CLIENT" | "DEMO" | "CONCEPT";
export type ProjectCategory = "Websites" | "Systems" | "Design" | "Case Studies";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  year: string;
  tag: ProjectTag;
  statusLabel?: string;
  industry: string;
  services: string[];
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
    slug: "joyvite-event-platform",
    title: "JoyVite",
    category: "Systems",
    type: "Digital Event Management Platform",
    year: "2026",
    tag: "PRODUCT",
    statusLabel: "MAGALAS PRODUCT",
    industry: "Events & Hospitality",
    services: ["Invitations", "RSVP", "Check-in", "Seating", "Messaging"],
    summary:
      "Digital invitations, RSVP tracking, seating and instant QR check-in.",
    challenge:
      "Events involve many moving parts—invitations, replies, guest lists, seating and day-of check-in—which are slow to manage across separate tools.",
    solution:
      "JoyVite brings the event journey into one platform: create digital invitations, collect RSVPs, manage guests, communicate and welcome guests with QR check-in.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "app",
    image: "/images/projects/proj-joyvite.jpg",
    liveDemoUrl: "/work/joyvite-event-platform",
  },
  {
    slug: "seating-management-system",
    title: "Seating Management System",
    category: "Systems",
    type: "Event Technology",
    year: "2026",
    tag: "SYSTEM",
    statusLabel: "MAGALAS SYSTEM",
    industry: "Events & Conferences",
    services: ["Floor Plan", "Tables", "Guests", "Assign", "Mobile Lookup"],
    summary:
      "Visual table layouts, guest assignment and instant mobile seat lookup.",
    challenge:
      "Seating plans drawn on paper or spreadsheets are hard to update, and guests often struggle to find where they should sit.",
    solution:
      "A visual seating plan where organisers arrange tables and seats, assign guests and review the full layout while guests look up their own seat.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-seating.jpg",
    liveDemoUrl: "/work/seating-management-system",
  },
  {
    slug: "business-management-system",
    title: "BMS — Business Management System",
    category: "Systems",
    type: "POS, Inventory & Operations Suite",
    year: "2026",
    tag: "SYSTEM",
    statusLabel: "MAGALAS SYSTEM",
    industry: "Retail, Hospitality & Distribution",
    services: ["POS Checkout", "Inventory", "Multi-Branch", "Reports", "Billing"],
    summary:
      "Unified point-of-sale, live stock control, branch reporting and cashflow tracking.",
    challenge:
      "Growing retail and hospitality businesses lose margin when daily sales books, warehouse stock counts and branch expenses live in disconnected spreadsheets.",
    solution:
      "BMS unites fast POS billing, real-time inventory alerts, staff permissions and executive profit summaries inside one dependable dashboard.",
    palette: { bg: "#172923", fg: "#F5F4EF", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-bms.jpg",
    liveDemoUrl: "/work/business-management-system",
  },
  {
    slug: "bulk-sms-messaging-system",
    title: "Bulk SMS Messaging System",
    category: "Systems",
    type: "Communication Technology",
    year: "2026",
    tag: "PRODUCT",
    statusLabel: "MAGALAS PRODUCT",
    industry: "Business Communications",
    services: ["Dashboard", "Contacts", "Compose", "Campaigns", "Delivery"],
    summary:
      "Manage contact groups, launch bulk campaigns and track SMS delivery.",
    challenge:
      "Reaching many people quickly by SMS is hard to organise by hand—contact lists, message versions and delivery results are easily lost or duplicated.",
    solution:
      "One focused platform to manage contacts, write and send messages in bulk, organise campaigns and follow live delivery status as messages are sent.",
    palette: { bg: "#F5F4EF", fg: "#172923", accent: "#B9E769" },
    mock: "dashboard",
    image: "/images/projects/proj-messaging.jpg",
    liveDemoUrl: "/work/bulk-sms-messaging-system",
  },
  {
    slug: "website-template-platform",
    title: "Website Template Platform",
    category: "Websites",
    type: "Web Development",
    year: "2026",
    tag: "PLATFORM",
    statusLabel: "IN DEVELOPMENT",
    industry: "Small & Growing Businesses",
    services: ["Gallery", "Preview", "Categories", "Duplicate", "Customise"],
    summary:
      "Browse, preview, duplicate and customise responsive website templates.",
    challenge:
      "Many businesses need a credible website quickly, but starting from a blank page takes time, design skill and budget.",
    solution:
      "Explore a gallery of industry templates, see live mobile and desktop previews, duplicate a project and customise it to fit your business.",
    palette: { bg: "#EBE9E1", fg: "#172923", accent: "#69766F" },
    mock: "site",
    image: "/images/projects/proj-websites.jpg",
    liveDemoUrl: "/work/website-template-platform",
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

// 07 — Services (6 official service areas from MAGALAS Company Profile 2026)
export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  problem: string;
  includes: string[];
  deliverables: string;
  previewImage: string;
  previewCaption: string;
  icon: "web" | "system" | "mobile" | "uiux" | "brand" | "marketing" | "hardware" | "automation";
};

export const SERVICES: Service[] = [
  {
    slug: "website-design-development",
    title: "Web Development",
    short: "Responsive business websites, landing pages and e-commerce.",
    intro:
      "Websites and digital experiences engineered to present your brand clearly across every screen.",
    problem:
      "Outdated or slow websites cost you credibility. We build fast, responsive websites structured around your goals.",
    includes: [
      "Business websites",
      "Landing pages",
      "E-commerce experiences",
      "Performance & SEO",
    ],
    deliverables: "Desktop · Tablet · Mobile",
    previewImage: "/images/websites/web-hotel.jpg",
    previewCaption: "Clear message, clear action across desktop and mobile.",
    icon: "web",
  },
  {
    slug: "business-management-systems",
    title: "Software Development",
    short: "Custom software, POS, BMS and internal workflow tools.",
    intro:
      "Business-focused software that organises daily operations and keeps data in one place.",
    problem:
      "Scattered spreadsheets slow teams down. We build reliable systems tailored to real workflows.",
    includes: [
      "Business management systems (BMS)",
      "Point-of-sale (POS)",
      "Inventory & reporting",
      "Multi-branch portals",
    ],
    deliverables: "Sales / POS · Inventory · Reports · Customers",
    previewImage: "/images/projects/proj-bms.jpg",
    previewCaption: "One source of truth connecting daily operations.",
    icon: "system",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Interfaces, design systems and interactive prototypes.",
    intro:
      "Human-centred interfaces, clean typography systems and tested user journeys built for clarity.",
    problem:
      "Confusing software drives customers and staff away. We design intuitive screens that feel effortless from first click.",
    includes: [
      "Interface design",
      "Design systems",
      "Interactive prototypes",
      "Usability audits",
    ],
    deliverables: "Wireframes · UI Kit · Interactive Prototype",
    previewImage: "/images/projects/proj-graphic.jpg",
    previewCaption: "Disciplined hierarchy and responsive interface craft.",
    icon: "uiux",
  },
  {
    slug: "business-automation",
    title: "Automation",
    short: "Connected workflows, payment hooks and automated alerts.",
    intro:
      "Helping businesses connect their tools, reduce repetitive work and focus on real decisions.",
    problem:
      "Manual copy-pasting across tools slows your team and invites errors.",
    includes: [
      "Workflow automation",
      "WhatsApp & SMS notifications",
      "Payment integrations",
      "Automated reporting",
    ],
    deliverables: "Triggers · Record Sync · Instant Reports",
    previewImage: "/images/websites/web-saas.jpg",
    previewCaption: "Connected workflows that eliminate repetitive manual steps.",
    icon: "automation",
  },
  {
    slug: "graphic-design-branding",
    title: "Creative Design & Branding",
    short: "Visual identity, brand guidelines and marketing design.",
    intro:
      "Visual communication that gives a business a consistent, recognisable and credible presence.",
    problem:
      "Inconsistent visuals dilute trust. We craft structured brand systems ready for every touchpoint.",
    includes: [
      "Visual identity",
      "Brand applications",
      "Graphic design",
      "Marketing collateral",
    ],
    deliverables: "Logo Mark · Brand Guidelines · Print & Social",
    previewImage: "/images/hero/hero-studio.jpg",
    previewCaption: "Grid-based identity and consistent brand applications.",
    icon: "brand",
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & Growth",
    short: "Digital presence, campaigns and growth strategy.",
    intro:
      "Structured creative and digital campaigns that share your business story with consistency.",
    problem:
      "Random posting wastes effort. We pair clear creative direction with consistent weekly execution.",
    includes: [
      "Digital presence",
      "Social media creative",
      "Digital campaigns",
      "Growth strategy",
    ],
    deliverables: "Content Calendar · Campaigns · Analytics",
    previewImage: "/images/hero/hero-websites.jpg",
    previewCaption: "Planned campaigns and consistent online storytelling.",
    icon: "marketing",
  },
  {
    slug: "business-hardware-it",
    title: "Business Hardware & IT Solutions",
    short: "Business infrastructure, hardware and IT support.",
    intro:
      "The technology foundation a business relies on — planned, set up and supported with care.",
    problem:
      "Unreliable networks and ad-hoc hardware disrupt operations. We design clean, dependable office setups.",
    includes: [
      "Business IT infrastructure",
      "Hardware sourcing",
      "Network & IT setup",
      "Ongoing tech support",
    ],
    deliverables: "Router & Firewall · Workstations · POS Hardware",
    previewImage: "/images/industries/logistics.jpg",
    previewCaption: "Dependable hardware, connectivity and workspace support.",
    icon: "hardware",
  },
];

// Our Process (Company Profile 2026 — 6 Stages)
export const PROCESS = [
  {
    title: "Discover",
    text: "Understand the business and challenges.",
    deliverable: "Brief & Audit",
    metric: "Stage",
  },
  {
    title: "Strategize",
    text: "Identify the practical digital solution.",
    deliverable: "Scope & Plan",
    metric: "Stage",
  },
  {
    title: "Design",
    text: "Create clear, user-focused experiences.",
    deliverable: "UI & Prototype",
    metric: "Stage",
  },
  {
    title: "Develop",
    text: "Build reliable software and systems.",
    deliverable: "Production Build",
    metric: "Stage",
  },
  {
    title: "Deliver",
    text: "Test, launch and support launch.",
    deliverable: "QA & Handover",
    metric: "Stage",
  },
  {
    title: "Improve",
    text: "Refine and evolve as needs grow.",
    deliverable: "Support & Updates",
    metric: "Stage",
  },
];

// About MAGALAS (Official Metrics + 6 Principles + Compact FAQ)
export const COMPANY_METRICS = [
  { num: "7", label: "Service Divisions" },
  { num: "5", label: "Digital Products" },
  { num: "7", label: "Audiences Served" },
  { num: "6", label: "Stage Approach" },
];

export const WHY_PRINCIPLES = [
  {
    num: "01",
    title: "Business-first thinking",
    detail: "We start with the business problem, then choose the technology.",
  },
  {
    num: "02",
    title: "Purposeful design",
    detail: "Every layout, screen and detail has a clear reason to exist.",
  },
  {
    num: "03",
    title: "Practical technology",
    detail: "Reliable, appropriate tools over unnecessary complexity.",
  },
  {
    num: "04",
    title: "Quality-focused delivery",
    detail: "Careful testing and review before anything is launched.",
  },
  {
    num: "05",
    title: "Clear communication",
    detail: "Plain language, regular updates and no surprises.",
  },
  {
    num: "06",
    title: "Long-term improvement",
    detail: "Ongoing support and refinement as the business evolves.",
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
    ctaLabel: "Get a quote",
    href: "/start?plan=starter",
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
    ctaLabel: "Start a project",
    href: "/start?plan=business",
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
    ctaLabel: "Get a quote",
    href: "/start?plan=custom",
  },
];

// Official Core Values (Brand Guidelines v1.1 Page 5)
export const BRAND_VALUES = [
  {
    num: "01",
    title: "Simplicity",
    desc: "Minimal layouts, clear interfaces and clear language.",
  },
  {
    num: "02",
    title: "Innovation",
    desc: "Modern systems applied only where they create real value.",
  },
  {
    num: "03",
    title: "Quality",
    desc: "Consistent grids, tested builds and disciplined craft.",
  },
  {
    num: "04",
    title: "Reliability",
    desc: "Plain commitments, steady delivery and honest support.",
  },
  {
    num: "05",
    title: "Business Impact",
    desc: "Success measured in client outcomes, never decoration.",
  },
];
