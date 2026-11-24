"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES, type Service } from "@/lib/data";
import AutoMotionRail from "./AutoMotionRail";
import { Arrow, ArrowUpRight, Lines } from "./ui";

export function ServiceIcon({ type }: { type: Service["icon"] }) {
  switch (type) {
    case "web":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "system":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M14 17.5h7M17.5 14v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "mobile":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <line x1="10" y1="18" x2="14" y2="18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "uiux":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="11" y="11" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "brand":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l8.5 8.5-8.5 8.5L3.5 11.5 12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "marketing":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polyline points="4 17 9 12 13 15 20 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "hardware":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="3" y="13" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="7.5" r="1" fill="currentColor" />
          <circle cx="7" cy="16.5" r="1" fill="currentColor" />
        </svg>
      );
    case "automation":
      return (
        <svg className="icon-draw" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 11.2 15.5 7.8M8.5 12.8 15.5 16.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx] ?? SERVICES[0];

  return (
    <section
      id="services"
      className="section section--light"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow" data-reveal="">
              Services
            </p>
            <h2
              id="services-title"
              className="h2 shead__title"
              data-reveal-lines=""
            >
              <Lines
                lines={[
                  <span key="s">
                    Digital capabilities <em className="serif-accent">built right.</em>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="lead muted shead__aside" data-reveal="">
            Design, software and automation for growth.
          </p>
        </div>

        {/* Desktop: Sticky Curtain-Clip Real-Image Stage + Interactive Division Index */}
        <div className="ed-services ed-services--desktop">
          <div className="ed-services__preview" data-reveal="">
            <div className="ed-services__frame">
              {SERVICES.map((svc, idx) => (
                <div
                  key={svc.slug}
                  className={`ed-services__img${
                    activeIdx === idx ? " is-active" : ""
                  }`}
                >
                  <img
                    src={svc.previewImage}
                    alt={svc.title}
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}
              <div className="ed-services__badge">
                <span>Featured Capability</span>
                <strong>{current.title}</strong>
              </div>
            </div>

            <div className="ed-services__meta">
              <p className="ed-services__deliv">{current.deliverables}</p>
              <p className="muted mt-s">{current.previewCaption}</p>
              <div className="mt-s">
                <Link href={`/services/${current.slug}`} className="link">
                  Inspect Service <Arrow />
                </Link>
              </div>
            </div>
          </div>

          <div className="ed-services__rows">
            {SERVICES.map((service, idx) => {
              const isOpen = activeIdx === idx;
              return (
                <div
                  key={service.slug}
                  className={`ed-srow${isOpen ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  data-reveal=""
                >
                  <button
                    type="button"
                    className="ed-srow__head"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="ed-srow__dot" aria-hidden="true" />
                    <span className="ed-srow__title">{service.title}</span>
                    <span className="ed-srow__icon">
                      <ServiceIcon type={service.icon} />
                    </span>
                  </button>

                  <div className="ed-srow__panel">
                    <div className="ed-srow__panel-inner">
                      <div className="ed-srow__content">
                        <p className="ed-srow__short">{service.short}</p>
                        <div className="ed-srow__pills">
                          {service.includes.map((inc) => (
                            <span key={inc}>{inc}</span>
                          ))}
                        </div>
                        <div className="ed-srow__actions">
                          <Link
                            href={`/services/${service.slug}`}
                            className="link"
                          >
                            Details <ArrowUpRight size={14} />
                          </Link>
                          <Link
                            href={`/contact?type=project&service=${encodeURIComponent(service.title)}`}
                            className="link"
                          >
                            Discuss This Service <Arrow size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Automatic Motion Horizontal Rail of Service Cards */}
        <div className="svc-mobile-rail">
          <AutoMotionRail ariaLabel="MAGALAS Services">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="hrail-card hrail-card--light hover-card"
              >
                <div className="hrail-card__media">
                  <img
                    src={service.previewImage}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>
                <div className="hrail-card__body">
                  <h3 className="hrail-card__title">{service.title}</h3>
                  <p className="hrail-card__desc">{service.short}</p>
                  <span className="hrail-card__link">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </AutoMotionRail>
        </div>

        <div
          className="mt-m"
          style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
          data-reveal=""
        >
          <Link href="/services" className="btn btn--primary btn--sm">
            View All Services <Arrow />
          </Link>
          <Link href="/contact?type=project" className="btn btn--outline btn--sm">
            Discuss Your Project <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
