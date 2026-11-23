"use client";

import { useState } from "react";
import Link from "next/link";
import {
  INSPIRATION_HEROES,
  INSPIRATION_UI_WALL,
} from "@/lib/data";
import { Arrow } from "./ui";

type VaultTab = "Typography" | "Heroes" | "UI Wall";

export default function InspirationGalleryPage() {
  const [tab, setTab] = useState<VaultTab>("Typography");
  const [fontChoice, setFontChoice] = useState<"display" | "body">("display");
  const [surfaceDark, setSurfaceDark] = useState(false);
  const [weight, setWeight] = useState<400 | 600 | 700 | 800>(600);
  const [copiedTokens, setCopiedTokens] = useState(false);

  const [heroIdx, setHeroIdx] = useState(0);
  const [uiIdx, setUiIdx] = useState(0);
  const [copiedHero, setCopiedHero] = useState(false);

  const activeHero = INSPIRATION_HEROES[heroIdx] ?? INSPIRATION_HEROES[0];
  const activeUi = INSPIRATION_UI_WALL[uiIdx] ?? INSPIRATION_UI_WALL[0];

  const copyTokens = async () => {
    const snippet = `--font-display: "Manrope", sans-serif;\n--font-body: "Inter", sans-serif;\n--ink: #172923;\n--ivory: #F5F4EF;\n--lime: #B9E769;`;
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      // ignore
    }
    setCopiedTokens(true);
    window.setTimeout(() => setCopiedTokens(false), 2000);
  };

  const copyPrompt = async (txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      // ignore
    }
    setCopiedHero(true);
    window.setTimeout(() => setCopiedHero(false), 2000);
  };

  return (
    <div className="cpage cpage--light">
      <div className="container">
        <header className="chead">
          <div>
            <p className="eyebrow">Design Vault · Interactive Direction</p>
            <h1 className="chead__title">Typography, hero compositions &amp; UI patterns.</h1>
          </div>
          <div className="filters filters--rail" role="tablist" aria-label="Inspiration collections">
            {(["Typography", "Heroes", "UI Wall"] as VaultTab[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={tab === item}
                aria-pressed={tab === item}
                className="chip"
                onClick={() => setTab(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        {/* Tab 1: Typography Specimen */}
        {tab === "Typography" && (
          <div className="clab" role="tabpanel" aria-label="Typography Specimen">
            <div className={`ispec${surfaceDark ? " ispec--dark" : ""}`}>
              <div className="ispec__controls">
                <div className="ispec__group">
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={fontChoice === "display"}
                    onClick={() => setFontChoice("display")}
                  >
                    Manrope
                  </button>
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={fontChoice === "body"}
                    onClick={() => setFontChoice("body")}
                  >
                    Inter
                  </button>
                </div>

                <div className="ispec__group">
                  {([400, 600, 700, 800] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      className="chip"
                      aria-pressed={weight === w}
                      onClick={() => setWeight(w)}
                    >
                      {w}
                    </button>
                  ))}
                </div>

                <div className="ispec__group">
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={surfaceDark}
                    onClick={() => setSurfaceDark((v) => !v)}
                  >
                    {surfaceDark ? "Ivory Mode" : "Ink Mode"}
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={copyTokens}
                  >
                    {copiedTokens ? "Copied ✓" : "Copy Tokens"}
                  </button>
                </div>
              </div>

              <div className="ispec__stage">
                <p className="ispec__kicker">
                  {fontChoice === "display" ? "Manrope" : "Inter"} · Weight {weight} ·{" "}
                  {surfaceDark ? "#172923 Forest Ink" : "#F5F4EF Warm Ivory"}
                </p>
                <p
                  className="ispec__headline"
                  style={{
                    fontFamily:
                      fontChoice === "display"
                        ? "var(--font-display)"
                        : "var(--font-body)",
                    fontWeight: weight,
                  }}
                >
                  Digital systems shaped around clarity, speed and permanence.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Hero Architecture Explorer */}
        {tab === "Heroes" && (
          <div className="cwork" role="tabpanel" aria-label="Hero Compositions">
            <div className="crail">
              {INSPIRATION_HEROES.map((h, i) => (
                <button
                  key={h.id}
                  type="button"
                  className={`crail__item${i === heroIdx ? " is-active" : ""}`}
                  onClick={() => {
                    setHeroIdx(i);
                    setCopiedHero(false);
                  }}
                >
                  <span className="crail__num">0{i + 1}</span>
                  <span className="crail__txt">
                    <strong>{h.title}</strong>
                    <small>{h.styleTag}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="cpanel">
              <div className="cpanel__top">
                <div className="cpanel__media">
                  <img src={activeHero.image} alt={activeHero.title} />
                  <span className="cpanel__badge">{activeHero.styleTag}</span>
                </div>
                <div className="cpanel__info">
                  <p className="eyebrow">{activeHero.paletteSpec}</p>
                  <h2 className="cpanel__h2">{activeHero.headline}</h2>
                  <p className="cpanel__lead">{activeHero.subline}</p>
                  <div className="cpanel__box">
                    <span>LAYOUT SPEC</span>
                    <p>{activeHero.layoutSpec}</p>
                  </div>
                  <div className="cpanel__box">
                    <span>PROMPT DIRECTION</span>
                    <p>{activeHero.prompt}</p>
                  </div>
                  <div className="cpanel__cta">
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => copyPrompt(activeHero.prompt)}
                    >
                      {copiedHero ? "Copied Prompt ✓" : "Copy Layout Prompt"}
                    </button>
                    <Link href="/start" className="btn btn--outline btn--sm">
                      Request Similar <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Interactive UI Wall */}
        {tab === "UI Wall" && (
          <div className="cwork" role="tabpanel" aria-label="UI Component Patterns">
            <div className="crail">
              {INSPIRATION_UI_WALL.map((tile, i) => (
                <button
                  key={tile.id}
                  type="button"
                  className={`crail__item${i === uiIdx ? " is-active" : ""}`}
                  onClick={() => setUiIdx(i)}
                >
                  <span className="crail__num">0{i + 1}</span>
                  <span className="crail__txt">
                    <strong>{tile.title}</strong>
                    <small>{tile.tag}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="cpanel">
              <div className="cpanel__top">
                <div className="cpanel__media">
                  <img src={activeUi.image} alt={activeUi.title} />
                  <span className="cpanel__badge">{activeUi.metric}</span>
                </div>
                <div className="cpanel__info">
                  <p className="eyebrow">{activeUi.tag}</p>
                  <h2 className="cpanel__h2">{activeUi.title}</h2>
                  <p className="cpanel__lead">{activeUi.note}</p>
                  <div className="cpanel__cta">
                    <Link href="/websites" className="btn btn--primary btn--sm">
                      View Live Websites <Arrow />
                    </Link>
                    <Link href="/start" className="btn btn--outline btn--sm">
                      Commission UI
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
