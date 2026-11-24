"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/data";
import { WhatsAppIcon } from "./ui";

/** Accessible floating WhatsApp CTA — always reachable without blocking primary content. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float${show ? "" : " is-hidden"}`}
      aria-label="Talk to MAGALAS on WhatsApp"
      title="Talk to MAGALAS on WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <WhatsAppIcon size={24} />
    </a>
  );
}
