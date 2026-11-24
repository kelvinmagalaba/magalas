"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  WEBSITE_PROMPTS,
  type WebsitePromptEntry,
} from "@/lib/website-prompts";
import LiveWebsiteCard, { CARD_META } from "./LiveWebsiteCard";

export default function WebsitesCatalogPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    WEBSITE_PROMPTS[0].slug
  );
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [showPrompt, setShowPrompt] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({
    "hina-wardrobe": 122,
    "noa-sea-ring": 114,
    "vault-password-hero": 102,
    "targo-hero": 96,
    "solene-product-modal": 91,
    "reelmark-hero": 84,
    "ostra-for-noor": 79,
    "folio-room": 72,
    "hiven-raw-honey": 64,
    "nowhere-circle-lookbook": 58,
    "maison-verrel-rail": 51,
    "blendy-smoothie-hero": 47,
    "magalas-build-innovate-grow": 42,
  });
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("magalas_prompt_likes");
      if (saved) setLikes((p) => ({ ...p, ...JSON.parse(saved) }));
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const featured: WebsitePromptEntry =
    WEBSITE_PROMPTS.find((item) => item.slug === selectedSlug) ??
    WEBSITE_PROMPTS[0];

  const handleToggleLike = (slug: string) => {
    const currentlyLiked = !!liked[slug];
    const nextLikes = {
      ...likes,
      [slug]: (likes[slug] ?? 42) + (currentlyLiked ? -1 : 1),
    };
    setLikes(nextLikes);
    setLiked((p) => ({ ...p, [slug]: !currentlyLiked }));
    try {
      localStorage.setItem("magalas_prompt_likes", JSON.stringify(nextLikes));
    } catch {
      // ignore
    }
  };

  const handleCopyPrompt = async (entry: WebsitePromptEntry) => {
    try {
      await navigator.clipboard.writeText(entry.prompt);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = entry.prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    const shortName = CARD_META[entry.slug]?.shortTitle ?? entry.title;
    setCopiedSlug(entry.slug);
    setToastMsg(`Copied prompt for "${shortName}" ✓`);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === entry.slug ? null : prev));
    }, 2400);
    window.setTimeout(() => {
      setToastMsg((prev) =>
        prev === `Copied prompt for "${shortName}" ✓` ? null : prev
      );
    }, 2800);
  };

  const count = likes[featured.slug] ?? 42;
  const isLiked = !!liked[featured.slug];

  return (
    <div className="mshow section--dark">
      <div className="container">
        {/* Featured Live Website Showcase Card */}
        <section className="mshow__featured" aria-label={featured.title}>
          <div className="mshow__framewrap">
            <div className={`mshow__frame mshow__frame--${viewport}`}>
              <Link
                href="/"
                className="mshow__back"
                aria-label="Back to MAGALAS homepage"
              >
                ←
              </Link>

              <div className="mshow__vpcontrols">
                <button
                  type="button"
                  aria-pressed={viewport === "desktop"}
                  onClick={() => setViewport("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === "mobile"}
                  onClick={() => setViewport("mobile")}
                >
                  Phone
                </button>
                <a
                  href={featured.demoUrl}
                  target="_blank"
                  rel="noopener"
                  className="mshow__ext"
                >
                  Open ↗
                </a>
              </div>

              <iframe
                key={featured.demoUrl}
                src={featured.demoUrl}
                title={featured.title}
                className="mshow__iframe"
                loading="eager"
              />
            </div>
          </div>

          <div className="mshow__info">
            <div className="mshow__infocol">
              <p className="mshow__author">{featured.author}</p>
              <h1 className="mshow__title">{featured.title}</h1>
              <p className="mshow__cat">
                {featured.category} · Live Build &amp; Prompt
              </p>

              <button
                type="button"
                className={`mshow__likes${isLiked ? " is-liked" : ""}`}
                onClick={() => handleToggleLike(featured.slug)}
              >
                <span>{isLiked ? "♥" : "♡"}</span>
                <span>{count} likes</span>
              </button>

              <div className="mshow__pillgroup">
                <button
                  type="button"
                  className="mshow__pillmain"
                  onClick={() => handleCopyPrompt(featured)}
                >
                  <span>
                    {copiedSlug === featured.slug
                      ? "✓ Prompt copied"
                      : "❐ Copy prompt"}
                  </span>
                </button>
                <button
                  type="button"
                  className="mshow__pilldrop"
                  aria-expanded={showPrompt}
                  aria-label="Expand full prompt text"
                  onClick={() => setShowPrompt((v) => !v)}
                >
                  {showPrompt ? "▲" : "⌄"}
                </button>
              </div>

              <div className="mshow__launch">
                <span className="mshow__launchlabel">Quick actions</span>
                <a
                  href={featured.demoUrl}
                  target="_blank"
                  rel="noopener"
                  className="mshow__launchlink"
                >
                  <span className="mshow__lmark" />
                  <span>Open Standalone Live Build</span>
                  <span>↗</span>
                </a>
                <Link href="/tools" className="mshow__launchlink">
                  <span className="mshow__lmark mshow__lmark--lime" />
                  <span>Customize Motion in MAGALAS Tools</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>

            {showPrompt && (
              <div className="mshow__promptdrawer">
                <div className="mshow__promptbar">
                  <span>
                    {featured.author} · Complete Prompt (
                    {featured.prompt.length.toLocaleString()} chars)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(featured)}
                  >
                    {copiedSlug === featured.slug ? "Copied ✓" : "Copy All"}
                  </button>
                </div>
                <pre className="mshow__pre">{featured.prompt}</pre>
              </div>
            )}
          </div>
        </section>

        {/* Bottom Clean Visual Gallery Grid (2-col mobile / 3-col desktop, zero clutter) */}
        <section
          className="mshow__elements"
          aria-labelledby="elements-grid-title"
        >
          <div className="mshow__elhead">
            <h2 id="elements-grid-title">All Live Websites</h2>
            <span>
              {WEBSITE_PROMPTS.length} Live Builds · All Created by MAGALAS
            </span>
          </div>

          <div className="vgallery__grid">
            {WEBSITE_PROMPTS.map((item, idx) => (
              <LiveWebsiteCard
                key={item.slug}
                item={item}
                copied={copiedSlug === item.slug}
                selected={item.slug === featured.slug}
                tall={idx % 2 === 1}
                onCopy={handleCopyPrompt}
                onSelect={(picked) => {
                  setSelectedSlug(picked.slug);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            ))}
          </div>
        </section>
      </div>

      {toastMsg && (
        <div className="wexp-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
