"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";

interface AutoMotionRailProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  ariaLabel?: string;
  role?: string;
  as?: "div" | "ol";
  railRef?: RefObject<HTMLDivElement | null>;
}

/**
 * Horizontal showcase rail with subtle automatic glide + full native swipe/drag support.
 * Only animates when horizontal overflow exists (`scrollWidth > clientWidth + 6`),
 * pauses immediately on hover/touch/wheel/focus, and respects `prefers-reduced-motion`.
 */
export default function AutoMotionRail({
  children,
  className = "",
  speed = 26,
  ariaLabel,
  role,
  as = "div",
  railRef,
}: AutoMotionRailProps) {
  const localRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = (railRef?.current ?? localRef.current) as HTMLElement | null;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;
    let pausedUntil = 0;
    let hovering = false;
    let dir = 1;
    let dwellUntil = 0;
    let lastTime = performance.now();
    let floatPos = el.scrollLeft;

    const pauseInteraction = (durationMs = 2400) => {
      pausedUntil = performance.now() + durationMs;
      floatPos = el.scrollLeft;
    };

    const onPointerEnter = () => {
      hovering = true;
    };
    const onPointerLeave = () => {
      hovering = false;
      floatPos = el.scrollLeft;
      pausedUntil = performance.now() + 900;
    };
    const onTouchOrWheel = () => pauseInteraction(2600);
    const onFocusIn = () => {
      hovering = true;
    };
    const onFocusOut = () => {
      hovering = false;
      floatPos = el.scrollLeft;
    };

    el.addEventListener("pointerenter", onPointerEnter, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });
    el.addEventListener("pointerdown", onTouchOrWheel, { passive: true });
    el.addEventListener("touchstart", onTouchOrWheel, { passive: true });
    el.addEventListener("wheel", onTouchOrWheel, { passive: true });
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 6 && !hovering && now > pausedUntil && !document.hidden) {
        if (now < dwellUntil) {
          floatPos = el.scrollLeft;
        } else {
          // If the user/button scrolled externally, resync our accumulator
          if (Math.abs(el.scrollLeft - floatPos) > 4) {
            floatPos = el.scrollLeft;
          }
          floatPos += dir * speed * dt;
          if (floatPos >= maxScroll) {
            floatPos = maxScroll;
            dir = -1;
            dwellUntil = now + 1400;
          } else if (floatPos <= 0) {
            floatPos = 0;
            dir = 1;
            dwellUntil = now + 1400;
          }
          el.scrollLeft = floatPos;
        }
      } else {
        floatPos = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("pointerdown", onTouchOrWheel);
      el.removeEventListener("touchstart", onTouchOrWheel);
      el.removeEventListener("wheel", onTouchOrWheel);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, [speed, railRef]);

  const cls = `hrail hrail--auto${className ? ` ${className}` : ""}`;

  if (as === "ol") {
    return (
      <ol
        ref={localRef as RefObject<HTMLOListElement | null>}
        className={cls}
        aria-label={ariaLabel}
        role={role}
      >
        {children}
      </ol>
    );
  }

  return (
    <div
      ref={(node) => {
        localRef.current = node;
        if (railRef && "current" in railRef) {
          (railRef as { current: HTMLDivElement | null }).current = node;
        }
      }}
      className={cls}
      aria-label={ariaLabel}
      role={role}
    >
      {children}
    </div>
  );
}
