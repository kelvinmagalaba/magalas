"use client";

import { useState } from "react";
import Link from "next/link";
import { TEXT_ANIM_PRESETS, type TextAnimPreset } from "@/lib/data";
import DotGridWarpDemo from "./DotGridWarpDemo";
import { Arrow, Lines } from "./ui";

const SPECIMEN_PHRASES = [
  "We turn ideas into digital experiences.",
  "Technology designed around your business.",
  "Motion crafted with clarity and intent.",
];

export default function CreativeToolsSection({
  hideHeader = false,
}: {
  hideHeader?: boolean;
} = {}) {
  const [activePreset, setActivePreset] = useState<TextAnimPreset>(
    TEXT_ANIM_PRESETS[0]
  );
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [playKey, setPlayKey] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  const phrase = SPECIMEN_PHRASES[phraseIdx];
  const words = phrase.split(" ");
  const chars = phrase.split("");

  const selectPreset = (preset: TextAnimPreset) => {
    setActivePreset(preset);
    setPlayKey((k) => k + 1);
  };

  const copyGsapCode = async () => {
    try {
      await navigator.clipboard.writeText(activePreset.code);
    } catch {
      // ignore
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section
      id="tools"
      className="section section--tint"
      aria-labelledby={hideHeader ? undefined : "tools-title"}
    >
      <div className="container">
        {!hideHeader && (
          <div className="shead">
            <div>
              <p className="eyebrow" data-reveal="">
                Creative Playground &amp; Tools
              </p>
              <h2
                id="tools-title"
                className="h2 shead__title"
                data-reveal-lines=""
              >
                <Lines
                  lines={[
                    "Motion. Interaction.",
                    <span key="e">
                      <em className="serif-accent">Experimentation.</em>
                    </span>,
                  ]}
                />
              </h2>
            </div>
            <p className="lead muted shead__aside" data-reveal="">
              Test typography choreography and pointer-field cursor physics.
            </p>
          </div>
        )}

        {/* Focused 2-Demo Playground (No cluttered list of all tools on homepage) */}
        <div className="tplay">
          {/* Demo 01: Typography Playground */}
          <div className="tplay-stage" data-reveal="">
            <div className="tplay-stage__header">
              <div>
                <span className="eyebrow">
                  Interactive Demo · Typography Playground
                </span>
                <p className="tplay-stage__sub">
                  {activePreset.name} — {activePreset.tagline}
                </p>
              </div>
              <div className="tplay-stage__controls">
                <button
                  type="button"
                  className="chip"
                  onClick={() =>
                    setPhraseIdx((i) => (i + 1) % SPECIMEN_PHRASES.length)
                  }
                >
                  Switch Phrase ↻
                </button>
                <button
                  type="button"
                  className="chip"
                  onClick={() => setPlayKey((k) => k + 1)}
                >
                  Replay ▶
                </button>
              </div>
            </div>

            <div className="tplay-canvas">
              <div
                key={`${activePreset.id}-${playKey}-${phraseIdx}`}
                className={`tplay-specimen tplay-specimen--${activePreset.id}`}
              >
                {activePreset.id === "typewriter"
                  ? chars.map((ch, idx) => (
                      <span
                        key={idx}
                        className="tplay-char"
                        style={{ animationDelay: `${idx * 32}ms` }}
                      >
                        {ch === " " ? "\u00A0" : ch}
                      </span>
                    ))
                  : words.map((w, idx) => (
                      <span key={idx} className="tplay-word-mask">
                        <span
                          className="tplay-word"
                          style={{ animationDelay: `${idx * 90}ms` }}
                        >
                          {w}
                        </span>
                      </span>
                    ))}
                {activePreset.id === "typewriter" && (
                  <span className="tplay-caret" aria-hidden="true" />
                )}
              </div>

              <div className="tplay-telemetry">
                <span>Timing: {activePreset.timing}</span>
                <span>Easing: {activePreset.easing}</span>
              </div>
            </div>

            <div
              className="tplay-presets"
              role="group"
              aria-label="Choose text animation style"
            >
              {TEXT_ANIM_PRESETS.slice(0, 4).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`tplay-preset${
                    activePreset.id === preset.id ? " is-active" : ""
                  }`}
                  onClick={() => selectPreset(preset)}
                >
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>

            <div className="tplay-code">
              <code>{activePreset.code}</code>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={copyGsapCode}
              >
                {copiedCode ? "GSAP Copied ✓" : "Copy GSAP Code"}
              </button>
            </div>
          </div>

          {/* Demo 02: Interactive Dot Grid Warp Field */}
          <div data-reveal="">
            <DotGridWarpDemo />
          </div>
        </div>

        <div className="flex-between mt-l" data-reveal="">
          <p className="muted">
            Discover more motion experiments, shaders and creative utilities in
            the full playground.
          </p>
          <Link href="/tools" className="btn btn--primary">
            Explore the Playground <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
