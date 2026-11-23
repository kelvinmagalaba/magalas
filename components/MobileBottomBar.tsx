"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/data";
import { useLanguage } from "./LanguageContext";
import { Arrow, WhatsAppIcon } from "./ui";

/**
 * Persistent mobile bottom CTA bar (<= 768px):
 * Hides smoothly on scroll-down and returns on scroll-up.
 * Houses Digital Lime "Start a project" CTA + integrated WhatsApp action.
 */
export default function MobileBottomBar() {
  const { t } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    const onScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastYRef.current;
      if (sy < 100) {
        setHidden(false);
      } else if (delta > 10) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastYRef.current = sy;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mbar${hidden ? " is-hidden" : ""}`}
      role="region"
      aria-label="Quick actions"
    >
      <Link href="/start" className="btn btn--primary mbar__cta">
        {t.mobileBar.startProject} <Arrow size={15} />
      </Link>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        className="mbar__wa"
        aria-label={t.mobileBar.whatsapp}
      >
        <WhatsAppIcon size={20} />
        <span>{t.mobileBar.whatsapp}</span>
      </a>
    </div>
  );
}
