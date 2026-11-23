import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHTS } from "@/lib/data";
import PageHeroBanner from "@/components/PageHeroBanner";
import { Arrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles and practical guides on business systems, mobile-first design and digital strategy from MAGALAS.",
};

export default function InsightsPage() {
  const [featured] = INSIGHTS;

  return (
    <>
      <PageHeroBanner
        eyebrow="Insights & Guides"
        title={["Ideas on design,", "systems & growth."]}
        subtitle="Practical notes for business owners and teams building digital products in Tanzania and beyond."
        ctaLabel="Start a Project"
        ctaHref="/start"
        secondaryLabel="Browse Services"
        secondaryHref="/services"
        meta={[
          { label: "Articles", value: `${INSIGHTS.length} Guides` },
          { label: "Focus", value: "Systems · Mobile UX · Brand" },
        ]}
      />

      <section className="section section--light">
        <div className="container">
          {featured && (
            <Link
              href={`/insights/${featured.slug}`}
              className="post post--featured"
              data-reveal=""
              data-cursor="Read"
            >
              <div className="post__media">
                <span className="post__cat">{featured.category}</span>
              </div>
              <div>
                <p className="eyebrow">Featured Article</p>
                <h2 className="h2 post__title mt-s">{featured.title}</h2>
                <p className="lead muted mt-s">{featured.excerpt}</p>
                <p className="post__meta">
                  {featured.date} · {featured.readTime} read
                </p>
                <span className="link mt-m">
                  Read article <Arrow />
                </span>
              </div>
            </Link>
          )}

          <div className="grid-3 mt-l">
            {INSIGHTS.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="post"
                data-reveal=""
                data-cursor="Read"
              >
                <div className="post__media">
                  <span className="post__cat">{post.category}</span>
                </div>
                <p className="post__meta">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <h3 className="h3 post__title">{post.title}</h3>
                <p className="muted mt-s">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
