"use client";
import { copyText } from "@/lib/copy";

import { useEffect, useRef, useState } from "react";
import {
  EASING_CURVES,
  OTHER_TOOLS_CATALOG,
  TOOL_TEXT_ANIMATIONS,
  generateTextAnimationPrompt,
  type AnimationPromptConfig,
  type OtherToolEntry,
  type TextAnimationToolItem,
} from "@/lib/tools-catalog";
import DotGridWarpDemo from "./DotGridWarpDemo";

function MiniAnimatedPreview({
  item,
  active,
  onClick,
}: {
  item: TextAnimationToolItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`tlw-mcard${active ? " is-active" : ""}`}
      onClick={onClick}
    >
      <div className="tlw-mcard__stage" aria-hidden="true">
        <span className={`tlw-mcard__sample tlw-mcard__sample--${item.id}`}>
          Design in
          <br />
          motion
        </span>
      </div>
      <div className="tlw-mcard__foot">
        <strong>{item.name}</strong>
        <span>{item.badge}</span>
      </div>
    </button>
  );
}

export default function ToolsLabPage() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(TOOL_TEXT_ANIMATIONS[0].id);
  const [inspectorTab, setInspectorTab] = useState<"customize" | "howto">(
    "customize",
  );
  const [previewSize, setPreviewSize] = useState<"desktop" | "mobile">(
    "desktop",
  );
  const [autoLoop, setAutoLoop] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [favIds, setFavIds] = useState<string[]>([]);

  // Active Other Tool modal for inspecting & customizing tool prompts
  const [activeOtherTool, setActiveOtherTool] = useState<OtherToolEntry | null>(
    null,
  );
  const [copiedOtherId, setCopiedOtherId] = useState<string | null>(null);

  const selectedTool =
    TOOL_TEXT_ANIMATIONS.find((t) => t.id === selectedId) ??
    TOOL_TEXT_ANIMATIONS[0];

  const [config, setConfig] = useState<AnimationPromptConfig>({
    ...TOOL_TEXT_ANIMATIONS[0].defaults,
    includeGsap: true,
    includeCss: true,
    mobileFirst: true,
    headline: "Websites for your business.",
  });

  const headlineStageRef = useRef<HTMLDivElement>(null);

  const handleSelectTool = (tool: TextAnimationToolItem) => {
    setSelectedId(tool.id);
    setConfig((prev) => ({
      ...prev,
      ...tool.defaults,
    }));
    setReplayKey((k) => k + 1);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tool = TOOL_TEXT_ANIMATIONS.find((t) => t.id === params.get("anim"));
    if (!tool) return;
    const limit = (name: string, fallback: number) =>
      params.has(name) && Number.isFinite(Number(params.get(name)))
        ? Math.max(0, Math.min(3, Number(params.get(name))))
        : fallback;
    setSelectedId(tool.id);
    setConfig((old) => ({
      ...old,
      ...tool.defaults,
      duration: Math.max(0.12, limit("dur", tool.defaults.duration)),
      delay: limit("delay", tool.defaults.delay),
      headline: params.get("text")?.slice(0, 80) || old.headline,
    }));
  }, []);
  // Run Web Animations API live choreography whenever tool, sliders, headline or replay changes
  useEffect(() => {
    const container = headlineStageRef.current;
    if (
      !container ||
      (matchMedia("(prefers-reduced-motion: reduce)").matches &&
        replayKey === 0)
    )
      return;
    const words = Array.from(
      container.querySelectorAll<HTMLElement>(".tlw-anim-word"),
    );
    const curve = EASING_CURVES[config.easing];
    const frames = selectedTool.keyframes(config.distance);

    const anims: Animation[] = [];
    words.forEach((wordEl, idx) => {
      const anim = wordEl.animate(frames, {
        duration: Math.max(120, config.duration * 1000),
        delay: Math.max(0, (config.delay + idx * config.stagger) * 1000),
        easing: curve,
        fill: "both",
      });
      anims.push(anim);
    });

    return () => {
      anims.forEach((a) => a.cancel());
    };
  }, [selectedTool, config, replayKey]);

  // Automatic continuous replay loop so the live preview moves automatically
  useEffect(() => {
    if (!autoLoop) return;
    const totalMs = Math.max(
      2400,
      Math.round(
        (config.delay + config.duration + config.stagger * 5 + 1.6) * 1000,
      ),
    );
    const id = window.setInterval(() => {
      setReplayKey((k) => k + 1);
    }, totalMs);
    return () => window.clearInterval(id);
  }, [autoLoop, config.delay, config.duration, config.stagger]);

  const filteredTools = TOOL_TEXT_ANIMATIONS.filter((t) =>
    `${t.name} ${t.badge} ${t.summary}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const copyPrompt = async () => {
    const fullPrompt = generateTextAnimationPrompt(selectedTool, config);
    if (!(await copyText(fullPrompt))) return;
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 2200);
  };

  const copyPresetLink = async () => {
    const url = `${window.location.origin}/tools?anim=${selectedTool.id}&dur=${config.duration}&delay=${config.delay}&text=${encodeURIComponent(config.headline)}#text-editor`;
    if (!(await copyText(url))) return;
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const toggleFavorite = () => {
    setFavIds((prev) =>
      prev.includes(selectedTool.id)
        ? prev.filter((id) => id !== selectedTool.id)
        : [...prev, selectedTool.id],
    );
  };

  const copyOtherPrompt = async (tool: OtherToolEntry) => {
    if (!(await copyText(tool.prompt))) return;
    setCopiedOtherId(tool.id);
    window.setTimeout(() => {
      setCopiedOtherId((curr) => (curr === tool.id ? null : curr));
    }, 2000);
  };

  const isFav = favIds.includes(selectedTool.id);
  const words = (config.headline.trim() || "Websites for your business.").split(
    /\s+/,
  );

  return (
    <div className="tlw section--dark">
      <div className="container tlw-wrap">
        {/* Top Studio Heading */}
        <header className="tlw-header">
          <div>
            <p className="eyebrow">ADVANCED EDITOR</p>
            <h2 className="tlw-title">Text animation</h2>
          </div>
          <div className="tlw-header__meta">
            <span className="tlw-pill">Created by MAGALAS</span>
            <span className="tlw-pill tlw-pill--lime">
              Customize &amp; Copy Free Prompt
            </span>
          </div>
        </header>

        {/* 3-Column Studio Workbench (matching getlayers video 1:1) */}
        <div className="tlw-workbench">
          {/* LEFT: Animated Preset Library */}
          <aside className="tlw-left" aria-label="Animation presets">
            <div className="tlw-searchwrap">
              <input
                type="search"
                className="tlw-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search animations..."
                aria-label="Search text animations"
              />
            </div>

            <div className="tlw-mgrid">
              {filteredTools.map((tool) => (
                <MiniAnimatedPreview
                  key={tool.id}
                  item={tool}
                  active={tool.id === selectedTool.id}
                  onClick={() => handleSelectTool(tool)}
                />
              ))}
            </div>
          </aside>

          {/* CENTER: Live Website Preview Frame */}
          <div className="tlw-center">
            <div className="tlw-stage-bar">
              <div className="tlw-stage-bar__left">
                <span className="tlw-badge">{selectedTool.name}</span>
                <input
                  type="text"
                  className="tlw-phrase-input"
                  value={config.headline}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, headline: e.target.value }))
                  }
                  placeholder="Edit live headline text..."
                  aria-label="Live preview headline text"
                />
              </div>
              <div className="tlw-stage-bar__btns">
                <button
                  type="button"
                  className="tlw-mini-btn"
                  aria-pressed={previewSize === "desktop"}
                  onClick={() => setPreviewSize("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className="tlw-mini-btn"
                  aria-pressed={previewSize === "mobile"}
                  onClick={() => setPreviewSize("mobile")}
                >
                  Phone
                </button>
                <button
                  type="button"
                  className="tlw-mini-btn"
                  aria-pressed={autoLoop}
                  onClick={() => setAutoLoop((v) => !v)}
                >
                  {autoLoop ? "Auto: ON" : "Auto: OFF"}
                </button>
                <button
                  type="button"
                  className="tlw-mini-btn tlw-mini-btn--lime"
                  onClick={() => setReplayKey((k) => k + 1)}
                >
                  ↻ Replay
                </button>
              </div>
            </div>

            <div className={`tlw-viewport tlw-viewport--${previewSize}`}>
              <div className="tlw-mock">
                {/* Embedded Dark Architectural Mock Site Hero matching video center */}
                <div className="tlw-mock__nav">
                  <span>MAGALAS</span>
                  <div className="tlw-mock__dots">
                    <span>Overview</span>
                    <span>Systems</span>
                    <span>Contact</span>
                  </div>
                </div>

                <div className="tlw-mock__hero">
                  <div ref={headlineStageRef} className="tlw-mock__h1">
                    {words.map((word, idx) => (
                      <span
                        key={`${selectedTool.id}-${idx}`}
                        className="tlw-word-mask"
                      >
                        <span className="tlw-anim-word">{word}</span>
                      </span>
                    ))}
                  </div>
                  <p className="tlw-mock__sub">
                    Preset: <strong>{selectedTool.name}</strong> · Delay{" "}
                    {config.delay.toFixed(2)}s · Duration{" "}
                    {config.duration.toFixed(2)}s
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Customize & Timing Inspector (matching video right column) */}
          <aside
            className="tlw-right"
            aria-label="Customize animation parameters"
          >
            <div className="tlw-rtabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={inspectorTab === "customize"}
                className={inspectorTab === "customize" ? "is-active" : ""}
                onClick={() => setInspectorTab("customize")}
              >
                Customize
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inspectorTab === "howto"}
                className={inspectorTab === "howto" ? "is-active" : ""}
                onClick={() => setInspectorTab("howto")}
              >
                How to use
              </button>
            </div>

            {inspectorTab === "customize" ? (
              <div className="tlw-controls">
                <div className="tlw-group">
                  <div className="tlw-group__title">
                    <span>Timing</span>
                    <button
                      type="button"
                      className="tlw-replay-link"
                      onClick={() => setReplayKey((k) => k + 1)}
                    >
                      Replay ↻
                    </button>
                  </div>

                  <label className="tlw-slider">
                    <div className="tlw-slider__top">
                      <span>Delay</span>
                      <span>{config.delay.toFixed(2)}s</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1.5}
                      step={0.05}
                      value={config.delay}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          delay: parseFloat(e.target.value),
                        }))
                      }
                    />
                  </label>
                </div>

                <div className="tlw-group">
                  <div className="tlw-group__title">
                    <span>Animation</span>
                  </div>

                  <label className="tlw-slider">
                    <div className="tlw-slider__top">
                      <span>Duration</span>
                      <span>{config.duration.toFixed(2)}s</span>
                    </div>
                    <input
                      type="range"
                      min={0.25}
                      max={2.0}
                      step={0.05}
                      value={config.duration}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          duration: parseFloat(e.target.value),
                        }))
                      }
                    />
                  </label>

                  <label className="tlw-slider">
                    <div className="tlw-slider__top">
                      <span>Distance</span>
                      <span>{config.distance}px</span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={72}
                      step={2}
                      value={config.distance}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          distance: parseInt(e.target.value, 10),
                        }))
                      }
                    />
                  </label>

                  <label className="tlw-slider">
                    <div className="tlw-slider__top">
                      <span>Stagger</span>
                      <span>{config.stagger.toFixed(2)}s</span>
                    </div>
                    <input
                      type="range"
                      min={0.02}
                      max={0.2}
                      step={0.01}
                      value={config.stagger}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          stagger: parseFloat(e.target.value),
                        }))
                      }
                    />
                  </label>

                  <div className="tlw-eases">
                    {(["ease-out", "expo", "smooth", "spring"] as const).map(
                      (ease) => (
                        <button
                          key={ease}
                          type="button"
                          className={`tlw-easebtn${
                            config.easing === ease ? " is-active" : ""
                          }`}
                          onClick={() =>
                            setConfig((p) => ({ ...p, easing: ease }))
                          }
                        >
                          {ease}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="tlw-group">
                  <div className="tlw-group__title">
                    <span>Prompt options</span>
                  </div>
                  <label className="tlw-toggle">
                    <input
                      type="checkbox"
                      checked={config.includeGsap}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          includeGsap: e.target.checked,
                        }))
                      }
                    />
                    <span>Include GSAP implementation</span>
                  </label>
                  <label className="tlw-toggle">
                    <input
                      type="checkbox"
                      checked={config.includeCss}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          includeCss: e.target.checked,
                        }))
                      }
                    />
                    <span>Include native WAAPI / CSS fallback</span>
                  </label>
                  <label className="tlw-toggle">
                    <input
                      type="checkbox"
                      checked={config.mobileFirst}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          mobileFirst: e.target.checked,
                        }))
                      }
                    />
                    <span>Mobile-first responsive rules</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="tlw-howto">
                <p>
                  <strong>1. Pick &amp; customize:</strong> Select an animation
                  preset on the left and tune Delay, Duration, Distance &amp;
                  Stagger until the live hero preview feels exact.
                </p>
                <p>
                  <strong>2. Copy your tailored prompt:</strong> Click{" "}
                  <em>Copy prompt</em> below. Your prompt automatically locks in
                  every timing value and easing curve you chose.
                </p>
                <p>
                  <strong>3. Paste into any AI builder:</strong> Works cleanly
                  in Cursor, Claude, ChatGPT or Antigravity to generate the
                  exact component in seconds.
                </p>
              </div>
            )}

            {/* Inspector Footer Dock */}
            <div className="tlw-rdock">
              <div className="tlw-rdock__row">
                <button
                  type="button"
                  className={`tlw-rdock__sec${isFav ? " is-fav" : ""}`}
                  onClick={toggleFavorite}
                >
                  {isFav ? "♥ Saved" : "♡ Add to favorites"}
                </button>
                <button
                  type="button"
                  className="tlw-rdock__sec"
                  onClick={copyPresetLink}
                >
                  {copiedLink ? "✓ Link copied" : "</> Copy link"}
                </button>
              </div>
              <button
                type="button"
                className="tlw-copyprompt"
                onClick={copyPrompt}
              >
                {copiedPrompt
                  ? "✓ Prompt copied to clipboard"
                  : "❐ Copy prompt"}
              </button>
            </div>
          </aside>
        </div>

        {/* Bottom Section: "Other tools" 4-column studio cards (matching video 00:01–00:08) */}
        <section className="tlw-others" aria-labelledby="other-tools-title">
          <div className="tlw-others__head">
            <h2 id="other-tools-title" className="tlw-others__title">
              Other tools
            </h2>
            <p className="tlw-others__sub">
              Interactive motion utilities &amp; visual prompts — customize any
              module and copy into your project.
            </p>
          </div>

          <div className="tlw-others__grid">
            {OTHER_TOOLS_CATALOG.map((tool) => (
              <article key={tool.id} className="tlw-ocard">
                <div
                  className={`tlw-ocard__thumb tlw-ocard__thumb--${tool.previewType}`}
                  onClick={() => setActiveOtherTool(tool)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveOtherTool(tool);
                    }
                  }}
                >
                  <div className="tlw-ocard__art" aria-hidden="true">
                    {tool.previewType === "cursors" && (
                      <div className="art-cursor" />
                    )}
                    {tool.previewType === "ascii" && (
                      <pre className="art-ascii">
                        {`#M@G4L@S\n::..::+=\n@@#B%W**`}
                      </pre>
                    )}
                    {tool.previewType === "particles" && (
                      <div className="art-particles" />
                    )}
                    {tool.previewType === "dotwarp" && (
                      <div className="art-dots" />
                    )}
                    {tool.previewType === "shader" && (
                      <div className="art-shader" />
                    )}
                    {tool.previewType === "orbit" && (
                      <div className="art-orbit" />
                    )}
                    {tool.previewType === "refract" && (
                      <div className="art-refract" />
                    )}
                    {tool.previewType === "liquid" && (
                      <div className="art-liquid" />
                    )}
                  </div>
                  <span className="tlw-ocard__tag">{tool.tag}</span>
                </div>

                <div className="tlw-ocard__body">
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <div className="tlw-ocard__actions">
                    <button
                      type="button"
                      className="tlw-ocard__btn tlw-ocard__btn--lime"
                      onClick={() => copyOtherPrompt(tool)}
                    >
                      {copiedOtherId === tool.id ? "Copied ✓" : "Copy prompt"}
                    </button>
                    <button
                      type="button"
                      className="tlw-ocard__btn"
                      onClick={() => setActiveOtherTool(tool)}
                    >
                      Open Studio ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Tool Drawer / Modal when opening an "Other tools" module */}
      {activeOtherTool && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeOtherTool.title}
          onClick={() => setActiveOtherTool(null)}
        >
          <div className="tlw-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tlw-modal__head">
              <div>
                <span className="tlw-badge">{activeOtherTool.tag}</span>
                <h3>{activeOtherTool.title}</h3>
              </div>
              <button
                type="button"
                className="tlw-mini-btn"
                onClick={() => setActiveOtherTool(null)}
              >
                Close ✕
              </button>
            </div>

            {activeOtherTool.id === "dot-grid-warp" ? (
              <DotGridWarpDemo />
            ) : (
              <div className="tlw-modal__promptbox">
                <p>{activeOtherTool.desc}</p>
                <pre>{activeOtherTool.prompt}</pre>
              </div>
            )}

            <div className="tlw-modal__foot">
              <button
                type="button"
                className="tlw-copyprompt"
                style={{ width: "auto", paddingInline: 28 }}
                onClick={() => copyOtherPrompt(activeOtherTool)}
              >
                {copiedOtherId === activeOtherTool.id
                  ? "✓ Prompt copied"
                  : "❐ Copy prompt"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
