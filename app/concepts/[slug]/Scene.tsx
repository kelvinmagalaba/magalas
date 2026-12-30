"use client";
import { useEffect, useState } from "react";
import type { Study } from "@/lib/studio";
import { Arrow } from "@/components/ui";
import "./scene.css";

export default function Scene({ study: s }: { study: Study }) {
  const [i, set] = useState(0);
  const [heading, title] = useState(s.title);
  const [serif, style] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    title(p.get("heading")?.trim().slice(0, 50) || s.title);
    style(p.get("serif") === "1");
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") set((n) => (n + 1) % 3);
      if (e.key === "ArrowLeft") set((n) => (n + 2) % 3);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [s]);
  return (
    <article
      className={"study study--" + s.mode}
      data-serif={serif}
      data-long={heading.length > 27}
    >
      <header>
        <b>{s.name}</b>
        <nav aria-label="Scenes">
          {s.labels.map((v, j) => (
            <button key={v} onClick={() => set(j)} aria-pressed={j === i}>
              {v}
            </button>
          ))}
        </nav>
      </header>
      <div className="study-body">
        <div aria-live="polite">
          <h1 key={i}>{i ? s.labels[i] : heading}</h1>
          <p>{s.notes[i]}</p>
        </div>
        <div
          className="study-art"
          aria-hidden="true"
          onPointerMove={(e) => {
            if (
              s.mode !== "orbit" ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--turn",
              ((e.clientX - r.left) / r.width - 0.5) * 25 + "deg",
            );
          }}
        >
          {s.images.map((src, n) => (
            <img
              key={src}
              alt=""
              src={"/images/" + src + ".jpg"}
              data-pos={(n - i + 3) % 3}
            />
          ))}
        </div>
      </div>
      <footer>
        <span>0{i + 1}　/　03</span>
        <button aria-label="Previous scene" onClick={() => set((i + 2) % 3)}>
          <Arrow size={24} />
        </button>
        <button aria-label="Next scene" onClick={() => set((i + 1) % 3)}>
          <Arrow size={24} />
        </button>
      </footer>
    </article>
  );
}
