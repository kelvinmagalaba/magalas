"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive "Dot Grid Warp" container surface matching the exact spec:
 *  - Gap: 26px
 *  - Reach: 150px
 *  - Push: 26px
 *  - Dot size: 1px
 *  - Colour: #FFFFFF
 *  - Host background: #0d0d0d with soft top radial wash
 */
export default function DotGridWarpDemo() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reach, setReach] = useState(150);
  const [push, setPush] = useState(26);
  const [gap, setGap] = useState(26);

  const paramsRef = useRef({ reach: 150, push: 26, gap: 26 });
  useEffect(() => {
    paramsRef.current = { reach, push, gap };
  }, [reach, push, gap]);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dpr = 1;
    let w = 0;
    let h = 0;
    let raf = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      inside: false,
      interactive: false,
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const onMove = (e: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (!pointer.inside) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.inside = true;
      }
      const el = e.target as Element | null;
      pointer.interactive = !!el?.closest("a, button, input");
    };

    const onLeave = () => {
      pointer.inside = false;
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    let autoAngle = 0;

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const { gap: G, reach: R, push: P } = paramsRef.current;

      // On touch or when pointer is outside, gently orbit a demo focal point so mobile & idle visitors see the fabric dimple live
      let px = pointer.x;
      let py = pointer.y;
      if (!reducedMq.matches) {
        if (pointer.inside) {
          pointer.x += (pointer.tx - pointer.x) * 0.25;
          pointer.y += (pointer.ty - pointer.y) * 0.25;
          px = pointer.x;
          py = pointer.y;
        } else {
          autoAngle += 0.018;
          px = w * 0.5 + Math.cos(autoAngle) * (w * 0.26);
          py = h * 0.5 + Math.sin(autoAngle * 1.4) * (h * 0.22);
        }
      }

      const effReach = pointer.interactive ? R * 1.15 : R;
      const effPush = pointer.interactive ? P * 1.2 : P;
      const reachSq = effReach * effReach;

      const cols = Math.ceil(w / G) + 1;
      const rows = Math.ceil(h / G) + 1;
      const ox = (w - (cols - 1) * G) * 0.5;
      const oy = (h - (rows - 1) * G) * 0.5;

      ctx.fillStyle = "#FFFFFF";

      for (let r = 0; r < rows; r++) {
        const gy = oy + r * G;
        for (let c = 0; c < cols; c++) {
          const gx = ox + c * G;
          let x = gx;
          let y = gy;
          let rad = 0.5; // 1px diameter
          let alpha = 0.36;

          if (!reducedMq.matches) {
            const dx = gx - px;
            const dy = gy - py;
            const dSq = dx * dx + dy * dy;

            if (dSq < reachSq) {
              const dist = Math.sqrt(dSq);
              const t = 1 - dist / effReach;
              const s = t * t * (3 - 2 * t);
              if (dist > 0.001) {
                x = gx + (dx / dist) * (s * effPush);
                y = gy + (dy / dist) * (s * effPush);
              }
              rad = 0.5 + s * 2.1;
              alpha = 0.36 + s * 0.64;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMq.matches) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    box.addEventListener("pointermove", onMove, { passive: true });
    box.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="dwarp-card">
      <div className="dwarp-card__head">
        <div>
          <span className="eyebrow">
            Cursors · Dot Grid Warp (Field-Class)
          </span>
          <p className="tplay-stage__sub">
            Every dot is pushed away from the pointer along the connecting
            vector and swells as it flees — dimpling like fabric under a finger.
          </p>
        </div>

        <div className="dwarp-card__pills">
          <button
            type="button"
            className="chip"
            aria-pressed={reach === 150 && push === 26 && gap === 26}
            onClick={() => {
              setGap(26);
              setReach(150);
              setPush(26);
            }}
          >
            Default (26 / 150 / 26)
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={reach === 220}
            onClick={() => {
              setGap(26);
              setReach(220);
              setPush(38);
            }}
          >
            Deep Dimple (220px)
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={gap === 20}
            onClick={() => {
              setGap(20);
              setReach(140);
              setPush(24);
            }}
          >
            Dense Weave (20px)
          </button>
        </div>
      </div>

      <div ref={boxRef} className="dwarp-surface">
        <canvas ref={canvasRef} className="dwarp-canvas" aria-hidden="true" />
        <div className="dwarp-overlay">
          <p className="dwarp-overlay__tag">
            GAP: {gap}PX · REACH: {reach}PX · PUSH: {push}PX · DOT: 1PX · #FFFFFF
          </p>
          <h3 className="dwarp-overlay__title">
            Move your cursor across the field.
          </h3>
          <div className="dwarp-overlay__btns">
            <button type="button" className="btn btn--primary btn--sm">
              Interactive Target A
            </button>
            <button type="button" className="btn btn--outline btn--sm">
              Interactive Target B
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
