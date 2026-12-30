// ─────────────────────────────────────────────────────────────
// MAGALAS — Centralized Brand & Business Configuration
// Replace placeholder values via environment variables or below
// before going live in production.
// ─────────────────────────────────────────────────────────────

export type SocialLink = {
  label: string;
  href: string;
  platform: "instagram" | "linkedin" | "facebook" | "tiktok";
};

export type InquiryStatus =
  | "New"
  | "Reviewing"
  | "Contacted"
  | "Discovery"
  | "Proposal"
  | "Approved"
  | "In Progress"
  | "Completed"
  | "Rejected"
  | "Archived";

const configuredSocials: SocialLink[] = [
  process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM
    ? {
        label: "Instagram",
        href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
        platform: "instagram",
      }
    : null,
  process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN
    ? {
        label: "LinkedIn",
        href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN,
        platform: "linkedin",
      }
    : null,
  process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK
    ? {
        label: "Facebook",
        href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK,
        platform: "facebook",
      }
    : null,
  process.env.NEXT_PUBLIC_SOCIAL_TIKTOK
    ? {
        label: "TikTok",
        href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK,
        platform: "tiktok",
      }
    : null,
].filter((s): s is SocialLink => s !== null);

export const SITE_CONFIG = {
  brandName: "MAGALAS",
  profileUrl: process.env.NEXT_PUBLIC_PROFILE_URL?.trim() || "",
  tagline: "Technology Designed Around Your Business.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://magalas.co.tz",
  location: "Tanzania · Working across East Africa & internationally",
  // Configurable contact channels — update via env vars before production launch
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@magalas.co.tz",
  isEmailPlaceholder: !process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "255650469749",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+255 650 469 749",
  isPhonePlaceholder: false,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  defaultWhatsAppMessage:
    "Hello MAGALAS, I found your website and would like to discuss a project.",
  socials: configuredSocials,
  features: {
    // Future-ready V2 architecture hook for Live Chat / AI Assistant
    liveChatEnabled: false,
    fileUploadsEnabled: false,
  },
} as const;

export const INQUIRY_SERVICE_OPTIONS = [
  "Website Development & Digital Experiences",
  "Software & Business Management Systems",
  "Creative Design & Branding",
  "Digital Marketing & Growth",
  "Business Hardware & IT Solutions",
  "Business Automation & Digital Transformation",
  "Other",
] as const;

export const BUDGET_RANGE_OPTIONS = [
  "Not sure yet",
  "Below TZS 300,000",
  "TZS 300,000 – 700,000",
  "TZS 700,000 – 1,500,000",
  "TZS 1,500,000 – 3,000,000",
  "Above TZS 3,000,000",
  "International budget",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2–3 months",
  "Flexible",
] as const;

export const DISCOVERY_SOURCE_OPTIONS = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "WhatsApp",
  "Google",
  "Referral",
  "Other",
] as const;

export const CONSULTATION_METHODS = [
  "Google Meet",
  "Phone Call",
  "WhatsApp Call",
] as const;

export const buildWhatsAppUrl = (
  text: string = SITE_CONFIG.defaultWhatsAppMessage
) =>
  `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
