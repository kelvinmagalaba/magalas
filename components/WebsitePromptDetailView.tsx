"use client";

import { useState } from "react";
import Link from "next/link";
import type { WebsitePromptEntry } from "@/lib/website-prompts";

export default function WebsitePromptDetailView({
  entry,
}: {
  entry: WebsitePromptEntry;
}) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div className="mshow section--dark">
      <div className="container">
        <div className="mshow__framewrap">
          <div className={`mshow__frame mshow__frame--${viewport}`}>
            <Link
              href="/websites"
              className="mshow__back"
              aria-label="Back to Websites gallery"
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
                href={entry.demoUrl}
                target="_blank"
                rel="noopener"
                className="mshow__ext"
              >
                Open ↗
              </a>
            </div>

            <iframe
              src={entry.demoUrl}
              title={entry.title}
              className="mshow__iframe"
            />
          </div>
        </div>

        <div className="mshow__info" style={{ marginTop: 22 }}>
          <div className="mshow__infocol">
            <p className="mshow__author">{entry.author}</p>
            <h1 className="mshow__title">{entry.title}</h1>
            <p className="mshow__cat">{entry.category} · {entry.summary}</p>

            <div className="mshow__pillgroup">
              <button
                type="button"
                className="mshow__pillmain"
                onClick={handleCopy}
              >
                {copied ? "✓ Prompt copied" : "❐ Copy prompt"}
              </button>
              <a
                href={entry.demoUrl}
                target="_blank"
                rel="noopener"
                className="mshow__pilldrop"
                aria-label="Open fullscreen"
              >
                ↗
              </a>
            </div>
          </div>

          <div className="mshow__promptdrawer">
            <div className="mshow__promptbar">
              <span>
                {entry.author} · Verbatim Prompt ({entry.prompt.length.toLocaleString()} chars)
              </span>
              <button type="button" onClick={handleCopy}>
                {copied ? "Copied ✓" : "Copy All"}
              </button>
            </div>
            <pre className="mshow__pre">{entry.prompt}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
