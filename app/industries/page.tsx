import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import PageHeroBanner from "@/components/PageHeroBanner";
import IndustrySolutionsTabs from "@/components/IndustrySolutionsTabs";
import FinalCtaSection from "@/components/FinalCtaSection";
import { ArrowUpRight } from "@/components/ui";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Digital solutions tailored for retail and distribution, startups, SMEs, education, professional organisations, growing companies and international clients.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Industries"
        title={["Solutions built", "for your sector."]}
        subtitle="Practical websites, management systems and automation shaped around real operations."
        ctaLabel="Start a project"
        ctaHref="/start"
        secondaryLabel="Sector Matcher"
        secondaryHref="#sector-solutions"
      />

      <IndustrySolutionsTabs />

      <section className="section section--light" aria-label="Sector Directory">
        <div className="container">
          <div className="grid-2">
            {INDUSTRIES.map((ind, i) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="icard hover-card"
              >
                <div className="icard__media">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    loading={i < 2 ? "eager" : "lazy"}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="icard__body">
                  <div>
                    <h2 className="h3">{ind.title}</h2>
                    <p className="icard__text">{ind.solution}</p>
                  </div>
                  <span aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
