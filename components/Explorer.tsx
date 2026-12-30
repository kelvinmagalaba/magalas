"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  studies,
  studyPath,
  studyImage,
  designPrompt,
  type Study,
} from "@/lib/studio";
import { copyText } from "@/lib/copy";
import { Arrow, ArrowUpRight } from "./ui";
import Overlay from "./Overlay";
import { useLanguage } from "./LanguageContext";

function Copy({ value, sw }: { value: string; sw: boolean }) {
  const [copied, set] = useState(false);
  useEffect(() => {
    if (copied) {
      const id = setTimeout(() => set(false), 2300);
      return () => clearTimeout(id);
    }
  }, [copied]);
  useEffect(() => set(false), [value]);
  return (
    <button
      className="mx-copy"
      onClick={async () => set(await copyText(value))}
      aria-live="polite"
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M16 5V3H3V16H5" />
      </svg>
      {copied
        ? sw
          ? "Imenakiliwa ✓"
          : "Copied ✓"
        : sw
          ? "Nakili maelekezo"
          : "Copy Prompt"}
    </button>
  );
}

function Preview({
  s,
  custom,
  close,
  sw,
}: {
  s: Study;
  custom: boolean;
  close: () => void;
  sw: boolean;
}) {
  const [edit, editing] = useState(custom);
  const [val, type] = useState("");
  const [heading, set] = useState("");
  const [serif, style] = useState(false);
  const [phone, size] = useState(false);
  const url = studyPath(s, heading, serif);
  return (
    <Overlay
      close={close}
      kind="mx-preview"
      label={s.name + "  /  " + s.category}
    >
      <div className="mx-options">
        <button aria-pressed={!phone} onClick={() => size(false)}>
          Desktop
        </button>
        <button aria-pressed={phone} onClick={() => size(true)}>
          Phone
        </button>
        <button aria-pressed={edit} onClick={() => editing(!edit)}>
          Customize
        </button>
        <a href={url} target="_blank" rel="noopener">
          View Website <ArrowUpRight size={16} />
        </a>
        <Copy value={designPrompt(s, heading, serif)} sw={sw} />
      </div>
      {edit && (
        <form
          className="mx-edit"
          onSubmit={(e) => {
            e.preventDefault();
            set(val);
          }}
        >
          <input
            maxLength={50}
            placeholder={s.title}
            value={val}
            aria-label="Headline"
            onChange={(e) => type(e.target.value)}
          />
          {s.mode !== "product" && s.mode !== "full" && (
            <label>
              <input
                type="checkbox"
                checked={serif}
                onChange={(e) => style(e.target.checked)}
              />{" "}
              Serif
            </label>
          )}
          <button className="mx-btn">Apply</button>
          <button
            type="button"
            onClick={() => {
              type("");
              set("");
              style(false);
            }}
          >
            Reset
          </button>
        </form>
      )}
      <div className="mx-viewport" data-phone={phone}>
        <iframe src={url} title={s.name + " preview"} />
      </div>
    </Overlay>
  );
}

export default function Explorer({ initial = "" }: { initial?: string }) {
  const [selected, select] = useState(initial);
  const s = studies.find((st) => st.id === selected) || studies[0];
  const [mode, show] = useState<"custom" | "preview" | null>(null);
  const sw = useLanguage().lang === "sw";
  useEffect(() => {
    select(initial);
    show(null);
  }, [initial]);
  return (
    <div className="mx-explorer">
      <div
        className="mx-categories"
        role="group"
        aria-label="Website categories"
      >
        {studies.map((st) => (
          <button
            key={st.id}
            aria-pressed={s === st}
            onClick={() => select(st.id)}
          >
            {st.category}
          </button>
        ))}
      </div>
      <div className="mx-feature">
        <button
          className="mx-shot"
          aria-label={"Preview " + s.name}
          onClick={() => show("preview")}
        >
          <img
            alt={s.name}
            width="1280"
            height="800"
            key={s.id}
            src={studyImage(s)}
            loading="lazy"
          />
          <span>
            {sw ? "Hakiki" : "Preview"} <ArrowUpRight size={18} />
          </span>
        </button>
        <div className="mx-description">
          <small className="mx-label">
            0{studies.indexOf(s) + 1} / 07　 {s.category}
          </small>
          <h3>{s.name}</h3>
          <p>{s.intro}</p>
          <div className="mx-pair">
            <button className="mx-btn" onClick={() => show("preview")}>
              {sw ? "Hakiki" : "Preview"}
              <Arrow size={18} />
            </button>
            <a
              href={studyPath(s)}
              target="_blank"
              rel="noopener"
              className="mx-line"
            >
              {sw ? "Fungua tovuti" : "View Website"}
              <ArrowUpRight size={19} />
            </a>
          </div>
          <div className="mx-subactions">
            <button onClick={() => show("custom")}>
              {sw ? "Badilisha" : "Customize"}
            </button>
            <Copy value={designPrompt(s)} sw={sw} />
          </div>
          <div className="mx-next">
            {[1, 2, 3].map((n) => {
              const alt = studies[(studies.indexOf(s) + n) % studies.length];
              return (
                <button
                  key={alt.id}
                  onClick={() => select(alt.id)}
                  aria-label={"Select " + alt.name}
                >
                  <img src={studyImage(alt)} alt="" loading="lazy" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {mode && (
        <Preview
          s={s}
          sw={sw}
          custom={mode === "custom"}
          close={() => show(null)}
        />
      )}
    </div>
  );
}
