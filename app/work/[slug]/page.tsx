import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, type Project } from "@/lib/data";
import { ProjectMock } from "@/components/ProjectMock";
import { Arrow, ArrowUpRight } from "@/components/ui";
import "@/components/work/work-redesign.css";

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

function classificationLabel(project: Project): string {
  if (project.tag === "PRODUCT") return "Internal Product";
  if (project.tag === "SYSTEM") return "Software System";
  if (project.tag === "PLATFORM") return "Studio Platform";
  return "Studio Concept";
}

function serviceQueryForProject(project: Project): string {
  if (project.category === "Websites") return "Website Design & Development";
  if (project.category === "Digital Products") return "Digital Products & Platforms";
  if (project.category === "Creative Design") return "Creative Design & Branding";
  return "Software & Business Systems";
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
  const heroImage =
    project.slug === "website-template-platform"
      ? "/images/websites/web-hotel.jpg"
      : project.image ?? "/images/projects/proj-joyvite.jpg";

  return (
    <div className="wk-page">
      {/* 1–3. Project Hero, Introduction & Dominant Visual */}
      <section className="cs-hero">
        <div className="wk-wrap">
          <Link href="/work" className="cs-crumb">
            <span>← Back to Selected Work</span>
          </Link>

          <div className="cs-hero__top">
            <span className="wk-kicker">
              <i aria-hidden="true" />
              {project.category} · {classificationLabel(project)}
            </span>
            <span className="cs-status-pill">{project.statusLabel}</span>
          </div>

          <h1 className="cs-hero__title">{project.title}</h1>
          <p className="cs-hero__intro">{project.summary}</p>

          <div className="cs-visual-stage">
            <img src={heroImage} alt={project.title} />
          </div>

          {/* 4. Project Overview */}
          <dl className="cs-meta-strip">
            <div>
              <dt>Status</dt>
              <dd>{project.statusLabel}</dd>
            </div>
            <div>
              <dt>Classification</dt>
              <dd>{classificationLabel(project)}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{project.industry}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 5. Challenge */}
      <section className="cs-section">
        <div className="wk-wrap">
          <div className="cs-split">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                01 / THE CHALLENGE
              </span>
              <h2 className="cs-h2">What needed to change</h2>
            </div>
            <p className="cs-body">{project.challenge}</p>
          </div>
        </div>
      </section>

      {/* 6 & 7. Solution & Design Approach */}
      <section className="cs-section">
        <div className="wk-wrap">
          <div className="cs-split">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                02 / SOLUTION &amp; DESIGN APPROACH
              </span>
              <h2 className="cs-h2">How MAGALAS structured the build</h2>
            </div>
            <div>
              <p className="cs-body">{project.solution}</p>
              <p className="cs-body" style={{ marginTop: 18 }}>
                The interface and information architecture were designed for
                clarity under daily use — prioritizing clear visual hierarchy,
                mobile readiness, and minimal friction from onboarding through
                everyday workflows.
              </p>
              {project.exploreUrl && (
                <div style={{ marginTop: 26 }}>
                  <Link href={project.exploreUrl} className="wk-btn-ink">
                    <span>Open Live Showcase</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Key Features */}
      <section className="cs-section">
        <div className="wk-wrap">
          <div className="cs-split">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                03 / CORE FEATURES
              </span>
              <h2 className="cs-h2">Capabilities built into {project.title}</h2>
            </div>
            <ul className="cs-features-list">
              {project.services.map((feat, fIdx) => (
                <li key={feat}>
                  <span>{feat}</span>
                  <span>0{fIdx + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Visual Gallery */}
      <section className="cs-section">
        <div className="wk-wrap">
          <span className="wk-kicker">
            <i aria-hidden="true" />
            04 / INTERFACE &amp; SYSTEM VIEWS
          </span>
          <h2 className="cs-h2">Visual Preview</h2>

          <div className="cs-gallery-grid">
            <div className="cs-gallery-card">
              <ProjectMock project={project} />
            </div>
            <div className="cs-gallery-card">
              <ProjectMock
                project={{
                  ...project,
                  mock: project.mock === "app" ? "dashboard" : "app",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10 & 11. Technologies & Honest Project Status */}
      <section className="cs-section">
        <div className="wk-wrap">
          <div className="cs-split">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                05 / TECHNOLOGIES &amp; STATUS
              </span>
              <h2 className="cs-h2">Technical Foundation</h2>
            </div>
            <div>
              <div className="cs-tech-line">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="cs-honest-note">
                <strong>Project Status: {project.statusLabel}</strong> (
                {classificationLabel(project)}). MAGALAS publishes live
                performance outcomes only when measured and approved in active
                production.
              </div>
              <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 14 }}>
                <Link
                  href={`/contact?type=project&service=${encodeURIComponent(
                    serviceQueryForProject(project)
                  )}`}
                  className="wk-btn-ink"
                >
                  <span>Have a Similar Project?</span>
                  <Arrow size={15} />
                </Link>
                <Link href="/work" className="wk-link-line" style={{ alignSelf: "center" }}>
                  <span>Explore All Work</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Next Project + Closing Dark Band */}
      <Link href={`/work/${next.slug}`} className="cs-next wk-dark section--dark">
        <div className="wk-wrap">
          <span className="wk-kicker">
            <i aria-hidden="true" />
            NEXT CASE STUDY · {next.category}
          </span>
          <div className="cs-next__title">
            <span>{next.title}</span>
            <em>→</em>
          </div>
        </div>
      </Link>
    </div>
  );
}
