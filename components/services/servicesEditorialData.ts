export type ServiceChapterId =
  | "websites"
  | "software"
  | "branding"
  | "products"
  | "growth"
  | "infrastructure"
  | "automation";

export type ServiceChapter = {
  id: ServiceChapterId;
  num: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  capabilities: string[];
  ctaLabel: string;
  serviceParam: string;
  detailSlug: string;
  theme: "ivory" | "ink";
};

export const SERVICE_CHAPTERS: ServiceChapter[] = [
  {
    id: "websites",
    num: "01",
    category: "DIGITAL EXPERIENCES",
    title: "Website Design & Development",
    shortTitle: "Websites",
    description:
      "We design and develop high-performance websites that communicate your brand, deliver exceptional user experiences, and help turn visitors into customers.",
    capabilities: [
      "Business & Corporate Websites",
      "Landing Pages",
      "E-commerce Websites",
      "Portfolio Websites",
      "Website Redesign",
      "CMS Development",
      "Custom Web Applications",
    ],
    ctaLabel: "Explore Website Solutions",
    serviceParam: "Website Design & Development",
    detailSlug: "website-design-development",
    theme: "ivory",
  },
  {
    id: "software",
    num: "02",
    category: "BUSINESS TECHNOLOGY",
    title: "Software & Business Systems",
    shortTitle: "Software",
    description:
      "We build custom digital systems that simplify operations, improve workflows, and help businesses manage their activities more efficiently.",
    capabilities: [
      "Management Systems",
      "POS Systems",
      "Inventory Systems",
      "Booking Systems",
      "Customer Management",
      "Business Dashboards",
      "Custom Applications",
    ],
    ctaLabel: "Explore Software Solutions",
    serviceParam: "Software & Business Systems",
    detailSlug: "business-management-systems",
    theme: "ink",
  },
  {
    id: "branding",
    num: "03",
    category: "VISUAL IDENTITY",
    title: "Creative Design & Branding",
    shortTitle: "Branding",
    description:
      "We create visual identities and creative assets that communicate ideas, establish brand recognition, and make businesses stand out.",
    capabilities: [
      "Brand Identity",
      "Brand Guidelines",
      "Graphic Design",
      "Social Media Design",
      "Marketing Materials",
      "Posters & Flyers",
      "Digital Campaign Assets",
    ],
    ctaLabel: "Explore Creative Services",
    serviceParam: "Creative Design & Branding",
    detailSlug: "graphic-design-branding",
    theme: "ivory",
  },
  {
    id: "products",
    num: "04",
    category: "PRODUCT DEVELOPMENT",
    title: "Digital Products & Platforms",
    shortTitle: "Products",
    description:
      "We transform ideas into digital products and platforms designed to solve real problems, deliver value, and scale over time.",
    capabilities: [
      "SaaS Products",
      "Digital Platforms",
      "MVP Development",
      "Product Design",
      "Product Architecture",
      "Web Applications",
      "Platform Development",
    ],
    ctaLabel: "Build a Digital Product",
    serviceParam: "Digital Products & Platforms",
    detailSlug: "digital-products-platforms",
    theme: "ink",
  },
  {
    id: "growth",
    num: "05",
    category: "DIGITAL GROWTH",
    title: "Digital Marketing & Growth",
    shortTitle: "Growth",
    description:
      "We help businesses strengthen their digital presence through strategic content, creative campaigns, and digital marketing solutions.",
    capabilities: [
      "Digital Strategy",
      "Social Media Content",
      "Campaign Design",
      "Content Planning",
      "Digital Advertising Assets",
      "Online Brand Visibility",
    ],
    ctaLabel: "Explore Growth Solutions",
    serviceParam: "Digital Marketing & Growth",
    detailSlug: "digital-marketing-seo",
    theme: "ivory",
  },
  {
    id: "infrastructure",
    num: "06",
    category: "TECHNOLOGY INFRASTRUCTURE",
    title: "IT & Technology Solutions",
    shortTitle: "IT & Tech",
    description:
      "We help businesses choose, implement, and manage practical technology solutions that support their daily operations.",
    capabilities: [
      "IT Consulting",
      "Hardware Solutions",
      "Technology Setup",
      "Network Infrastructure",
      "Business Technology",
      "Technical Support",
    ],
    ctaLabel: "Discuss Your Technology Needs",
    serviceParam: "IT & Technology Solutions",
    detailSlug: "business-hardware-it",
    theme: "ink",
  },
  {
    id: "automation",
    num: "07",
    category: "CONNECTED WORKFLOWS",
    title: "Automation & Digital Transformation",
    shortTitle: "Automation",
    description:
      "We help businesses reduce repetitive processes, connect digital systems, and transform manual workflows into smarter operations.",
    capabilities: [
      "Workflow Automation",
      "API Integrations",
      "System Integrations",
      "Automated Notifications",
      "Process Digitization",
      "Business Automation",
    ],
    ctaLabel: "Explore Automation",
    serviceParam: "Automation & Digital Transformation",
    detailSlug: "business-automation",
    theme: "ivory",
  },
];

export type DisciplineItem = {
  id: string;
  label: string;
  phase: "Direction" | "Design" | "Engineering" | "Delivery";
  note: string;
  links: string[];
};

export const CAPABILITY_DISCIPLINES: DisciplineItem[] = [
  {
    id: "strategy",
    label: "Strategy",
    phase: "Direction",
    note: "Aligning digital decisions directly to commercial goals and operational reality.",
    links: ["research", "uiux", "architecture"],
  },
  {
    id: "research",
    label: "Research",
    phase: "Direction",
    note: "Mapping real customer journeys, team bottlenecks, and market positioning before designing.",
    links: ["strategy", "uiux", "visual"],
  },
  {
    id: "uiux",
    label: "UI/UX Design",
    phase: "Design",
    note: "Structured flows, clear hierarchy, and effortless interfaces built for human clarity.",
    links: ["strategy", "research", "visual", "frontend"],
  },
  {
    id: "visual",
    label: "Visual Design",
    phase: "Design",
    note: "Art direction, typography systems, and brand expression that stay unmistakable.",
    links: ["research", "uiux", "frontend"],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    phase: "Engineering",
    note: "Fast, responsive, motion-crafted web interfaces engineered with clean modern architecture.",
    links: ["uiux", "visual", "backend", "testing"],
  },
  {
    id: "backend",
    label: "Backend Development",
    phase: "Engineering",
    note: "Reliable business logic, authentication, permissions, and server workflows built to scale.",
    links: ["frontend", "architecture", "api", "testing"],
  },
  {
    id: "architecture",
    label: "Database Architecture",
    phase: "Engineering",
    note: "Structured, resilient data models designed around clean reporting and speed.",
    links: ["strategy", "backend", "api"],
  },
  {
    id: "api",
    label: "API Integration",
    phase: "Engineering",
    note: "Connecting payments, messaging, accounting, and third-party tools into one unified flow.",
    links: ["backend", "architecture", "deployment"],
  },
  {
    id: "testing",
    label: "Testing",
    phase: "Delivery",
    note: "Cross-device verification, speed audits, edge-case checks, and usability refinement.",
    links: ["frontend", "backend", "deployment"],
  },
  {
    id: "deployment",
    label: "Deployment",
    phase: "Delivery",
    note: "Clean production launch, domain & SSL setup, monitoring, and team handover.",
    links: ["api", "testing", "maintenance"],
  },
  {
    id: "maintenance",
    label: "Maintenance",
    phase: "Delivery",
    note: "Ongoing technical stewardship, updates, security care, and iterative improvements.",
    links: ["deployment", "strategy"],
  },
];

export const EDITORIAL_PROCESS = [
  {
    num: "01",
    title: "Discover",
    summary: "Understand the business, challenges, goals, and requirements.",
    output: "Clarity brief & opportunity map",
  },
  {
    num: "02",
    title: "Plan",
    summary: "Define the project scope, strategy, and roadmap.",
    output: "Architecture, milestones & scope",
  },
  {
    num: "03",
    title: "Design",
    summary: "Create the experience, visual direction, and interface.",
    output: "Art direction & interactive prototype",
  },
  {
    num: "04",
    title: "Develop",
    summary: "Build and implement the solution.",
    output: "Clean production engineering",
  },
  {
    num: "05",
    title: "Test",
    summary: "Review performance, functionality, usability, and quality.",
    output: "Cross-device QA & speed tuning",
  },
  {
    num: "06",
    title: "Launch",
    summary: "Deploy, deliver, and support the solution.",
    output: "Live release & ongoing handover",
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    num: "01",
    title: "Project-Based",
    description:
      "A defined project with agreed scope, deliverables, timeline, and pricing.",
    meta: "Fixed Scope · Clear Milestones",
    href: "/contact?type=project",
  },
  {
    num: "02",
    title: "Ongoing Partnership",
    description:
      "Continuous development, maintenance, support, improvements, and collaboration.",
    meta: "Long-Term Studio Support",
    href: "/contact?type=consultation",
  },
  {
    num: "03",
    title: "Custom Engagement",
    description:
      "Flexible engagement tailored to the client's unique requirements.",
    meta: "Tailored Scope & Advisory",
    href: "/contact?type=project",
  },
] as const;
