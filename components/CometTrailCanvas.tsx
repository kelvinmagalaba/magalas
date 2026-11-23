"use client";

import { useEffect, useRef, useState } from "react";
import { TEMPLATE } from "@/lib/comet-trail";

const DPR_CAP = 2;
const LOOP_SECONDS = 12.0;

const SLOTS = [
  "/images/websites/web-hotel.jpg",
  "/images/websites/web-saas.jpg",
  "/images/websites/web-architecture.jpg",
  "/images/websites/web-coffee.jpg",
  "/images/websites/web-3d.jpg",
  "/images/projects/proj-joyvite.jpg",
  "/images/projects/proj-seating.jpg",
  "/images/projects/proj-messaging.jpg",
];

function paintBehind(
  ctx: CanvasRenderingContext2D,
  bgColor: string,
  w: number,
  h: number
) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export default function CometTrailCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pathKind, setPathKind] = useState<"wander" | "figure-eight" | "circle">(
    "wander"
  );
  const pathRef = useRef<"wander" | "figure-eight" | "circle">("wander");

  useEffect(() => {
    pathRef.current = pathKind;
  }, [pathKind]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loadedImages: (HTMLImageElement | undefined)[] = new Array(
      SLOTS.length
    ).fill(undefined);

    SLOTS.forEach((src, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loadedImages[idx] = img;
      };
      img.src = src;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      canvas.width = Math.max(1, Math.round(container.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(container.clientHeight * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let t = 0.12;
    let last = performance.now();
    let raf = 0;

    const draw = () => {
      const params = {
        cornerRadius: 14,
        padding: 6,
        shadowEnabled: false,
        scaleIntensity: 0.32,
        blur: 10,
        frequency: 40,
        pathWidth: 80,
        pathHeight: 70,
        path: pathRef.current,
        visibleFor: 12,
        mediaFit: "crop",
        cropAspect: "4:5",
        backgroundType: "color",
        background: "rgba(0,0,0,0)",
      };
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      TEMPLATE.render({
        ctx,
        t,
        width: canvas.width,
        height: canvas.height,
        params,
        images: loadedImages,
        background: null,
      });
      paintBehind(ctx, "#101E19", canvas.width, canvas.height);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t = (t + dt / LOOP_SECONDS) % 1;
      draw();
      raf = window.requestAnimationFrame(tick);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw();
    } else {
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="comet-box">
      <div className="comet-box__head">
        <div>
          <span className="eyebrow">
            Image Motion — Comet Trail
          </span>
          <p className="tplay-stage__sub">
            8 MAGALAS images pop in along a wandering trajectory, springing up
            soft before dropping away (12s seamless loop).
          </p>
        </div>
        <div className="tplay-stage__controls">
          {(["wander", "figure-eight", "circle"] as const).map((p) => (
            <button
              key={p}
              type="button"
              className="chip"
              aria-pressed={pathKind === p}
              onClick={() => setPathKind(p)}
            >
              {p === "wander"
                ? "Wander Path"
                : p === "figure-eight"
                ? "Figure Eight"
                : "Circle Orbit"}
            </button>
          ))}
        </div>
      </div>

      <div ref={containerRef} className="comet-stage">
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
        <div className="comet-stage__hud">
          <span>Media Scale: 0.32 · Crop: 4:5 · Blur: 10 · Frequency: 40</span>
          <span>Path: {pathKind} · Visible For: 12%</span>
        </div>
      </div>
    </div>
  );
}
