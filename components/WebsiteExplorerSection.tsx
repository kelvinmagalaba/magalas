"use client";

import { useState } from "react";
import Link from "next/link";
import {
  WEBSITE_PROMPTS,
  type WebsitePromptEntry,
} from "@/lib/website-prompts";
import LiveWebsiteCard, { CARD_META } from "./LiveWebsiteCard";
import { Arrow, Lines } from "./ui";

export default function WebsiteExplorerSection({
  hideHeader = false,
}: {
  showAll?: boolean;
  hideHeader?: boolean;
}) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const items = WEBSITE_PROMPTS.slice(0, 6);

  const handleCopyPrompt = async (item: WebsitePromptEntry) => {
    try {
      await navigator.clipboard.writeText(item.prompt);
    } catch {
      const area = document.createElement("textarea");
      area.value = item.prompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    const shortName = CARD_META[item.slug]?.shortTitle ?? item.title;
    setCopiedSlug(item.slug);
    setToastMsg(`Copied prompt for "${shortName}" ✓`);
    window.setTimeout(() => {
      setCopiedSlug((curr) => (curr === item.slug ? null : curr));
    }, 2200);
    window.setTimeout(() => {
      setToastMsg((curr) =>
        curr === `Copied prompt for "${shortName}" ✓` ? null : curr
      );
    }, 2600);
  };

  return (
    <section
      id="websites"
      className="section section--dark vgallery"
      aria-labelledby={hideHeader ? undefined : "web-explorer-title"}
    >
      <div className="vgallery__wrap">
        {!hideHeader && (
          <div className="vgallery__head">
            <div>
              <p className="eyebrow vgallery__eyebrow">
                Created by MAGALAS · {items.length} Live Builds
              </p>
              <h2 id="web-explorer-title" className="h2 vgallery__title">
                <Lines
                  lines={[
                    "Websites in",
                    <span key="m">
                      full <em className="serif-accent">motion.</em>
                    </span>,
                  ]}
                />
              </h2>
            </div>

            <Link href="/websites" className="btn btn--outline btn--sm">
              All {WEBSITE_PROMPTS.length} Websites <Arrow />
            </Link>
          </div>
        )}

        {/* Clean 6-Website Visual Gallery Grid — Zero Card Clutter, Auto-Moving Live Previews */}
        <div className="vgallery__grid">
          {items.map((item, idx) => (
            <LiveWebsiteCard
              key={item.slug}
              item={item}
              copied={copiedSlug === item.slug}
              tall={idx % 2 === 1}
              onCopy={handleCopyPrompt}
            />
          ))}
        </div>
      </div>

      {toastMsg && (
        <div className="wexp-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </section>
  );
}
