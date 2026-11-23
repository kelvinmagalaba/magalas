"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 0.9 });
}

/** True when the user has NOT asked for reduced motion. */
export const motionOK = () =>
  typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Desktop pointer + wide screen (enables Lenis, pinning, cursor, 3D). */
export const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;

export { gsap, ScrollTrigger, useGSAP };
