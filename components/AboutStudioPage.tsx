"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND_VALUES, WHY_PRINCIPLES } from "@/lib/data";
import { Arrow } from "./ui";

type AboutTab = "Values" | "Approach" | "Why MAGALAS";

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Business understanding",
    desc: "We learn how your operations, customers and goals actually work before proposing tools.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Structured information architecture, calm editorial interfaces and clear brand systems.",
  },
  {
    num: "03",
    title: "Technology",
    desc: "Dependable web, software and automation stacks built for speed and long-term maintenance.",
  },
  {
    num: "04",
    title: "Execution",
    desc: "Careful testing, transparent milestones and reliable post-launch support.",
  },
];

export default function AboutStudioPage() {
  const [tab, setTab] = useState<AboutTab>("Values");

  return (
    <div className="cpage cpage--light">
      <div className="container">
        <header className="chead">
          <div>
            <p className="eyebrow">About MAGALAS · Tanzania, East Africa &amp; International</p>
            <h1 className="chead__title">Technology Designed Around Your Business.</h1>
          </div>
          <div className="chead__actions">
            <Link href="/contact?type=project" className="btn btn--primary btn--sm">
              Let&apos;s Work Together <Arrow />
            </Link>
          </div>
        </header>

        <div className="about-compact">
          {/* Studio Portrait + Mission / Vision */}
          <div className="about-compact__media">
            <div className="about-portrait-frame">
              <img
                src="/images/magalas-founder-portrait.jpg"
                alt="MAGALAS studio workspace in Tanzania"
                className="about-portrait-frame__img"
              />
            </div>
            <div className="ascii-meta">
              <span className="ascii-meta__dot" aria-hidden="true" />
              <span>MAGALAS · DIGITAL TECHNOLOGY &amp; CREATIVE STUDIO</span>
            </div>
            <blockquote className="about-quote">
              &ldquo;Technology Designed Around Your Business.&rdquo;
            </blockquote>
          </div>

          {/* Story, Mission, Vision, Values & Approach */}
          <div className="about-compact__body">
            <h2 className="cpanel__h2">
              Practical digital solutions shaped by design, engineering and business clarity.
            </h2>
            <p className="cpanel__lead">
              MAGALAS was created to bridge a clear gap for modern organisations: bridging
              thoughtful brand design, dependable software engineering and practical digital
              transformation under one accountable studio. We work with businesses across
              Tanzania, East Africa and internationally to turn ideas into reliable digital
              products, websites and operational systems.
            </p>

            {/* Mission & Vision */}
            <div className="cpanel__split" style={{ marginTop: 22 }}>
              <div className="cpanel__box">
                <span>MISSION</span>
                <p>
                  To create meaningful digital solutions that help businesses solve problems,
                  improve operations, and grow through technology.
                </p>
              </div>
              <div className="cpanel__box">
                <span>VISION</span>
                <p>
                  To become a trusted digital technology and creative partner for businesses
                  across Africa and beyond.
                </p>
              </div>
            </div>

            {/* Interactive Tabs: 7 Values / Our Approach / Why MAGALAS */}
            <div className="about-tabs-box">
              <div className="filters filters--rail" role="tablist" aria-label="Studio Pillars">
                {(["Values", "Approach", "Why MAGALAS"] as AboutTab[]).map((tItem) => (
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

              {tab === "Approach" && (
                <div className="about-list-grid" role="tabpanel">
                  {APPROACH_STEPS.map((step) => (
                    <div key={step.num} className="about-mini">
                      <span>{step.num}</span>
                      <strong>{step.title}</strong>
                      <p>{step.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Why MAGALAS" && (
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
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
              <Link href="/contact?type=project" className="btn btn--primary btn--sm">
                Let&apos;s Work Together <Arrow />
              </Link>
              <Link href="/work" className="btn btn--outline btn--sm">
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
