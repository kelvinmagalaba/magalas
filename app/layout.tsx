import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveals from "@/components/ScrollReveals";
import Cursor from "@/components/Cursor";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { CONTACT } from "@/lib/data";

const SITE_URL = "https://magalas.co.tz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MAGALAS — Technology Designed Around Your Business",
    template: "%s — MAGALAS",
  },
  description:
    "MAGALAS is a digital technology and creative agency in Dar es Salaam. Explore our websites, software systems, creative tools, design inspiration and digital projects.",
  openGraph: {
    type: "website",
    siteName: "MAGALAS",
    title: "MAGALAS — Digital Agency & Creative Platform",
    description:
      "Technology Designed Around Your Business. Websites, software systems, UI/UX, creative tools and design inspiration.",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#172923",
  width: "device-width",
  initialScale: 1,
};

const motionScript = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion');setTimeout(function(){if(!window.__magalasReady){document.documentElement.classList.remove('motion')}},3500)}}catch(e){}})();`;

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MAGALAS",
  url: SITE_URL,
  email: CONTACT.email,
  telephone: CONTACT.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dar es Salaam",
    addressCountry: "TZ",
  },
  description:
    "Digital technology agency & creative platform — websites, business systems, UI/UX, creative tools and design inspiration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Script id="magalas-motion-gate" strategy="beforeInteractive">
          {motionScript}
        </Script>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <LanguageProvider>
          <SmoothScroll />
          <Header />
          <PageTransition />
          <main id="main">{children}</main>
          <Footer />
          <MobileBottomBar />
          <WhatsAppFloat />
          <Cursor />
          <ScrollReveals />
        </LanguageProvider>
      </body>
    </html>
  );
}
