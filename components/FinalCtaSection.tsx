"use client";

import Link from "next/link";
import { whatsappLink } from "@/lib/data";
import { ArrowUpRight, Lines, WhatsAppIcon } from "./ui";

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
            Technology Designed Around Your Business
          </p>
          <h2
            id="final-cta-title"
            className="final-cta__title"
            data-reveal-lines=""
          >
            <Lines
              lines={[
                "Have an idea? Let's build",
                <span key="w">
                  something <em className="serif-accent">meaningful.</em>
                </span>,
              ]}
            />
          </h2>
          <p className="lead muted final-cta__sub" data-reveal="">
            Share your goals, explore your options, or start directly on WhatsApp.
          </p>

          <div className="final-cta__actions" data-reveal="">
            <Link href="/contact?type=project" className="btn btn--primary">
              Start a Project <ArrowUpRight size={17} />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="btn btn--outline"
            >
              <WhatsAppIcon size={17} /> Talk to Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
