"use client";

import Link from "next/link";
import { WHAT_WE_CREATE } from "@/lib/data";
import AutoMotionRail from "./AutoMotionRail";
import { ArrowUpRight, Lines } from "./ui";

const PILLAR_THUMBS: Record<string, string> = {
  "01": "/images/websites/web-hotel.jpg",
  "02": "/images/projects/proj-joyvite.jpg",
  "03": "/images/projects/proj-graphic.jpg",
  "04": "/images/industries/logistics.jpg",
};

export default function EcosystemSection() {
  return (
    <section
      id="what-we-create"
      className="section section--light"
      aria-labelledby="wwc-title"
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow" data-reveal="">
              What We Create
            </p>
            <h2
              id="wwc-title"
              className="h2 shead__title"
              data-reveal-lines=""
            >
              <Lines
                lines={[
                  "Four pillars of",
                  <span key="c">
                    digital <em className="serif-accent">craft.</em>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="lead muted shead__aside" data-reveal="">
            Built around your business.
          </p>
        </div>

        {/* Desktop: Compact Typographic Index Rows */}
        <div className="wwc-list wwc-list--desktop">
          {WHAT_WE_CREATE.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="wwc-row"
              data-reveal=""
            >
              <span className="wwc-row__dot" aria-hidden="true" />
              <div className="wwc-row__main">
                <span className="wwc-row__thumb" aria-hidden="true">
                  <img
                    src={PILLAR_THUMBS[item.num] ?? "/images/websites/web-hotel.jpg"}
                    alt=""
                    loading="lazy"
                  />
                </span>
                <h3 className="wwc-row__title">{item.title}</h3>
              </div>
              <p className="wwc-row__desc">{item.description}</p>
              <span className="wwc-row__cta">
                <span>{item.tag}</span>
                <i className="wwc-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </i>
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile: Automatic Motion Horizontal Rail with hover/tap pause */}
        <div className="wwc-mobile-rail">
          <AutoMotionRail ariaLabel="What MAGALAS creates">
            {WHAT_WE_CREATE.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="hrail-card hrail-card--light hover-card"
              >
                <div className="hrail-card__media">
                  <img
                    src={PILLAR_THUMBS[item.num] ?? "/images/websites/web-hotel.jpg"}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div className="hrail-card__body">
                  <span className="hrail-card__tag">{item.tag}</span>
                  <h3 className="hrail-card__title">{item.title}</h3>
                  <p className="hrail-card__desc">{item.description}</p>
                  <span className="hrail-card__link">
                    Explore <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </AutoMotionRail>
        </div>
      </div>
    </section>
  );
}
