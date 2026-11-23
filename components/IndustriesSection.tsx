"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import { ScrollTrigger, useGSAP, isDesktop, motionOK } from "@/lib/gsap";
import { Arrow, Lines } from "./ui";

export default function IndustriesSection() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!isDesktop() || !motionOK()) return;
      const items = rootRef.current?.querySelectorAll<HTMLElement>(".ind__item");
      items?.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 60%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} id="industries" className="section section--dark" aria-labelledby="industries-title">
      <div className="container">
        <div className="shead">
          <div>
            <p className="eyebrow" data-reveal="">
              Industries We Serve
            </p>
            <h2 id="industries-title" className="h2 shead__title" data-reveal-lines="">
              <Lines lines={["Built for the sectors", "driving growth."]} />
            </h2>
          </div>
          <p className="lead muted shead__aside" data-reveal="">
            From retail shops and hotels to schools, clinics and SACCOs — we understand local workflows and build technology that fits your team.
          </p>
        </div>

        <div className="ind">
          {/* Desktop sticky visual preview */}
          <div className="ind__media" aria-hidden="true">
            <div className="ind__frame">
              {INDUSTRIES.map((ind, i) => (
                <div key={ind.slug} className={`ind__img${active === i ? " is-active" : ""}`}>
                  <img
                    src={ind.image}
                    alt={ind.title}
                    loading={i === 0 ? "eager" : "lazy"}
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
              ))}
            </div>
            <p className="ind__caption">
              <strong style={{ color: "var(--lime)" }}>{INDUSTRIES[active]?.title}:</strong>{" "}
              {INDUSTRIES[active]?.solution}
            </p>
          </div>

          {/* Interactive industry list / mobile accordion */}
          <div className="ind__list">
            {INDUSTRIES.map((ind, i) => {
              const isOpen = active === i;
              return (
                <div
                  key={ind.slug}
                  className={`ind__item${isOpen ? " is-active" : ""}`}
                  onPointerEnter={() => {
                    if (isDesktop()) setActive(i);
                  }}
                >
                  <button
                    type="button"
                    className="ind__btn"
                    aria-expanded={isOpen}
                    onClick={() => setActive(i)}
                  >
                    <span>{ind.title}</span>
                  </button>

                  {/* Mobile / tablet accordion panel */}
                  <div className="ind__panel">
                    <div className="ind__panel-inner">
                      <div className="ind__panel-content">
                        <div className="ind__thumb">
                          <img
                            src={ind.image}
                            alt={ind.title}
                            loading="lazy"
                            style={{ width: "100%", height: "100%" }}
                          />
                        </div>
                        <p className="muted">{ind.solution}</p>
                        <Link href={`/industries/${ind.slug}`} className="link" style={{ color: "var(--lime)" }}>
                          Explore {ind.title} solutions <Arrow />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-l" data-reveal="">
              <Link href="/industries" className="btn btn--outline">
                Explore All Industries <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
