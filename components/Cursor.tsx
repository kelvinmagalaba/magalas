"use client";

import { useEffect, useRef } from "react";

/**
 * Custom "Dot Grid Warp" field-class cursor effect (vanilla JS + Canvas, no libraries).
 *
 * Parameters:
 *  - Gap: 26px
 *  - Reach: 150px
 *  - Push: 26px
 *  - Dot size: 1px (radius 0.5px at rest, swells as it flees the pointer)
 *  - Colour: #FFFFFF (rendered with mix-blend-mode: difference so the white
 *    dot grid remains visible across both dark #0d0d0d/#172923 and light surfaces)
 *
 * Accessibility:
 *  - Never hides the native cursor (no `cursor: none` anywhere).
 *  - Fixed additive overlay (`pointer-events: none`, `aria-hidden="true"`).
 *  - Respects `prefers-reduced-motion: reduce`.
 *  - Only mounts when `matchMedia("(hover: hover) and (pointer: fine)")` matches.
 */
export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const finePointerMq = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let rafId = 0;
    let active = false;

    // Exact spec parameters
    const GAP = 26;
    const BASE_REACH = 150;
    const BASE_PUSH = 26;
    const DOT_SIZE = 1; // 1px diameter at rest

    // Smoothly tracked pointer state
    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      interactive: false,
      inside: false,
    };

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      if (!pointer.inside) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.inside = true;
      }
      const el = e.target as Element | null;
      pointer.interactive = !!el?.closest("a, button, input");
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    const renderFrame = (animate: boolean) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (animate && pointer.inside) {
        pointer.x += (pointer.tx - pointer.x) * 0.28;
        pointer.y += (pointer.ty - pointer.y) * 0.28;
      }

      const reach = pointer.interactive ? BASE_REACH * 1.18 : BASE_REACH;
      const pushMax = pointer.interactive ? BASE_PUSH * 1.22 : BASE_PUSH;
      const reachSq = reach * reach;

      const cols = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      const offsetX = (width - (cols - 1) * GAP) * 0.5;
      const offsetY = (height - (rows - 1) * GAP) * 0.5;

      ctx.fillStyle = "#FFFFFF";

      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * GAP;
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * GAP;

          let drawX = gx;
          let drawY = gy;
          let radius = DOT_SIZE * 0.45;
          let alpha = 0.07;

          if (animate && pointer.inside) {
            const dx = gx - pointer.x;
            const dy = gy - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < reachSq) {
              const dist = Math.sqrt(distSq);
              // Influence 1 at pointer center -> 0 at reach boundary
              const t = 1 - dist / reach;
              const ease = t * t * (3 - 2 * t); // smoothstep

              if (dist > 0.001) {
                const ux = dx / dist;
                const uy = dy / dist;
                const push = ease * pushMax;
                drawX = gx + ux * push;
                drawY = gy + uy * push;
              }

              // Subtle editorial swell as dots warp away
              radius = DOT_SIZE * 0.45 + ease * (pointer.interactive ? 1.25 : 0.95);
              alpha = 0.07 + ease * 0.28;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (animate && active) {
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    const startOrUpdate = () => {
      window.cancelAnimationFrame(rafId);
      active = false;

      if (!finePointerMq.matches) {
        canvas.style.display = "none";
        return;
      }

      canvas.style.display = "block";
      resize();

      if (reducedMotionMq.matches) {
        // Reduced motion: static non-animated dot grid
        renderFrame(false);
      } else {
        active = true;
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    startOrUpdate();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    finePointerMq.addEventListener("change", startOrUpdate);
    reducedMotionMq.addEventListener("change", startOrUpdate);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
      finePointerMq.removeEventListener("change", startOrUpdate);
      reducedMotionMq.removeEventListener("change", startOrUpdate);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="dot-warp-cursor"
      aria-hidden="true"
    />
  );
}
