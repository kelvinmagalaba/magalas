import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS } from "@/lib/data";
import ReadProgress from "@/components/ReadProgress";
import { Arrow, Lines } from "@/components/ui";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = INSIGHTS.find((i) => i.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHTS.find((i) => i.slug === slug);
  if (!post) notFound();

  const related = INSIGHTS.filter((i) => i.slug !== post.slug);

  return (
    <>
      <ReadProgress />
      <section className="phero">
        <div className="container">
          <p className="eyebrow" data-reveal="">
            {post.category} · {post.date} · {post.readTime} read
          </p>
          <h1 className="phero__title" data-reveal-lines="" style={{ maxWidth: "18ch" }}>
            <Lines lines={[post.title]} />
          </h1>
          <p className="lead phero__intro" data-reveal="">
            {post.excerpt}
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <article className="article">
            {post.body.map((paragraph, idx) => (
              <p key={idx} data-reveal="">
                {paragraph}
              </p>
            ))}

            <div
              className="mt-l"
              style={{
                paddingTop: 32,
                borderTop: "1px solid var(--line)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
              }}
              data-reveal=""
            >
              <Link href="/insights" className="link">
                ← Back to Insights
              </Link>
              <Link href="/start" className="btn btn--primary btn--sm">
                Start a Project <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow mb-m" data-reveal="">
            More Insights
          </p>
          <div className="grid-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/insights/${r.slug}`} className="post" data-reveal="">
                <div className="post__media">
                  <span className="post__cat">{r.category}</span>
                </div>
                <p className="post__meta">
                  {r.date} · {r.readTime}
                </p>
                <h2 className="h3 post__title">{r.title}</h2>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
