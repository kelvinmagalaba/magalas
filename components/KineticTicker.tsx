"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";

export default function KineticTicker({
  topText = "DIGITAL AGENCY · SOFTWARE SYSTEMS · CREATIVE PLATFORM ·",
  bottomText = "JOYVITE · EVENT SEATING · WEBSITE EXPLORER · MOTION LAB ·",
  dark = false,
}: {
  topText?: string;
  bottomText?: string;
  dark?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.to(".kticker__row--left", {
        xPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.to(".kticker__row--right", {
        xPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className={`kticker${dark ? " kticker--dark" : ""}`}
      aria-hidden="true"
    >
      <div className="kticker__row kticker__row--left">
        <span>{topText}</span>
        <span className="kticker__serif">{topText}</span>
      </div>
      <div className="kticker__row kticker__row--right">
        <span className="kticker__serif">{bottomText}</span>
        <span>{bottomText}</span>
      </div>
    </div>
  );
}
