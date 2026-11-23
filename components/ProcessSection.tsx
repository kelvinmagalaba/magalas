"use client";

import { useRef, useState } from "react";
import { PROCESS } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";
import AutoMotionRail from "./AutoMotionRail";
import { Lines } from "./ui";

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top 68%",
        end: "bottom 58%",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (fillRef.current) {
            gsap.set(fillRef.current, { scaleX: p });
          }
          const idx = Math.min(
            PROCESS.length - 1,
            Math.max(0, Math.floor(p * PROCESS.length))
          );
          setActive(idx);
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="process"
      className="section section--dark section--ink88"
      aria-labelledby="process-title"
    >
      <div className="container">
        <div className="shead shead--compact">
          <div>
            <p className="eyebrow" data-reveal="">
              Our Approach
            </p>
            <h2
              id="process-title"
              className="h2 shead__title"
              data-reveal-lines=""
            >
              <Lines
                lines={[
                  "Understand. Design.",
                  <span key="d">
                    Build. <em className="serif-accent">Improve.</em>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="lead muted shead__aside" data-reveal="">
            Structured delivery from brief to launch.
          </p>
        </div>

        {/* Scroll Progress Bar */}
        <div className="cproc-bar" aria-hidden="true">
          <div ref={fillRef} className="cproc-bar__fill" />
        </div>

        {/* Compact 6-Column Strip on Desktop / Auto-Motion Rail on Mobile */}
        <AutoMotionRail as="ol" className="hrail--process" ariaLabel="Studio delivery approach">
          {PROCESS.map((step, idx) => {
            const isReached = idx <= active;
            const isCurrent = idx === active;
            return (
              <li
                key={step.title}
                className={`pstage hover-card${isReached ? " is-reached" : ""}${
                  isCurrent ? " is-current" : ""
                }`}
              >
                <button
                  type="button"
                  className="pstage__btn"
                  onClick={() => setActive(idx)}
                  aria-pressed={isCurrent}
                >
                  <div className="pstage__top">
                    <span className="pstage__chip-top">{step.deliverable}</span>
                    <span className="pstage__dot" aria-hidden="true" />
                  </div>
                  <h3 className="pstage__title">{step.title}</h3>
                  <p className="pstage__text">{step.text}</p>
                </button>
              </li>
            );
          })}
        </AutoMotionRail>
      </div>
    </section>
  );
}
