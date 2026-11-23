"use client";

import Link from "next/link";

export interface PageHeroBannerProps {
  eyebrow: string;
  title: string[];
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "light" | "dark";
  meta?: { label: string; value: string }[];
}

/**
 * Swiss Architectural Editorial Page Header for MAGALAS destination pages.
 * Follows strict brand tokens (#172923 Ink, #F5F4EF Ivory, #B9E769 Lime, #69766F Slate):
 * flat tonal geometry, 1px hairline framing, Manrope display typography, zero gradients or shadows.
 */
export default function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  ctaLabel = "Start a Project",
  ctaHref = "/start",
  secondaryLabel,
  secondaryHref,
  variant = "light",
  meta,
}: PageHeroBannerProps) {
  const isDark = variant === "dark";
  const defaultMeta = meta ?? [
    { label: "Studio", value: "Dar es Salaam · TZ" },
    { label: "Principle", value: "Useful before impressive." },
  ];

  return (
    <section
      className={`pbanner ${isDark ? "pbanner--dark section--dark" : "pbanner--light section--light"}`}
      aria-label={eyebrow}
    >
      <div className="container pbanner__wrap">
        <div className="pbanner__rule">
          <span className="pbanner__kicker">
            <span className="pbanner__dot" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>
          <span className="pbanner__code" aria-hidden="true">
            MAGALAS · STUDIO INDEX
          </span>
        </div>

        <div className="pbanner__grid">
          <div className="pbanner__main">
            <h1 className="pbanner__title">
              {title.map((line, i) => (
                <span
                  key={i}
                  className={`pbanner__line${
                    i === title.length - 1 && title.length > 1
                      ? " pbanner__line--muted"
                      : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="pbanner__sub">{subtitle}</p>
            {(ctaLabel || secondaryLabel) && (
              <div className="pbanner__actions">
                {ctaLabel && ctaHref && (
                  <Link href={ctaHref} className="pbanner__cta">
                    <span>{ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                {secondaryLabel && secondaryHref && (
                  <Link href={secondaryHref} className="pbanner__secondary">
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            )}
          </div>

          <aside className="pbanner__meta" aria-label="Page summary">
            <div className="pbanner__marks" aria-hidden="true">
              <span className="pbanner__block pbanner__block--ink" />
              <span className="pbanner__block pbanner__block--lime" />
              <span className="pbanner__block pbanner__block--hair" />
            </div>
            <dl className="pbanner__facts">
              {defaultMeta.map((row) => (
                <div key={row.label} className="pbanner__fact">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
