"use client";

import Link from "next/link";
import { Arrow, ArrowUpRight, Lines } from "./ui";

export default function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      className="section section--dark final-cta"
      aria-labelledby="final-cta-title"
    >
      <div className="final-cta__glow" aria-hidden="true" />

      <div className="container final-cta__inner">
        <div className="final-cta__copy">
          <p className="eyebrow" data-reveal="">
            Build. Innovate. Grow.
          </p>
          <h2
            id="final-cta-title"
            className="final-cta__title"
            data-reveal-lines=""
          >
            <Lines
              lines={[
                "Technology should",
                <span key="w">
                  make business <em className="serif-accent">better.</em>
                </span>,
              ]}
            />
          </h2>
          <p className="lead muted final-cta__sub" data-reveal="">
            Let&apos;s build for your business.
          </p>

          <div className="final-cta__actions" data-reveal="">
            <Link href="/start" className="btn btn--primary">
              Start a Project <ArrowUpRight size={17} />
            </Link>
            <Link href="/contact" className="btn btn--outline">
              Talk to MAGALAS <Arrow size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
