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
        subtitle="Five short steps so we can understand your business, prepare relevant ideas and respond within 24 hours."
        ctaLabel=""
        secondaryLabel="Direct Contact"
        secondaryHref="/contact"
        meta={[
          { label: "Response", value: "Within 24 Hours" },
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
