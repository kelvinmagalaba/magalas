import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES, PROJECTS } from "@/lib/data";
import { Arrow, Lines } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectMock";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return {};
  return { title: `${ind.title} Solutions`, description: ind.solution };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  const matching = PROJECTS.filter((p) => p.industry === ind.title);
  const related = matching.length > 0 ? matching : PROJECTS.slice(0, 2);

  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow" data-reveal="">
            Industry Focus
          </p>
          <h1 className="phero__title" data-reveal-lines="">
            <Lines lines={[ind.title]} />
          </h1>
          <p className="lead phero__intro" data-reveal="">
            {ind.solution}
          </p>
          <div className="mt-m" data-reveal="">
            <Link href="/start" className="btn btn--primary">
              Start a Project <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <div className="cs-hero-media" data-reveal="">
              <img
                src={ind.image}
                alt={ind.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
          <div>
            <p className="eyebrow" data-reveal="">
              Key Challenges We Address
            </p>
            <h2 className="h3 mt-s mb-m" data-reveal="">
              Replacing friction with reliable digital workflows.
            </h2>
            <ul className="checklist">
              {ind.challenges.map((c) => (
                <li key={c} data-reveal="">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="flex-between mb-m">
            <div>
              <p className="eyebrow" data-reveal="">
                Related Work
              </p>
              <h2 className="h2 shead__title" data-reveal="">
                Solutions in action
              </h2>
            </div>
            <Link href="/work" className="btn btn--outline" data-reveal="">
              View All Work <Arrow />
            </Link>
          </div>

          <div className="grid-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
