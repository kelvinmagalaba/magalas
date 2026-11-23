"use client";

import { useState } from "react";
import Link from "next/link";
import { INDUSTRY_SOLUTIONS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";
import { Arrow } from "./ui";

export default function IndustrySolutionsTabs() {
  const { lang } = useLanguage();
  const sectors = INDUSTRY_SOLUTIONS[lang];
  const [activeId, setActiveId] = useState(sectors[0]?.id ?? "retail");
  const current = sectors.find((s) => s.id === activeId) ?? sectors[0];

  return (
    <section
      id="sector-solutions"
      className="section section--tint"
      aria-labelledby="ind-tabs-title"
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow">
              {lang === "sw" ? "Suluhu za Kisekta" : "Sector Solutions"}
            </p>
            <h2 id="ind-tabs-title" className="h2 shead__title">
              {lang === "sw"
                ? "Chagua sekta yako."
                : "Practical systems for every sector."}
            </h2>
          </div>
          <p className="lead muted shead__aside">
            {lang === "sw"
              ? "Tunaunda mifumo inayoendana na uhalisia wa timu yako."
              : "Switch sector tabs to inspect the business problem, MAGALAS solution and divisions."}
          </p>
        </div>

        {/* Horizontal snap chips on mobile / underline tab bar on desktop */}
        <div
          className="indtabs__bar"
          role="tablist"
          aria-label={
            lang === "sw"
              ? "Suluhu za Kisekta"
              : "Industry-specific solutions"
          }
        >
          {sectors.map((sec) => {
            const active = sec.id === current.id;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`indtabs__tab${active ? " is-active" : ""}`}
                onClick={() => setActiveId(sec.id)}
              >
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Cross-fade 250ms content panel */}
        <div key={`${lang}-${current.id}`} className="indtabs__panel" role="tabpanel">
          <div className="indtabs__cols">
            <div className="indtabs__block">
              <span className="indtabs__kicker">
                {lang === "sw" ? "Changamoto" : "Client Problem"}
              </span>
              <p className="indtabs__statement">{current.problem}</p>
            </div>

            <div className="indtabs__block indtabs__block--sol">
              <span className="indtabs__kicker">
                {lang === "sw" ? "Suluhu ya MAGALAS" : "MAGALAS Solution"}
              </span>
              <p className="indtabs__statement">{current.solution}</p>
            </div>
          </div>

          <div className="indtabs__foot">
            <div>
              <span className="indtabs__kicker">
                {lang === "sw" ? "Idara Husika" : "Relevant Divisions"}
              </span>
              <div className="indtabs__chips">
                {current.divisions.map((div) => (
                  <span key={div}>{div}</span>
                ))}
              </div>
            </div>

            <div className="indtabs__actions">
              <Link
                href={`/industries/${current.slug}`}
                className="btn btn--outline btn--sm"
              >
                {lang === "sw" ? "Maelezo ya Sekta" : "Explore Sector"}
              </Link>
              <Link href="/start" className="btn btn--primary btn--sm">
                {current.ctaLabel} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
