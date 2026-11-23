import ScrollStory from "@/components/ScrollStory";
import EcosystemSection from "@/components/EcosystemSection";
import WebsiteExplorerSection from "@/components/WebsiteExplorerSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhySection from "@/components/WhySection";
import FinalCtaSection from "@/components/FinalCtaSection";

/**
 * MAGALAS Homepage — Balanced Tonal Rhythm & Full-Browser Live Website Showcase:
 *  01 — ScrollStory (Warm Ivory -> Forest Ink Manifesto)
 *  02 — What We Create (Warm Ivory)
 *  03 — Live Interactive Website Showcase (Forest Ink — all 5 real MAGALAS builds)
 *  04 — Services (Warm Ivory)
 *  05 — Selected Work / Projects (Forest Ink)
 *  06 — About MAGALAS (Warm Stone Tint)
 *  07 — Our Process (Deep Pine Ink-88)
 *  08 — Final CTA (Forest Ink + Footer)
 */
export default function HomePage() {
  return (
    <>
      <ScrollStory />
      <EcosystemSection />
      <WebsiteExplorerSection />
      <ServicesSection />
      <ProjectsSection />
      <WhySection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
