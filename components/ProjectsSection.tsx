"use client";

import { useRef } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import AutoMotionRail from "./AutoMotionRail";
import { Arrow, ArrowUpRight, Lines } from "./ui";

export default function ProjectsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const featured = PROJECTS.slice(0, 4);

  const nudgeRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section
      id="selected-work"
      className="section section--dark"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow" data-reveal="">
              Selected Work &amp; Products
            </p>
            <h2
              id="projects-title"
              className="h2 shead__title"
              data-reveal-lines=""
            >
              <Lines
                lines={[
                  "Selected projects &",
                  <span key="p">
                    digital <em className="serif-accent">products.</em>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="lead muted shead__aside" data-reveal="">
            Products and systems built by MAGALAS.
          </p>
        </div>

        <div className="hrail-head hrail-head--nav-only">
          <div className="hrail-nav">
            <button
              type="button"
              className="hrail-btn"
              onClick={() => nudgeRail(-1)}
              aria-label="Scroll products left"
            >
              ‹
            </button>
            <button
              type="button"
              className="hrail-btn"
              onClick={() => nudgeRail(1)}
              aria-label="Scroll products right"
            >
              ›
            </button>
          </div>
        </div>

        {/* Auto-Motion Horizontal Rail (Mobile & Tablet) / Crisp 4-Up Strip (Wide Desktop) */}
        <AutoMotionRail
          railRef={railRef}
          className="hrail--projects"
          ariaLabel="Selected MAGALAS projects"
        >
          {featured.map((project) => (
            <article
              key={project.slug}
              className="swork-card swork-card--compact hover-card"
            >
              <Link
                href={`/work/${project.slug}`}
                className="swork-card__media"
                aria-label={`View ${project.title} case study`}
              >
                <img
                  src={project.image ?? "/images/projects/proj-joyvite.jpg"}
                  alt={project.title}
                  loading="lazy"
                />
              </Link>

              <div className="swork-card__body">
                <div className="swork-card__meta">
                  <span className={`tag tag--${project.tag}`}>
                    {project.statusLabel ?? project.tag}
                  </span>
                  <span>{project.type}</span>
                </div>

                <div className="swork-card__head">
                  <h3 className="swork-card__title">
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <Link
                    href={`/work/${project.slug}`}
                    className="link hover-card__link"
                    style={{ color: "var(--lime)", flexShrink: 0 }}
                  >
                    Case Study <ArrowUpRight size={14} />
                  </Link>
                </div>

                <p className="swork-card__summary">{project.summary}</p>
              </div>
            </article>
          ))}
        </AutoMotionRail>

        <div className="mt-m" data-reveal="">
          <Link href="/work" className="btn btn--outline btn--sm">
            All Work <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
