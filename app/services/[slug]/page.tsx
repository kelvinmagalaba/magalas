import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICE_PAGES, PROJECTS } from "@/lib/data";
import { Arrow, Lines } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectMock";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.intro,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = PROJECTS.slice(0, 3);

  return (
    <>
      <section className="phero">
        <div className="container">
          <p className="eyebrow">
            Service
          </p>
          <h1 className="phero__title">
            <Lines lines={[service.title]} />
          </h1>
          <p className="lead phero__intro">
            {service.intro}
          </p>
          <div className="mt-m">
            <Link
              href={`/contact?type=project&service=${encodeURIComponent(service.slug === "digital-products-platforms" ? "Software & Business Management Systems" : service.title)}`}
              className="btn btn--primary"
            >
              Discuss Your Project <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <p className="eyebrow" data-reveal="">
              The Challenge We Solve
            </p>
            <h2 className="h3 mt-s" data-reveal="">
              Built around real business outcomes.
            </h2>
          </div>
          <div>
            <p className="lead" data-reveal="">
              {service.problem}
            </p>
            <p className="muted mt-s" data-reveal="">
              {service.solution}
            </p>
            <p className="muted mt-s" style={{ fontSize: 14 }} data-reveal="">
              <strong>Suitable for:</strong> {service.suitableFor}
            </p>

            <p className="eyebrow mt-l mb-m" data-reveal="">
              What&apos;s Included
            </p>
            <ul className="checklist">
              {service.includes.map((item) => (
                <li key={item} data-reveal="">
                  {item}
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
                Selected Work
              </p>
              <h2 className="h2 shead__title" data-reveal="">
                Recent projects
              </h2>
            </div>
            <Link href="/work" className="btn btn--outline" data-reveal="">
              All Work <Arrow />
            </Link>
          </div>

          <div className="grid-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <p className="eyebrow" data-reveal="">
              Common Questions
            </p>
            <h2 className="h3 mt-s" data-reveal="">
              Common questions
            </h2>
          </div>
          <div className="faq" data-reveal="">
            <details open>
              <summary>How long does a typical project take?</summary>
              <p>
                Most websites launch within 3–6 weeks, while custom business management systems and mobile apps take 6–12 weeks depending on scope and integrations.
              </p>
            </details>
            <details>
              <summary>Will our team be able to manage it after launch?</summary>
              <p>
                Yes. Every project includes documentation, hands-on training for your staff and optional ongoing support as your business grows.
              </p>
            </details>
            <details>
              <summary>How do payments and milestones work?</summary>
              <p>
                We break projects into clear milestones tied to deliverables — discovery, design, development and launch — so you always see progress at every step.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
