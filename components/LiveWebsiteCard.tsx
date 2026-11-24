"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { WebsitePromptEntry } from "@/lib/website-prompts";

export const CARD_META: Record<string, { shortTitle: string; tag: string }> = {
  "distill-ai-readability": { shortTitle: "Distill", tag: "AI Scanner" },
  "orvante-agency": { shortTitle: "Orvante", tag: "Agency" },
  "embers-foundry": { shortTitle: "Embers Foundry", tag: "Cinematic" },
  "perle-boutique-rail": { shortTitle: "PERLÉ", tag: "Boutique" },
  "stride-protein-bar": { shortTitle: "Stride", tag: "3D Bar" },
  "hina-wardrobe": { shortTitle: "HINA", tag: "Wardrobe" },
  "noa-sea-ring": { shortTitle: "Noa Ellsworth", tag: "Portfolio" },
  "vault-password-hero": { shortTitle: "Vault", tag: "Security" },
  "targo-hero": { shortTitle: "targo", tag: "Platform" },
  "solene-product-modal": { shortTitle: "SOLÈNE", tag: "Commerce" },
  "reelmark-hero": { shortTitle: "Reelmark", tag: "Video" },
  "ostra-for-noor": { shortTitle: "ostra · Noor", tag: "Editorial" },
  "folio-room": { shortTitle: "Folio Room", tag: "Library" },
  "hiven-raw-honey": { shortTitle: "HIVEN", tag: "Product" },
  "nowhere-circle-lookbook": { shortTitle: "NOWHERE®", tag: "Lookbook" },
  "maison-verrel-rail": { shortTitle: "Maison Verrel", tag: "Boutique" },
  "blendy-smoothie-hero": { shortTitle: "Blendy", tag: "Smoothies" },
  "magalas-build-innovate-grow": { shortTitle: "MAGALAS", tag: "Agency" },
};

interface LiveWebsiteCardProps {
  item: WebsitePromptEntry;
  copied: boolean;
  selected?: boolean;
  tall?: boolean;
  onCopy: (item: WebsitePromptEntry) => void;
  onSelect?: (item: WebsitePromptEntry) => void;
}

export default function LiveWebsiteCard({
  item,
  copied,
  selected = false,
  tall = false,
  onCopy,
  onSelect,
}: LiveWebsiteCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ vw: 1280, vh: 820, scale: 0.34 });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(el);

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vw = rect.width < 260 ? 960 : 1280;
      const scale = rect.width / vw;
      const vh = Math.ceil(rect.height / scale);
      setDims({ vw, vh, scale });
    };

    update();
    const rafId = window.requestAnimationFrame(update);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const meta = CARD_META[item.slug] ?? {
    shortTitle: item.title.split("—")[0].trim(),
    tag: item.category,
  };

  const previewNode = (
    <div
      ref={frameRef}
      className={`vgcard__frame${tall ? " vgcard__frame--tall" : ""}`}
    >
      {inView ? (
        <iframe
          src={item.demoUrl}
          title={`${meta.shortTitle} live preview`}
          className="vgcard__iframe"
          style={{
            width: `${dims.vw}px`,
            height: `${dims.vh}px`,
            maxWidth: "none",
            transform: `scale(${dims.scale})`,
          }}
          tabIndex={-1}
          aria-hidden="true"
          loading="lazy"
        />
      ) : (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "linear-gradient(135deg, #172923 0%, #24352f 100%)",
            color: "rgba(245, 244, 239, 0.52)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {meta.shortTitle}
        </div>
      )}
      <span className="vgcard__hoverpill" aria-hidden="true">
        Open live ↗
      </span>
    </div>
  );

  return (
    <article className={`vgcard${selected ? " is-selected" : ""}`}>
      {onSelect ? (
        <button
          type="button"
          className="vgcard__link"
          onClick={() => onSelect(item)}
          aria-label={`Preview ${meta.shortTitle}`}
        >
          {previewNode}
        </button>
      ) : (
        <Link
          href={`/websites/${item.slug}`}
          className="vgcard__link"
          aria-label={`Open ${meta.shortTitle} live build and prompt`}
        >
          {previewNode}
        </Link>
      )}

      <div className="vgcard__bar">
        <Link href={`/websites/${item.slug}`} className="vgcard__meta">
          <span className="vgcard__title">{meta.shortTitle}</span>
          <span className="vgcard__tag">{meta.tag}</span>
        </Link>

        <button
          type="button"
          className={`vgcard__copy${copied ? " is-copied" : ""}`}
          onClick={() => onCopy(item)}
          aria-label={
            copied
              ? `Copied prompt for ${meta.shortTitle}`
              : `Copy full prompt for ${meta.shortTitle}`
          }
          title={copied ? "Prompt copied ✓" : "Copy prompt"}
        >
          {copied ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
      </div>
    </article>
  );
}
