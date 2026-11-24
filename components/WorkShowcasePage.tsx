"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROJECTS, WEBSITE_SHOWCASE, type Project, type ProjectCategory } from "@/lib/data";
import { WEBSITE_PROMPTS } from "@/lib/website-prompts";
import DeviceMockup from "./DeviceMockup";
import SlideOverPanel from "./SlideOverPanel";
import { Arrow, ArrowUpRight } from "./ui";

type WorkFilter = "All" | ProjectCategory;

const FILTERS: WorkFilter[] = [
  "All",
  "Websites",
  "Software & Systems",
  "Digital Products",
  "Creative Design",
];

export default function WorkShowcasePage() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [selectedSlug, setSelectedSlug] = useState(PROJECTS[0].slug);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") as WorkFilter | null;
    if (cat && FILTERS.includes(cat)) {
      setFilter(cat);
      const match = PROJECTS.find((p) => cat === "All" || p.category === cat);
      if (match) setSelectedSlug(match.slug);
    }
  }, []);

  const filtered = PROJECTS.filter(
    (p) => filter === "All" || p.category === filter
  );

  const current =
    filtered.find((p) => p.slug === selectedSlug) ?? filtered[0] ?? PROJECTS[0];

  const featuredWebBuilds = WEBSITE_PROMPTS.slice(0, 3);

  return (
    <div className="cpage cpage--light">
      <div className="container">
        <header className="chead">
          <div>
            <p className="eyebrow">
              Portfolio · {PROJECTS.length} Case Studies &amp; {WEBSITE_SHOWCASE.length} Live Web Builds
            </p>
            <h1 className="chead__title">
              Products, systems &amp; digital craft built by MAGALAS.
            </h1>
          </div>
          <div className="filters filters--rail" role="group" aria-label="Filter projects">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className="chip"
                aria-pressed={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  const next = PROJECTS.filter(
                    (p) => cat === "All" || p.category === cat
                  );
                  if (next[0]) setSelectedSlug(next[0].slug);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="cwork">
          {/* Selector Rail */}
          <div className="crail" role="tablist" aria-label="Portfolio Projects">
            {filtered.map((proj, idx) => {
              const active = proj.slug === current.slug;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`crail__item${active ? " is-active" : ""}`}
                  onClick={() => setSelectedSlug(proj.slug)}
                >
                  <span className="crail__num">0{idx + 1}</span>
                  <span className="crail__txt">
                    <strong>{proj.title}</strong>
                    <small>{proj.statusLabel} · {proj.category}</small>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Project Panel */}
          <div className="cpanel" role="tabpanel">
            <div className="cpanel__top">
              <div className="cpanel__media">
                <img
                  src={current.image ?? "/images/projects/proj-joyvite.jpg"}
                  alt={current.title}
                />
                <span className="cpanel__badge">
                  {current.statusLabel} · {current.year}
                </span>
              </div>

              <div className="cpanel__info">
                <p className="eyebrow">
                  {current.category} · {current.industry}
                </p>
                <h2 className="cpanel__h2">{current.title}</h2>
                <p className="cpanel__lead">{current.summary}</p>

                <div className="cpanel__split">
                  <div className="cpanel__box">
                    <span>PROBLEM</span>
                    <p>{current.challenge}</p>
                  </div>
                  <div className="cpanel__box">
                    <span>SOLUTION</span>
                    <p>{current.solution}</p>
                  </div>
                </div>

                <div className="cpanel__chips" aria-label="Technologies">
                  {current.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="cpanel__cta">
                  <Link
                    href={`/work/${current.slug}`}
                    className="btn btn--primary btn--sm"
                  >
                    View Case Study <Arrow />
                  </Link>
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(
                      current.category === "Websites"
                        ? "Website Design & Development"
                        : current.category === "Digital Products"
                        ? "Digital Products & Platforms"
                        : current.category === "Creative Design"
                        ? "Creative Design & Branding"
                        : "Software & Business Systems"
                    )}`}
                    className="btn btn--outline btn--sm"
                  >
                    Have a Similar Project?
                  </Link>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setDrawerProject(current)}
                  >
                    Quick Preview <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Website Projects & Interactive Tools Showcase integrated within Work */}
        {(filter === "All" || filter === "Websites") && (
          <section
            style={{
              marginTop: 56,
              paddingTop: 40,
              borderTop: "1px solid var(--line)",
            }}
            aria-label="Live Interactive Websites Showcase"
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div>
                <p className="eyebrow">Live Website Builds · {WEBSITE_PROMPTS.length} Concepts</p>
                <h2 className="h3 mt-s">Interactive websites engineered by MAGALAS.</h2>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/websites" className="btn btn--primary btn--sm">
                  Explore All {WEBSITE_PROMPTS.length} Live Websites <Arrow />
                </Link>
                <Link href="/tools" className="btn btn--outline btn--sm">
                  Creative Motion Tools <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 16,
              }}
            >
              {featuredWebBuilds.map((build) => (
                <Link
                  key={build.slug}
                  href={`/websites/${build.slug}`}
                  className="cpanel__box hover-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: 20,
                    borderRadius: 14,
                    border: "1px solid var(--line)",
                    background: "#faf9f6",
                  }}
                >
                  <div>
                    <span>{build.category} · LIVE CONCEPT</span>
                    <strong
                      style={{
                        display: "block",
                        marginTop: 8,
                        fontSize: 17,
                        fontFamily: "var(--font-display)",
                        color: "var(--ink)",
                      }}
                    >
                      {build.title}
                    </strong>
                    <p style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.5 }}>
                      {build.summary}
                    </p>
                  </div>
                  <span className="link" style={{ fontSize: 13 }}>
                    Open Live Build <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <SlideOverPanel
        open={!!drawerProject}
        onClose={() => setDrawerProject(null)}
        title={drawerProject?.title ?? ""}
        kicker={drawerProject ? `${drawerProject.statusLabel} · ${drawerProject.year}` : ""}
      >
        {drawerProject && (
          <div className="work-drawer">
            <DeviceMockup
              image={drawerProject.image ?? "/images/projects/proj-joyvite.jpg"}
              alt={drawerProject.title}
              label={drawerProject.type}
            />
            <div className="work-drawer__meta">
              <div>
                <span>Industry</span>
                <strong>{drawerProject.industry}</strong>
              </div>
              <div>
                <span>Category</span>
                <strong>{drawerProject.category}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{drawerProject.statusLabel}</strong>
              </div>
              <div>
                <span>Year</span>
                <strong>{drawerProject.year}</strong>
              </div>
            </div>
            <div className="work-drawer__block">
              <span>Problem</span>
              <p>{drawerProject.challenge}</p>
            </div>
            <div className="work-drawer__block">
              <span>MAGALAS Solution</span>
              <p>{drawerProject.solution}</p>
            </div>
            <div className="work-drawer__block">
              <span>Technologies</span>
              <div className="work-drawer__chips">
                {drawerProject.technologies.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="work-drawer__actions">
              <Link href={`/work/${drawerProject.slug}`} className="btn btn--primary btn--sm">
                Full Case Study <Arrow />
              </Link>
              <Link href="/contact?type=project" className="btn btn--outline btn--sm">
                Have a Similar Project?
              </Link>
            </div>
          </div>
        )}
      </SlideOverPanel>
    </div>
  );
}
