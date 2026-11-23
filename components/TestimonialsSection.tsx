"use client";

import { useState, type TouchEvent } from "react";

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

/** Feature flag: remains strictly OFF until verified, real client quotes exist. */
export const SHOW_TESTIMONIALS =
  process.env.NEXT_PUBLIC_ENABLE_TESTIMONIALS === "true";

/** Empty by default — never populate with fabricated testimonials. */
const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];

export function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="tcard">
      <div className="tcard__stem" aria-hidden="true" />
      <blockquote className="tcard__quote">&ldquo;{item.quote}&rdquo;</blockquote>
      <footer className="tcard__meta">
        <strong>{item.name}</strong>
        <span>
          {item.role} · {item.company}
        </span>
      </footer>
    </article>
  );
}

export default function TestimonialsSection({
  items = VERIFIED_TESTIMONIALS,
}: {
  items?: TestimonialItem[];
}) {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  if (!SHOW_TESTIMONIALS || items.length === 0) {
    return null;
  }

  const count = items.length;
  const active = items[index % count];

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const onTouchStart = (e: TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    if (endX - touchStartX > 48) prev();
    else if (touchStartX - endX > 48) next();
    setTouchStartX(null);
  };

  return (
    <section
      className="section section--tint testimonials"
      aria-labelledby="testimonials-title"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow">Client Perspectives</p>
            <h2 id="testimonials-title" className="h2 shead__title">
              Trusted in practice.
            </h2>
          </div>

          {count > 1 && (
            <div className="testimonials__nav">
              <button
                type="button"
                className="hrail-btn"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                ‹
              </button>
              <button
                type="button"
                className="hrail-btn"
                onClick={next}
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>
          )}
        </div>

        <div
          className="testimonials__stage"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <TestimonialCard item={active} />
        </div>
      </div>
    </section>
  );
}
