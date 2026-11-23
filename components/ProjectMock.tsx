import Link from "next/link";
import type { Project } from "@/lib/data";

/**
 * Renders either a real project screenshot (`project.image`) or an
 * editorial UI mockup (website, dashboard, mobile app, or brand system).
 */
export function ProjectMock({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }

  const style = {
    "--m-bg": project.palette.bg,
    "--m-fg": project.palette.fg,
    "--m-accent": project.palette.accent,
  } as React.CSSProperties;

  return (
    <div className="mock" style={style} aria-hidden="true">
      {project.mock === "site" && (
        <div className="mock__win">
          <div className="mock__bar">
            <i />
            <i />
            <i />
          </div>
          <div className="mock__body">
            <div className="mock__nav">
              <div className="mock__logo" />
              <div className="mock__links">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="mock__hero">
              <div className="mock__lines">
                <b />
                <b />
                <span />
              </div>
              <div className="mock__img" />
            </div>
            <div className="mock__cards">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      )}

      {project.mock === "dashboard" && (
        <div className="mock__win">
          <div className="mock__bar">
            <i />
            <i />
            <i />
          </div>
          <div className="mock__dash">
            <div className="mock__side">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="mock__main">
              <div className="mock__stats">
                <i />
                <i />
                <i />
              </div>
              <div className="mock__chart">
                <i style={{ height: "45%" }} />
                <i style={{ height: "72%" }} />
                <i style={{ height: "58%" }} />
                <i style={{ height: "88%" }} />
                <i style={{ height: "65%" }} />
                <i style={{ height: "96%" }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mock === "app" && (
        <div className="mock__phones">
          <div className="mock__phone">
            <div className="mock__screen">
              <b />
              <span />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="mock__phone">
            <div className="mock__screen">
              <b />
              <i />
              <span />
              <i />
            </div>
          </div>
        </div>
      )}

      {project.mock === "brand" && (
        <div className="mock__brand">
          <div className="mock__mark">
            <span />
          </div>
          <div className="mock__swatches">
            <i />
            <i />
            <div className="mock__type">Aa Bb</div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="wcard" data-cursor="View">
      <div className="wcard__media">
        <ProjectMock project={project} />
      </div>
      <div className="wcard__meta">
        <div>
          <h3 className="wcard__title">{project.title}</h3>
          <p className="wcard__sub">
            {project.type} · {project.industry} · {project.year}
          </p>
        </div>
        <span className={`tag tag--${project.tag}`}>{project.tag}</span>
      </div>
    </Link>
  );
}
