"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND_VALUES, TEAM, WHY_PRINCIPLES } from "@/lib/data";
import { Arrow } from "./ui";

type AboutTab = "Values" | "Principles" | "Team";

const BRAND_STATS = [
  { num: "3", label: "Disciplines · Tech, Design & Business" },
  { num: "7", label: "Service Divisions" },
  { num: "1", label: "Partner from Strategy to Launch" },
];

export default function AboutStudioPage() {
  const [tab, setTab] = useState<AboutTab>("Values");

  return (
    <div className="cpage cpage--light">
      <div className="container">
        <header className="chead">
          <div>
            <p className="eyebrow">About MAGALAS · Dar es Salaam &amp; International</p>
            <h1 className="chead__title">Useful before impressive.</h1>
          </div>
          <div className="chead__actions">
            <Link href="/contact" className="btn btn--primary btn--sm">
              Contact Studio <Arrow />
            </Link>
          </div>
        </header>

        <div className="about-compact">
          {/* Founder Studio Portrait (real uploaded photo on emerald studio backdrop) */}
          <div className="about-compact__media">
            <div className="about-portrait-frame">
              <img
                src="/images/magalas-founder-portrait.jpg"
                alt="MAGALAS Founder at studio desk in Dar es Salaam, Tanzania"
                className="about-portrait-frame__img"
              />
            </div>
            <div className="ascii-meta">
              <span className="ascii-meta__dot" aria-hidden="true" />
              <span>MAGALAS · TANZANIA · WORKING INTERNATIONALLY</span>
            </div>
            <blockquote className="about-quote">
              &ldquo;Technology Designed Around Your Business.&rdquo;
            </blockquote>
          </div>

          {/* Story + Interactive Compact Studio Tab (zero vertical page bloat) */}
          <div className="about-compact__body">
            <h2 className="cpanel__h2">One accountable team from strategy to production.</h2>
            <p className="cpanel__lead">
              MAGALAS removes friction between brand craft, custom software engineering and daily operations — building dependable websites, POS/BMS tools and automation workflows under one roof.
            </p>

            <div className="about-kpis about-kpis--3">
              {BRAND_STATS.map((s) => (
                <div key={s.num} className="about-kpi">
                  <span className="about-kpi__num">{s.num}</span>
                  <span className="about-kpi__label">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="about-tabs-box">
              <div className="filters filters--rail" role="tablist" aria-label="Studio Details">
                {(["Values", "Principles", "Team"] as AboutTab[]).map((tItem) => (
                  <button
                    key={tItem}
                    type="button"
                    role="tab"
                    aria-selected={tab === tItem}
                    aria-pressed={tab === tItem}
                    className="chip"
                    onClick={() => setTab(tItem)}
                  >
                    {tItem}
                  </button>
                ))}
              </div>

              {tab === "Values" && (
                <div className="about-list-grid" role="tabpanel">
                  {BRAND_VALUES.map((v) => (
                    <div key={v.num} className="about-mini">
                      <span>{v.num}</span>
                      <strong>{v.title}</strong>
                      <p>{v.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Principles" && (
                <div className="about-list-grid" role="tabpanel">
                  {WHY_PRINCIPLES.map((p) => (
                    <div key={p.num} className="about-mini">
                      <span>{p.num}</span>
                      <strong>{p.title}</strong>
                      <p>{p.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Team" && (
                <div className="about-list-grid" role="tabpanel">
                  {TEAM.map((m, idx) => (
                    <div key={m.name} className="about-mini">
                      <span>0{idx + 1}</span>
                      <strong>{m.name}</strong>
                      <p>{m.role}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
