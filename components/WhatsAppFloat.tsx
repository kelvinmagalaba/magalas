"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/data";
import { WhatsAppIcon } from "./ui";

/** Floating WhatsApp button — appears after the first viewport. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      className={`wa-float${show ? "" : " is-hidden"}`}
      aria-label="Chat with MAGALAS on WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
