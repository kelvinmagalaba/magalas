"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { Arrow } from "./ui";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        "[data-hero='eyebrow']",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.1
      )
        .fromTo(
          "[data-hero-word]",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.05, stagger: 0.08 },
          0.18
        )
        .fromTo(
          "[data-hero='sub']",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.62
        )
        .fromTo(
          "[data-hero='cta']",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.74
        );
    },
    { scope: rootRef }
  );

  const headlineWords = [
    "We",
    "turn",
    "ideas",
    "into",
    "digital",
    "experiences.",
  ];

  return (
    <section
      ref={rootRef}
      className="ghero"
      aria-labelledby="ghero-headline"
    >
      <div className="ghero__glow" aria-hidden="true" />
      <div className="ghero__grid" aria-hidden="true" />

      <div className="container ghero__inner">
        <div className="ghero__main">
          <p className="eyebrow" data-hero="eyebrow">
            MAGALAS · Digital Agency &amp; Creative Ecosystem
          </p>

          <h1 id="ghero-headline" className="ghero__title">
            {headlineWords.map((word, idx) => {
              const isAccent =
                word === "digital" || word === "experiences.";
              return (
                <span key={idx} className="word-mask">
                  <span
                    data-hero-word=""
                    className={isAccent ? "ghero__accent" : ""}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </h1>

          <div className="ghero__foot">
            <p className="ghero__sub" data-hero="sub">
              We design and build websites, digital products and creative
              experiences that move businesses forward.
            </p>

            <div className="ghero__actions" data-hero="cta">
              <Link href="#selected-work" className="btn btn--primary">
                Explore Our Work <Arrow />
              </Link>
              <Link href="/start" className="btn btn--outline">
                Start a Project <Arrow />
              </Link>
            </div>
          </div>
        </div>

        <div className="ghero__bar" data-hero="cta">
          <div className="ghero__pillars">
            <Link href="#websites">01 Websites Showcase</Link>
            <Link href="#tools">02 Creative Playground</Link>
            <Link href="#selected-work">03 Selected Work</Link>
            <Link href="#services">04 Agency Services</Link>
          </div>

          <a href="#what-we-create" className="c-hero__scroll-cue">
            <span className="hero__scroll-line" />
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
