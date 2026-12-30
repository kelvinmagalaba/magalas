import type { Metadata } from "next";
import PageHeroBanner from "@/components/PageHeroBanner";
import StartBriefForm from "@/components/StartBriefForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Share your project brief with MAGALAS in 5 quick steps.",
};

export default function StartProjectPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Project Brief"
        title={["Start a project", "with MAGALAS."]}
        subtitle="Prepare a project summary in five steps, then review and send it on WhatsApp."
        ctaLabel=""
        secondaryLabel="Direct Contact"
        secondaryHref="/contact"
        meta={[
          { label: "Send via", value: "WhatsApp" },
          { label: "Format", value: "5 Quick Steps" },
        ]}
      />

      <section className="section section--light">
        <div className="container">
          <StartBriefForm />
        </div>
      </section>
    </>
  );
}
