"use client";

import Link from "next/link";
import { COMPANY_METRICS, WHY_PRINCIPLES, HOMEPAGE_FAQS } from "@/lib/data";
import AutoMotionRail from "./AutoMotionRail";
import GlowAsciiPortrait from "./GlowAsciiPortrait";
import { Arrow, Lines } from "./ui";

export default function WhySection() {
  return (
    <section
      id="about-magalas"
      className="section section--tint"
      aria-labelledby="about-title"
    >
      <div className="container">
        {/* About MAGALAS Split: WebGL2 Glow ASCII Portrait + Official Profile Overview */}
        <div className="about-split">
          <div className="about-split__visual">
            <GlowAsciiPortrait />
            <div className="ascii-meta">
              <span className="ascii-meta__dot" aria-hidden="true" />
              <span>MAGALAS · TANZANIA · WORKING INTERNATIONALLY</span>
            </div>
          </div>

          <div className="about-split__copy">
            <p id="about-title" className="eyebrow" data-reveal="">
              About MAGALAS
            </p>
            <h2 className="h2 mt-s" data-reveal-lines="">
              <Lines
                lines={[
                  "Technology designed",
                  <span key="b">
                    around your <em className="serif-accent">business.</em>
                  </span>,
                ]}
              />
            </h2>
            <p className="lead muted mt-s" data-reveal="">
              Digital solutions agency in Tanzania, serving clients internationally.
            </p>

            {/* Official 4 Company Profile KPI Metrics */}
            <div className="about-kpis mt-m">
              {COMPANY_METRICS.map((m) => (
                <div key={m.label} className="about-kpi">
                  <span className="about-kpi__num">{m.num}</span>
                  <span className="about-kpi__label">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="about-purpose mt-m" data-reveal="">
              <div>
                <span>Vision</span>
                <p>Trusted digital partner for growing businesses.</p>
              </div>
              <div>
                <span>Purpose</span>
                <p>Technology built around how you work.</p>
              </div>
            </div>

            <div className="mt-m" data-reveal="">
              <Link href="/about" className="btn btn--outline btn--sm">
                Full Profile <Arrow />
              </Link>
            </div>
          </div>
        </div>

        {/* Core Principles — Compact 3x2 Desktop / Auto-Motion Rail Mobile */}
        <div className="mt-l">
          <AutoMotionRail className="hrail--principles" ariaLabel="Studio principles">
            {WHY_PRINCIPLES.map((item) => (
              <div key={item.num} className="why-card hover-card">
                <span className="why-card__accent" aria-hidden="true" />
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__detail">{item.detail}</p>
              </div>
            ))}
          </AutoMotionRail>
        </div>

        {/* Compact FAQ Subsection */}
        <div className="split mt-l" style={{ paddingTop: 28 }}>
          <div>
            <p className="eyebrow" data-reveal="">
              Common Questions
            </p>
            <h3 className="h3 mt-s" data-reveal="">
              Quick answers.
            </h3>
          </div>

          <div className="faq" data-reveal="">
            {HOMEPAGE_FAQS.map((item, idx) => (
              <details key={item.q} open={idx === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
