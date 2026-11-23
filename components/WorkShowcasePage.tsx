"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, type Project } from "@/lib/data";
import DeviceMockup from "./DeviceMockup";
import SlideOverPanel from "./SlideOverPanel";
import { Arrow, ArrowUpRight } from "./ui";

type WorkFilter = "All" | "Products" | "Systems" | "Websites";

export default function WorkShowcasePage() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [selectedSlug, setSelectedSlug] = useState(PROJECTS[0].slug);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  const filtered = PROJECTS.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Products") return p.tag === "PRODUCT";
    return p.category === filter;
  });

  const current =
    filtered.find((p) => p.slug === selectedSlug) ?? filtered[0] ?? PROJECTS[0];

  return (
    <div className="cpage cpage--light">
      <div className="container">
        <header className="chead">
          <div>
            <p className="eyebrow">Selected Work · {PROJECTS.length} Builds</p>
            <h1 className="chead__title">Products &amp; systems in active use.</h1>
          </div>
          <div className="filters filters--rail" role="group" aria-label="Filter projects">
            {(["All", "Products", "Systems", "Websites"] as WorkFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                className="chip"
                aria-pressed={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  const next = PROJECTS.filter((p) =>
                    cat === "All"
                      ? true
                      : cat === "Products"
                      ? p.tag === "PRODUCT"
                      : p.category === cat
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
          {/* Compact Selector Tabs (Horizontal rail on phone, numbered list on desktop) */}
          <div className="crail" role="tablist" aria-label="Case Studies">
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
                    <small>{proj.statusLabel ?? proj.tag}</small>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Project Case Card */}
          <div className="cpanel" role="tabpanel">
            <div className="cpanel__top">
              <div className="cpanel__media">
                <img
                  src={current.image ?? "/images/projects/proj-joyvite.jpg"}
                  alt={current.title}
                />
                <span className="cpanel__badge">
                  {current.statusLabel ?? current.tag} · {current.year}
                </span>
              </div>

              <div className="cpanel__info">
                <p className="eyebrow">
                  {current.type} · {current.industry}
                </p>
                <h2 className="cpanel__h2">{current.title}</h2>
                <p className="cpanel__lead">{current.summary}</p>

                <div className="cpanel__split">
                  <div className="cpanel__box">
                    <span>CHALLENGE</span>
                    <p>{current.challenge}</p>
                  </div>
                  <div className="cpanel__box">
                    <span>SOLUTION</span>
                    <p>{current.solution}</p>
                  </div>
                </div>

                <div className="cpanel__chips">
                  {current.services.map((srv) => (
                    <span key={srv}>{srv}</span>
                  ))}
                </div>

                <div className="cpanel__cta">
                  <Link
                    href={`/work/${current.slug}`}
                    className="btn btn--primary btn--sm"
                  >
                    Full Case Study <Arrow />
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
      </div>

      <SlideOverPanel
        open={!!drawerProject}
        onClose={() => setDrawerProject(null)}
        title={drawerProject?.title ?? ""}
        kicker={drawerProject ? `${drawerProject.statusLabel ?? drawerProject.tag} · ${drawerProject.year}` : ""}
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
                <strong>{drawerProject.statusLabel ?? drawerProject.tag}</strong>
              </div>
              <div>
                <span>Year</span>
                <strong>{drawerProject.year}</strong>
              </div>
            </div>
            <div className="work-drawer__block">
              <span>Challenge</span>
              <p>{drawerProject.challenge}</p>
            </div>
            <div className="work-drawer__block">
              <span>MAGALAS Solution</span>
              <p>{drawerProject.solution}</p>
            </div>
            <div className="work-drawer__block">
              <span>Core Modules</span>
              <div className="work-drawer__chips">
                {drawerProject.services.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="work-drawer__actions">
              <Link href={`/work/${drawerProject.slug}`} className="btn btn--primary btn--sm">
                Full Case Study <Arrow />
              </Link>
              <Link href="/start" className="btn btn--outline btn--sm">
                Build Similar
              </Link>
            </div>
          </div>
        )}
      </SlideOverPanel>
    </div>
  );
}
