import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { ProjectMock } from "@/components/ProjectMock";
import { Arrow, Lines } from "@/components/ui";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <section className="phero">
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <p className="eyebrow">{project.category}</p>
            <span className={`tag tag--${project.tag}`}>{project.statusLabel}</span>
          </div>
          <h1 className="phero__title">
            <Lines lines={[project.title]} />
          </h1>
          <p className="lead phero__intro">{project.summary}</p>
        </div>
      </section>

      <section className="section section--light" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="cs-hero-media">
            <ProjectMock project={project} />
          </div>

          <dl className="cs-overview mt-l" data-reveal="">
            <div>
              <dt>Status</dt>
              <dd>{project.statusLabel}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{project.industry}</dd>
            </div>
            <div>
              <dt>Key Features</dt>
              <dd>{project.services.join(" · ")}</dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>{project.technologies.join(" · ")}</dd>
            </div>
          </dl>

          <div className="cs-block split">
            <div>
              <p className="eyebrow" data-reveal="">
                Problem &amp; Context
              </p>
              <h2 className="h3 mt-s" data-reveal="">
                What needed to change
              </h2>
            </div>
            <p className="lead" data-reveal="">
              {project.challenge}
            </p>
          </div>

          <div className="cs-block split">
            <div>
              <p className="eyebrow" data-reveal="">
                Solution &amp; Design Approach
              </p>
              <h2 className="h3 mt-s" data-reveal="">
                How MAGALAS structured the build
              </h2>
            </div>
            <div>
              <p className="lead" data-reveal="">
                {project.solution}
              </p>
              <p className="muted mt-s" style={{ fontSize: 14 }}>
                Project Status: <strong>{project.statusLabel}</strong>. Detailed client
                outcomes and production rollout metrics are added only once verified in
                live operation.
              </p>
              <div className="mt-m" style={{ display: "flex", flexWrap: "wrap", gap: 10 }} data-reveal="">
                <Link
                  href={`/contact?type=project&service=${encodeURIComponent(
                    project.category === "Websites"
                      ? "Website Design & Development"
                      : project.category === "Digital Products"
                      ? "Digital Products & Platforms"
                      : project.category === "Creative Design"
                      ? "Creative Design & Branding"
                      : "Software & Business Systems"
                  )}`}
                  className="btn btn--primary"
                >
                  Have a Similar Project? <Arrow />
                </Link>
                {project.exploreUrl && (
                  <Link href={project.exploreUrl} className="btn btn--outline">
                    Open Live Showcase
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="mt-l">
            <p className="eyebrow mb-m" data-reveal="">
              System &amp; Interface Preview
            </p>
            <div className="cs-gallery" data-reveal="">
              <div className="wcard__media">
                <ProjectMock project={project} />
              </div>
              <div className="wcard__media">
                <ProjectMock
                  project={{
                    ...project,
                    mock: project.mock === "app" ? "dashboard" : "app",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="next-project" data-cursor="Next">
        <div className="container">
          <p className="eyebrow">Next Project</p>
          <p className="next-project__title">{next.title} →</p>
        </div>
      </Link>
    </>
  );
}
