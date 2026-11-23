"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger, motionOK } from "@/lib/gsap";
import { BrandMark } from "./Header";

function getRouteLabel(pathname: string): string {
  if (pathname === "/") return "HOME";
  if (pathname.startsWith("/websites")) return "WEBSITES";
  if (pathname.startsWith("/work/")) return "CASE STUDY";
  if (pathname.startsWith("/work")) return "WORK";
  if (pathname.startsWith("/services/")) return "SERVICE";
  if (pathname.startsWith("/services")) return "SERVICES";
  if (pathname.startsWith("/inspiration")) return "INSPIRATION";
  if (pathname.startsWith("/industries")) return "INDUSTRIES";
  if (pathname.startsWith("/insights")) return "INSIGHTS";
  if (pathname.startsWith("/about")) return "ABOUT";
  if (pathname.startsWith("/start")) return "START PROJECT";
  if (pathname.startsWith("/contact")) return "CONTACT";
  if (pathname.startsWith("/tools")) return "TOOLS";
  return "MAGALAS";
}

export default function PageTransition() {
  const pathname = usePathname();
  const isFirstRef = useRef(true);
  const prevPathRef = useRef(pathname);
  const [navLoading, setNavLoading] = useState(false);
  const [curtainKey, setCurtainKey] = useState<number | null>(null);
  const [label, setLabel] = useState("HOME");

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("rel")?.includes("external")
      ) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname) return;
        setNavLoading(true);
      } catch {
        // ignore invalid hrefs
      }
    };

    document.addEventListener("click", onDocClick, { capture: true });
    return () => document.removeEventListener("click", onDocClick, { capture: true });
  }, []);

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    setNavLoading(false);

    if (!motionOK()) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 180);
      return () => window.clearTimeout(id);
    }

    setLabel(getRouteLabel(pathname));
    setCurtainKey((k) => (k === null ? 1 : k + 1));

    const mainEl = document.getElementById("main");
    if (mainEl) {
      mainEl.classList.remove("is-page-entering");
      void mainEl.offsetWidth;
      mainEl.classList.add("is-page-entering");
    }

    const cleanupMainTimer = window.setTimeout(() => {
      mainEl?.classList.remove("is-page-entering");
    }, 540);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 560);

    return () => {
      window.clearTimeout(cleanupMainTimer);
      window.clearTimeout(refreshTimer);
    };
  }, [pathname]);

  return (
    <>
      {navLoading && (
        <div className="ptrans-bar" aria-hidden="true" />
      )}

      <AnimatePresence mode="wait">
        {curtainKey !== null && (
          <motion.div
            key={curtainKey}
            className="ptrans-curtain"
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: "-100%" }}
            transition={{
              duration: 0.52,
              ease: [0.76, 0, 0.24, 1],
            }}
            onAnimationComplete={() => setCurtainKey(null)}
          >
            <div className="ptrans-curtain__brand">
              <BrandMark height={26} variant="ivory" />
              <span>MAGALAS</span>
              <span className="ptrans-curtain__sep" />
              <span className="ptrans-curtain__route">{label}</span>
            </div>
            <div className="ptrans-curtain__edge" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
