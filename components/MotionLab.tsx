"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "./LanguageContext";
import Link from "next/link";
import { lab, labUrl } from "@/lib/studio";
import { ArrowUpRight } from "./ui";
import { copyText } from "@/lib/copy";
import { TOOL_TEXT_ANIMATIONS } from "@/lib/tools-catalog";

const colors = ["#172923", "#F5F4EF", "#B9E769", "#69766F"];
function lum(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((n) => parseInt(hex.slice(n, n + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}
const examples = [1, 3, 5, 6, 0, 9];
const styleNames = [
  "Rise & Settle",
  "Blur In",
  "Flip In",
  "Pop Scale",
  "Slide In",
  "Drop In",
];
function Lettering({ text, index }: { text: string; index: number }) {
  const container = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const preset = TOOL_TEXT_ANIMATIONS[examples[index]];
    const el = container.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = [...el.children].map((letter, i) =>
      letter.animate(preset.keyframes(48), {
        duration: 900,
        delay: i * 60,
        easing: preset.easingCurve,
        fill: "both",
      }),
    );
    return () => animations.forEach((a) => a.cancel());
  }, [index, text]);
  return (
    <span className="mx-letters" ref={container} aria-label={text}>
      {[...text].map((l, i) => (
        <span aria-hidden="true" key={i}>
          {l === " " ? "\u00a0" : l}
        </span>
      ))}
    </span>
  );
}

export function MotionLab({
  initial = "text",
  full = false,
}: {
  initial?: string;
  full?: boolean;
}) {
  const [id, pick] = useState(initial);
  const [preset, animate] = useState(0);
  const [phrase, write] = useState("Motion.");
  const [power, tune] = useState(45);
  const [asset, setAsset] = useState<{ kind: string; url: string } | null>(
    null,
  );
  const [notice, setNotice] = useState("");
  const local = asset?.kind === id ? asset.url : "";
  // User files stay in this browser. SVG is only decoded as an image, never inserted as markup.
  useEffect(
    () => () => {
      if (asset) URL.revokeObjectURL(asset.url);
    },
    [asset],
  );
  const readAsset = async (file?: File) => {
    if (!file) return;
    setNotice("");
    const supported =
      id === "depth"
        ? file.type === "image/svg+xml"
        : ["image/png", "image/jpeg", "image/webp"].includes(file.type);
    if (!supported || file.size > 8 * 1024 * 1024) {
      setNotice("Choose a supported image under 8 MB.");
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const sample = new window.Image();
      sample.src = url;
      await sample.decode();
      setAsset({ url, kind: id });
    } catch {
      URL.revokeObjectURL(url);
      setNotice("Could not open this file. Try a different image.");
    }
  };
  const [cycle, replay] = useState(0);
  const [a, ink] = useState(colors[2]),
    [b, bg] = useState(colors[0]);
  const [copied, confirm] = useState(false);
  const sw = useLanguage().lang === "sw";
  const frame = useRef<HTMLDivElement>(null);
  const [, name, info] = lab.find((t) => t[0] === id) || lab[0];
  const [high, low] = [lum(a), lum(b)].sort((x, y) => y - x);
  const contrast = ((high + 0.05) / (low + 0.05)).toFixed(2);
  useEffect(() => {
    pick(initial);
    if (!full) return;
    const params = new URLSearchParams(location.search);
    const option = examples.findIndex(
      (n) => TOOL_TEXT_ANIMATIONS[n].id === params.get("anim"),
    );
    if (option >= 0) animate(option);
    if (params.get("text")) write(params.get("text")!.slice(0, 18));
    if (params.has("power"))
      tune(Math.max(1, Math.min(100, Number(params.get("power")) || 45)));
    if (colors.includes(params.get("fg") || "")) ink(params.get("fg")!);
    if (colors.includes(params.get("bg") || "")) bg(params.get("bg")!);
  }, [initial, full]);
  useEffect(() => {
    const el = frame.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-running", entry.isIntersecting);
        if (entry.isIntersecting) replay((c) => c + 1);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => confirm(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  const title = phrase || "Motion.";
  const prompt =
    id === "utilities"
      ? "color: " + a + "; background-color: " + b + ";"
      : "Build a responsive " +
        name +
        " interaction. " +
        info +
        " " +
        (id === "text"
          ? "Animate “" +
            title +
            "” with " +
            styleNames[preset] +
            ", a 60ms stagger and 900ms timing."
          : "Set effect intensity to " + power + "%.") +
        " Use #172923 and #B9E769. Respect prefers-reduced-motion and provide keyboard and touch controls.";
  return (
    <div className={"mx-lab" + (full ? " mx-lab-full" : "")}>
      <div className="mx-labmain">
        <div
          className={"mx-stage mx-fx-" + id}
          ref={frame}
          style={
            {
              "--amount": power,
              "--letters": Math.min(19, 143 / title.length),
              ...(id === "utilities" ? { background: b, color: a } : {}),
            } as CSSProperties
          }
          onPointerMove={(e) => {
            if (!["cursor", "particles", "visual"].includes(id)) return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px");
            e.currentTarget.style.setProperty("--y", e.clientY - r.top + "px");
          }}
        >
          <div className="mx-effect" key={id + "-" + cycle}>
            {id === "text" && <Lettering text={title} index={preset} />}
            {id === "image" && (
              <img
                className="mx-moving"
                loading="lazy"
                src={local || "/images/industries/ngo.jpg"}
                alt={local ? "Your image" : "Two colleagues on a site visit"}
              />
            )}
            {id === "particles" && (
              <div className="mx-particles">
                <i />
                <i />
                <i />
              </div>
            )}
            {id === "cursor" && (
              <>
                <span>Move.</span>
                <b className="mx-ring" />
              </>
            )}
            {id === "background" && <div className="mx-pattern" />}
            {id === "depth" && (
              <div className="mx-depth">
                {Array.from({ length: 17 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      transform: "translateZ(" + (power * i) / 19 + "px)",
                      maskImage: local ? "url(" + local + ")" : undefined,
                    }}
                  />
                ))}
              </div>
            )}
            {id === "utilities" && <span>Aa</span>}
            {id === "visual" && (
              <>
                <img
                  src={local || "/images/industries/retail.jpg"}
                  alt={local ? "Your image" : "Shop owner at a counter"}
                />
                <img
                  className="mx-lens"
                  src={local || "/images/industries/retail.jpg"}
                  alt=""
                />
              </>
            )}
          </div>
          <small className="mx-stage-title">{name}</small>
          {id !== "utilities" && (
            <button
              className="mx-play"
              aria-label="Replay effect"
              onClick={() => replay(cycle + 1)}
            >
              ↻
            </button>
          )}
        </div>
        {full && ["image", "depth", "visual"].includes(id) && (
          <div className="mx-file">
            <label>
              {id === "depth" ? "SVG to 3D" : "Your photo"}
              <input
                type="file"
                key={id}
                aria-label={id === "depth" ? "Upload SVG" : "Choose photo"}
                accept={
                  id === "depth"
                    ? "image/svg+xml"
                    : "image/jpeg,image/png,image/webp"
                }
                onChange={(e) => {
                  readAsset(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {local && (
              <button
                onClick={() => {
                  setAsset(null);
                  setNotice("");
                }}
              >
                Reset image
              </button>
            )}
            <small role="status">
              {notice || "Previewed on this device only."}
            </small>
          </div>
        )}
        <div className="mx-knobs">
          {id === "text" ? (
            <>
              <input
                value={phrase}
                aria-label="Preview text"
                maxLength={18}
                onChange={(e) => write(e.target.value)}
                placeholder="Type here"
              />
              <select
                aria-label="Motion preset"
                value={preset}
                onChange={(e) => animate(+e.target.value)}
              >
                {styleNames.map((n, i) => (
                  <option value={i} key={n}>
                    {n}
                  </option>
                ))}
              </select>
            </>
          ) : id === "utilities" ? (
            <>
              <select
                aria-label="Foreground"
                value={a}
                onChange={(e) => ink(e.target.value)}
              >
                {colors.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <select
                aria-label="Background"
                value={b}
                onChange={(e) => bg(e.target.value)}
              >
                {colors.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <output>Contrast {contrast} : 1</output>
            </>
          ) : (
            <label>
              Intensity{" "}
              <input
                aria-label="Intensity"
                type="range"
                min="1"
                max="100"
                value={power}
                onChange={(e) => tune(+e.target.value)}
              />{" "}
              {power}%
            </label>
          )}
          {full ? (
            <button
              className="mx-line"
              onClick={async () => confirm(await copyText(prompt))}
            >
              {copied
                ? "Copied ✓"
                : id === "utilities"
                  ? "Copy CSS"
                  : "Copy Prompt"}
            </button>
          ) : (
            <Link
              className="mx-line"
              href={
                labUrl(id) +
                (id === "text"
                  ? "&anim=" +
                    TOOL_TEXT_ANIMATIONS[examples[preset]].id +
                    "&text=" +
                    encodeURIComponent(title)
                  : "&power=" +
                    power +
                    "&fg=" +
                    encodeURIComponent(a) +
                    "&bg=" +
                    encodeURIComponent(b))
              }
            >
              {sw ? "Fungua zana" : "Explore Tool"}
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </div>
      <div className="mx-lablist" role="group" aria-label="Creative tools">
        {lab.map(([key, title, desc], i) => (
          <button
            key={key}
            aria-pressed={id === key}
            onClick={() => {
              pick(key);
              confirm(false);
              replay((c) => c + 1);
            }}
          >
            <small>0{i + 1}</small>
            <span>
              {title}
              {id === key && <em>{desc}</em>}
            </span>
            <ArrowUpRight size={20} />
          </button>
        ))}
      </div>
    </div>
  );
}
