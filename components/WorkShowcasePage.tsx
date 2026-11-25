"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROJECTS,
  WEBSITE_SHOWCASE,
  type Project,
  type ProjectCategory,
} from "@/lib/data";
import { WEBSITE_PROMPTS } from "@/lib/website-prompts";
import { Arrow, ArrowUpRight } from "./ui";
import "./work/work-redesign.css";

gsap.registerPlugin(ScrollTrigger);

type WorkFilter = "All" | ProjectCategory;

const FILTER_TABS: { value: WorkFilter; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Websites", label: "Websites" },
  { value: "Software & Systems", label: "Software" },
  { value: "Digital Products", label: "Products" },
  { value: "Creative Design", label: "Creative" },
];

const FEATURED_SLUGS = [
  "joyvite",
  "website-template-platform",
  "business-management-system",
] as const;

function ownershipLabel(project: Project): string {
  if (project.tag === "PRODUCT") return "Internal Product";
  if (project.tag === "SYSTEM") return "Software System";
  if (project.tag === "PLATFORM") return "Studio Platform";
  return "Studio Concept";
}

function layoutVariant(index: number, total: number): string {
  if (total === 1) return "wk-item--wide";
  if (index === 0) return "wk-item--wide";
  if (index === 1) return "wk-item--major";
  if (index === 2) return "wk-item--minor";
  if (index === 3) return "wk-item--split";
  if (index === 4) return "wk-item--minor";
  return "wk-item--major";
}

export default function WorkShowcasePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [featuredSlug, setFeaturedSlug] = useState<string>(FEATURED_SLUGS[0]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") as WorkFilter | null;
    if (cat && FILTER_TABS.some((t) => t.value === cat)) {
      setFilter(cat);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".wk-hero__line-inner", {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".wk-hero__fade", {
        y: 20,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        delay: 0.22,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".wk-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.76,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const featuredProjects = FEATURED_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is Project => Boolean(p));

  const activeFeatured =
    featuredProjects.find((p) => p.slug === featuredSlug) ??
    featuredProjects[0] ??
    PROJECTS[0];
  const activeFeaturedIdx = featuredProjects.findIndex(
    (p) => p.slug === activeFeatured.slug
  );

  const filteredProjects = PROJECTS.filter(
    (p) => filter === "All" || p.category === filter
  );

  const spotlightWebBuilds = WEBSITE_PROMPTS.slice(0, 4);

  const scrollToCollection = () => {
    const el = document.getElementById("work-collection");
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -74, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={pageRef} className="wk-page">
      {/* ═══════════════════════════════════════════════════════════
          SECTION 01 — WORK HERO
          ═══════════════════════════════════════════════════════════ */}
      <section className="wk-hero" aria-label="MAGALAS Selected Work">
        <div className="wk-wrap">
          <div className="wk-hero__topbar wk-hero__fade">
            <span className="wk-kicker">
              <i aria-hidden="true" />
              SELECTED WORK / PROJECTS &amp; EXPERIMENTS
            </span>
            <span className="wk-hero__count">
              0{PROJECTS.length} CASE STUDIES · {WEBSITE_SHOWCASE.length} LIVE WEB BUILDS
            </span>
          </div>

          <h1 className="wk-hero__title">
            <span className="wk-hero__line">
              <span className="wk-hero__line-inner">Ideas made real.</span>
            </span>
            <span className="wk-hero__line">
              <span className="wk-hero__line-inner">
                Digital experiences{" "}
                <em className="wk-hero__serif">built to matter.</em>
              </span>
            </span>
          </h1>

          <div className="wk-hero__foot wk-hero__fade">
            <p className="wk-hero__lead">
              A selection of digital experiences, products, systems, and
              creative work shaped through design, technology, and thoughtful
              execution.
            </p>

            <div className="wk-hero__disciplines" aria-label="Portfolio categories">
              <span>Digital Products</span>
              <span>/</span>
              <span>Software &amp; Systems</span>
              <span>/</span>
              <span>Websites</span>
              <span>/</span>
              <span>Creative Design</span>
            </div>

            <button
              type="button"
              className="wk-hero__scroll"
              onClick={scrollToCollection}
            >
              <span className="wk-hero__scroll-bar" aria-hidden="true" />
              <span>Browse Archive</span>
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 02 — FEATURED PROJECT EDITORIAL SHOWCASE (Forest Ink)
          ═══════════════════════════════════════════════════════════ */}
      <section
        className="wk-featured wk-dark section--dark"
        aria-label="Featured project showcase"
      >
        <div className="wk-wrap">
          <div className="wk-featured__bar">
            <span className="wk-kicker">
              <i aria-hidden="true" />
              FEATURED SHOWCASE
            </span>

            <div
              className="wk-featured__tabs"
              role="tablist"
              aria-label="Select featured project"
            >
              {featuredProjects.map((proj, idx) => {
                const active = proj.slug === activeFeatured.slug;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`wk-feat-tab${active ? " is-active" : ""}`}
                    onClick={() => setFeaturedSlug(proj.slug)}
                  >
                    <span>0{idx + 1}</span>
                    {proj.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeFeatured.slug}
            className="wk-featured__stage wk-panel-in"
          >
            <Link
              href={`/work/${activeFeatured.slug}`}
              className="wk-featured__media"
              aria-label={`View ${activeFeatured.title} case study`}
            >
              <img
                src={
                  activeFeatured.slug === "website-template-platform"
                    ? "/images/websites/web-hotel.jpg"
                    : activeFeatured.image ?? "/images/projects/proj-joyvite.jpg"
                }
                alt={activeFeatured.title}
              />
              <span className="wk-featured__status">
                <i aria-hidden="true" />
                {ownershipLabel(activeFeatured)} · {activeFeatured.statusLabel}
              </span>
            </Link>

            <div>
              <span className="wk-featured__num">
                0{activeFeaturedIdx + 1}
              </span>
              <span className="wk-featured__cat">
                {activeFeatured.category} · {activeFeatured.year}
              </span>
              <h2 className="wk-featured__title">{activeFeatured.title}</h2>
              <p className="wk-featured__summary">{activeFeatured.summary}</p>

              <div className="wk-featured__meta">
                <div>
                  <span>Status</span>
                  <strong>{activeFeatured.statusLabel}</strong>
                </div>
                <div>
                  <span>Domain</span>
                  <strong>{activeFeatured.industry}</strong>
                </div>
                <div>
                  <span>Scope</span>
                  <strong>{activeFeatured.services.slice(0, 2).join(" · ")}</strong>
                </div>
                <div>
                  <span>Stack</span>
                  <strong>{activeFeatured.technologies.slice(0, 2).join(" · ")}</strong>
                </div>
              </div>

              <div className="wk-featured__actions">
                <Link
                  href={`/work/${activeFeatured.slug}`}
                  className="wk-btn-lime"
                >
                  <span>View Project</span>
                  <Arrow size={15} />
                </Link>
                {activeFeatured.exploreUrl && (
                  <Link
                    href={activeFeatured.exploreUrl}
                    className="wk-link-line"
                  >
                    <span>Explore Live Builds</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 03 — PROJECT COLLECTION & WORKING FILTERS
          ═══════════════════════════════════════════════════════════ */}
      <section
        id="work-collection"
        className="wk-collection"
        aria-label="Project collection"
      >
        <div className="wk-wrap">
          <div className="wk-collection__head wk-reveal">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                PORTFOLIO INDEX
              </span>
              <h2 className="wk-collection__title">Selected Projects</h2>
            </div>

            <div
              className="wk-filters"
              role="group"
              aria-label="Filter projects by category"
            >
              {FILTER_TABS.map((tab) => {
                const count =
                  tab.value === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === tab.value).length;
                const active = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={active}
                    className={`wk-filter${active ? " is-active" : ""}`}
                    onClick={() => setFilter(tab.value)}
                  >
                    <span>{tab.label}</span>
                    <sup>0{count}</sup>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={filter}
            className="wk-editorial-grid wk-panel-in"
          >
            {filteredProjects.map((project, idx) => {
              const variant = layoutVariant(idx, filteredProjects.length);
              const isSplit = variant === "wk-item--split";
              const imgSrc =
                project.slug === "website-template-platform"
                  ? "/images/websites/web-hotel.jpg"
                  : project.image ?? "/images/projects/proj-joyvite.jpg";

              const mediaEl = (
                <Link
                  href={`/work/${project.slug}`}
                  className="wk-item__media"
                  aria-label={`Open ${project.title}`}
                >
                  <img src={imgSrc} alt={project.title} />
                  <span className="wk-item__badge">
                    <i aria-hidden="true" />
                    {project.statusLabel}
                  </span>
                  <span className="wk-item__hover-pill" aria-hidden="true">
                    <span>Case Study</span>
                    <ArrowUpRight size={13} />
                  </span>
                </Link>
              );

              const bodyEl = (
                <div className="wk-item__body">
                  <div>
                    <div className="wk-item__meta">
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{ownershipLabel(project)}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="wk-item__title">
                      <Link href={`/work/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="wk-item__desc">{project.summary}</p>

                  <div>
                    <Link
                      href={`/work/${project.slug}`}
                      className="wk-item__link"
                    >
                      <span>View Project</span>
                      <Arrow size={14} />
                    </Link>
                  </div>
                </div>
              );

              return (
                <article
                  key={project.slug}
                  className={`wk-item ${variant}`}
                >
                  {isSplit ? (
                    <>
                      {bodyEl}
                      {mediaEl}
                    </>
                  ) : (
                    <>
                      {mediaEl}
                      {bodyEl}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LIVE WEBSITE CONCEPTS BAND (Visible on All or Websites)
          ═══════════════════════════════════════════════════════════ */}
      {(filter === "All" || filter === "Websites") && (
        <section
          className="wk-web-band wk-dark section--dark"
          aria-label="Live interactive websites showcase"
        >
          <div className="wk-wrap">
            <div className="wk-web-band__head wk-reveal">
              <div>
                <span className="wk-kicker">
                  <i aria-hidden="true" />
                  LIVE WEB CONCEPTS · {WEBSITE_PROMPTS.length} INTERACTIVE BUILDS
                </span>
                <h2 className="wk-web-band__title">
                  Interactive web experiments <em>crafted in-house.</em>
                </h2>
              </div>
              <Link href="/websites" className="wk-btn-lime">
                <span>Explore All {WEBSITE_PROMPTS.length} Live Websites</span>
                <Arrow size={15} />
              </Link>
            </div>

            <div className="wk-web-rows wk-reveal">
              {spotlightWebBuilds.map((build, idx) => (
                <Link
                  key={build.slug}
                  href={`/websites/${build.slug}`}
                  className="wk-web-row"
                >
                  <span className="wk-web-row__num">0{idx + 1}</span>
                  <div>
                    <strong className="wk-web-row__name">{build.title}</strong>
                    <span className="wk-web-row__cat">
                      {build.category} · Live Concept
                    </span>
                  </div>
                  <p className="wk-web-row__desc">{build.summary}</p>
                  <span className="wk-web-row__go">
                    <span>Open Build</span>
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 04 — PROJECT APPROACH
          ═══════════════════════════════════════════════════════════ */}
      <section className="wk-approach" aria-label="How MAGALAS approaches projects">
        <div className="wk-wrap">
          <div className="wk-approach__grid wk-reveal">
            <div>
              <span className="wk-kicker">
                <i aria-hidden="true" />
                PROJECT APPROACH
              </span>
              <h2 className="wk-approach__title">
                Every project starts with a <em>problem worth solving.</em>
              </h2>
            </div>

            <p className="wk-approach__copy">
              Before choosing frameworks or sketching screens, we study how the
              business actually operates. Every product, system, and website we
              ship blends clear strategy, disciplined design, and dependable
              engineering.
            </p>
          </div>

          <div className="wk-approach__pillars wk-reveal">
            <div>
              <span>01</span>
              <strong>Business Clarity</strong>
              <p>Rooted in operational goals and real user needs, never decoration.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Editorial Design</strong>
              <p>Intentional typography, strong visual hierarchy, and brand coherence.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Clean Engineering</strong>
              <p>Fast, maintainable software and web builds made to evolve cleanly.</p>
            </div>
            <div>
              <span>04</span>
              <strong>Honest Execution</strong>
              <p>Clear statuses, transparent milestones, and practical handover.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 05 — WORK CLOSING CTA (Forest Ink)
          ═══════════════════════════════════════════════════════════ */}
      <section className="wk-cta wk-dark section--dark" aria-label="Start a project">
        <div className="wk-cta__horizon" aria-hidden="true" />
        <div className="wk-wrap">
          <div className="wk-reveal">
            <span className="wk-kicker">
              <i aria-hidden="true" />
              NEXT PROJECT
            </span>
            <h2 className="wk-cta__title">
              Have something <em>worth building?</em>
            </h2>
            <p className="wk-cta__copy">
              Let&apos;s turn your next idea into something real.
            </p>
            <div className="wk-cta__actions">
              <Link href="/contact?type=project" className="wk-btn-lime">
                <span>Start a Project</span>
                <Arrow size={15} />
              </Link>
              <Link href="/contact" className="wk-btn-outline-light">
                <span>Contact MAGALAS</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
