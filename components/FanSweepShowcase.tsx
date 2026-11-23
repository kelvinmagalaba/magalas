"use client";

import { useEffect, useRef } from "react";
import TEMPLATE from "@/lib/motion-templates/sweep-ring";

const DPR_CAP = 2;
const LOOP_SECONDS = 17.0;
const PARAMS = {
  cornerRadius: 3,
  padding: 6,
  shadowEnabled: false,
  easing: "custom",
  easeBezier: "0.88,0.14,0.12,0.86",
  rowCard: 60,
  cardGap: 4,
  deckDepth: 5,
  ringCard: 30,
  ringSize: 36,
  cardAspect: "16:9",
  backgroundType: "color",
  background: "rgba(0,0,0,0)",
};
const BACKGROUND = { kind: "colour" as const, value: "#0c0b10" };

const SLOT_URLS = [
  "/images/websites/web-hotel.jpg",
  "/images/websites/web-saas.jpg",
  "/images/websites/web-architecture.jpg",
  "/images/websites/web-coffee.jpg",
  "/images/websites/web-3d.jpg",
  "/images/websites/web-fintech.jpg",
  "/images/websites/web-realestate.jpg",
  "/images/websites/web-restaurant.jpg",
];

function paintBehind(
  ctx: CanvasRenderingContext2D,
  bg: { kind: "colour" | "gradient"; value?: string; angle?: number; from?: string; to?: string },
  w: number,
  h: number
) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  if (bg.kind === "gradient" && bg.from && bg.to) {
    const a = ((bg.angle ?? 0) * Math.PI) / 180;
    const dx = Math.sin(a);
    const dy = -Math.cos(a);
    const half = (Math.abs(w * dx) + Math.abs(h * dy)) / 2;
    const g = ctx.createLinearGradient(
      w / 2 - dx * half,
      h / 2 - dy * half,
      w / 2 + dx * half,
      h / 2 + dy * half
    );
    g.addColorStop(0, bg.from);
    g.addColorStop(1, bg.to);
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = bg.value ?? "#0c0b10";
  }
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export default function FanSweepShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: (HTMLImageElement | undefined)[] = SLOT_URLS.map(
      () => undefined
    );
    let disposed = false;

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
    let rafId = 0;

    const draw = () => {
      if (disposed || canvas.width <= 0 || canvas.height <= 0) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      TEMPLATE.render({
        ctx,
        t,
        width: canvas.width,
        height: canvas.height,
        params: PARAMS,
        images,
        background: null,
      });
      paintBehind(ctx, BACKGROUND, canvas.width, canvas.height);
    };

    SLOT_URLS.forEach((url, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        images[idx] = img;
        if (reduced) draw();
      };
      img.src = url;
    });

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = reducedMq.matches;

    const roDraw = reduced ? new ResizeObserver(draw) : null;
    if (reduced && roDraw) {
      draw();
      roDraw.observe(container);
    } else {
      const tick = (now: number) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        t = (t + dt / LOOP_SECONDS) % 1;
        draw();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      roDraw?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fansweep-stage"
      aria-label="Interactive Fan Sweep showcase of MAGALAS website concepts"
    >
      <canvas ref={canvasRef} className="fansweep-canvas" />
      <div className="fansweep-hud" aria-hidden="true">
        <span className="fansweep-dot" />
        <span>MAGALAS · FAN SWEEP LIVE REEL</span>
      </div>
    </div>
  );
}
