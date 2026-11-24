"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES, SERVICE_PACKAGES, type Service } from "@/lib/data";
import { ServiceIcon } from "./ServicesSection";
import { Arrow, ArrowUpRight } from "./ui";

export default function ServicesShowcasePage() {
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const [planId, setPlanId] = useState(SERVICE_PACKAGES[1].id);
  const [sheetService, setSheetService] = useState<Service | null>(null);

  const current =
    SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const currentIdx = SERVICES.findIndex((s) => s.slug === current.slug);
  const activePlan =
    SERVICE_PACKAGES.find((p) => p.id === planId) ?? SERVICE_PACKAGES[1];

  return (
    <div className="cpage cpage--light">
      <div className="container">
        {/* Compact Top Bar */}
        <header className="chead">
          <div>
            <p className="eyebrow">Services · 0{currentIdx + 1} / 0{SERVICES.length}</p>
            <h1 className="chead__title">Technology scoped around how your business runs.</h1>
          </div>
          <div className="chead__actions">
            <Link href="/contact?type=project" className="btn btn--primary btn--sm">
              Start a Project <Arrow />
            </Link>
          </div>
        </header>

        {/* Mobile Horizontal Pill Bar + Desktop Numbered Rail */}
        <div className="cwork">
          <div className="crail" role="tablist" aria-label="MAGALAS Service Divisions">
            {SERVICES.map((svc, idx) => {
              const active = svc.slug === current.slug;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`crail__item${active ? " is-active" : ""}`}
                  onClick={() => setActiveSlug(svc.slug)}
                >
                  <span className="crail__num">0{idx + 1}</span>
                  <span className="crail__txt">
                    <strong>{svc.title}</strong>
                    <small>{svc.deliverables}</small>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Division & Engagement Panel */}
          <div className="cpanel" role="tabpanel">
            <div className="cpanel__top">
              <div className="cpanel__media">
                <img src={current.previewImage} alt={current.title} />
                <span className="cpanel__badge">
                  0{currentIdx + 1} · {current.deliverables}
                </span>
              </div>

              <div className="cpanel__info">
                <div className="cpanel__iconrow">
                  <span className="cpanel__ic">
                    <ServiceIcon type={current.icon} />
                  </span>
                  <h2>{current.title}</h2>
                </div>
                <p className="cpanel__lead">{current.intro}</p>
                <div className="cpanel__split">
                  <div className="cpanel__box">
                    <span>BUSINESS PROBLEM</span>
                    <p>{current.problem}</p>
                  </div>
                  <div className="cpanel__box">
                    <span>OUR SOLUTION</span>
                    <p>{current.solution}</p>
                  </div>
                </div>
                <div className="cpanel__box">
                  <span>SUITABLE CLIENTS</span>
                  <p>{current.suitableFor}</p>
                </div>
                <div className="cpanel__chips">
                  {current.includes.map((inc) => (
                    <span key={inc}>{inc}</span>
                  ))}
                </div>
                <div className="cpanel__cta">
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(current.title)}`}
                    className="btn btn--primary btn--sm"
                  >
                    Discuss Your Project <Arrow />
                  </Link>
                  <Link
                    href={`/services/${current.slug}`}
                    className="btn btn--outline btn--sm"
                  >
                    Full Scope <ArrowUpRight size={15} />
                  </Link>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm cpanel__mobile-only"
                    onClick={() => setSheetService(current)}
                  >
                    Quick Deliverables
                  </button>
                </div>
              </div>
            </div>

            {/* Compact Engagement Scope Switcher inside the same card */}
            <div className="cplan">
              <div className="cplan__head">
                <div>
                  <span className="eyebrow">Engagement Models</span>
                  <p className="cplan__sub">Select a build tier to preview typical inclusions.</p>
                </div>
                <div className="cplan__tabs" role="tablist" aria-label="Engagement tiers">
                  {SERVICE_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      role="tab"
                      aria-selected={pkg.id === activePlan.id}
                      className={`chip${pkg.id === activePlan.id ? " chip--active" : ""}`}
                      onClick={() => setPlanId(pkg.id)}
                    >
                      {pkg.tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cplan__body">
                <div>
                  <strong>{activePlan.audience}</strong>
                  <ul className="cplan__list">
                    {activePlan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="cplan__cta">
                  <Link href={activePlan.href} className="btn btn--primary btn--sm">
                    {activePlan.ctaLabel} <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet for quick Deliverables */}
      {sheetService && (
        <div
          className="bsheet-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSheetService(null)}
        >
          <div className="bsheet" onClick={(e) => e.stopPropagation()}>
            <div className="bsheet__bar" aria-hidden="true" />
            <div className="bsheet__head">
              <div>
                <span className="bsheet__kicker">Deliverables</span>
                <h3>{sheetService.title}</h3>
              </div>
              <button type="button" className="chip" onClick={() => setSheetService(null)}>
                Close ✕
              </button>
            </div>
            <p className="bsheet__intro">{sheetService.intro}</p>
            <ul className="bsheet__list">
              {sheetService.includes.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <div className="bsheet__actions">
              <Link
                href={`/contact?type=project&service=${encodeURIComponent(sheetService.title)}`}
                className="btn btn--primary btn--sm"
                onClick={() => setSheetService(null)}
              >
                Discuss Your Project <Arrow />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
