"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, motionOK } from "@/lib/gsap";

/**
 * Global scroll reveals (run once per element via CSS attribute transitions
 * so soft Next.js navigations never clash with inline GSAP transforms):
 *  - [data-reveal]        → sets data-revealed="" with stagger transitionDelay
 *  - [data-reveal-lines]  → sets data-lines-revealed="" for child `.line-mask > span`
 *  - .footer__mark        → wordmark rises when footer enters
 */
export default function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    window.__magalasReady = true;
    if (!motionOK()) {
      document.documentElement.classList.remove("motion");
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.setAttribute("data-revealed", ""));
      document
        .querySelectorAll("[data-reveal-lines]")
        .forEach((el) => el.setAttribute("data-lines-revealed", ""));
      return;
    }

    const revealEl = (el: Element, delayMs = 0) => {
      if (el.hasAttribute("data-revealed")) return;
      if (el instanceof HTMLElement && delayMs > 0) {
        el.style.transitionDelay = `${delayMs}ms`;
      }
      el.setAttribute("data-revealed", "");
    };

    const revealLinesEl = (el: Element) => {
      if (el.hasAttribute("data-lines-revealed")) return;
      el.setAttribute("data-lines-revealed", "");
    };

    const revealVisibleAndPassed = () => {
      const vh = window.innerHeight || 800;
      const threshold = vh + 140;
      const items = document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-revealed])"
      );
      let visibleIdx = 0;
      items.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top <= threshold) {
          const passed = top < vh * 0.45;
          revealEl(el, passed ? 0 : Math.min(visibleIdx * 30, 90));
          if (!passed) visibleIdx++;
        }
      });

      document
        .querySelectorAll<HTMLElement>(
          "[data-reveal-lines]:not([data-lines-revealed])"
        )
        .forEach((el) => {
          if (el.getBoundingClientRect().top <= threshold) {
            revealLinesEl(el);
          }
        });
    };

    const io = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.hasAttribute("data-reveal")) {
            revealEl(entry.target, Math.min(batchIdx * 30, 90));
            batchIdx++;
          } else if (entry.target.hasAttribute("data-reveal-lines")) {
            revealLinesEl(entry.target);
          }
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 200px 0px", threshold: 0.01 }
    );

    const observeAll = () => {
      document
        .querySelectorAll(
          "[data-reveal]:not([data-revealed]), [data-reveal-lines]:not([data-lines-revealed])"
        )
        .forEach((el) => io.observe(el));
    };
    observeAll();

    // Observe dynamic client state changes (e.g. filter tabs) so newly mounted reveal nodes never stay hidden
    const mo = new MutationObserver(() => {
      observeAll();
      revealVisibleAndPassed();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const ctx = gsap.context(() => {
      const mark = document.querySelectorAll(".footer__mark span");
      if (mark.length) {
        gsap.to(mark, {
          y: 0,
          duration: 1.2,
          stagger: 0.05,
          scrollTrigger: { trigger: ".footer__mark-wrap", start: "top 95%", once: true },
        });
      }
    });

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        revealVisibleAndPassed();
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    let roTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(roTimer);
      roTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        revealVisibleAndPassed();
      }, 150);
    });
    ro.observe(document.body);

    const onLoad = () => {
      ScrollTrigger.refresh();
      revealVisibleAndPassed();
    };
    window.addEventListener("load", onLoad);

    revealVisibleAndPassed();
    const t80 = window.setTimeout(revealVisibleAndPassed, 80);
    const t350 = window.setTimeout(() => {
      ScrollTrigger.refresh();
      revealVisibleAndPassed();
    }, 350);
    const t900 = window.setTimeout(revealVisibleAndPassed, 900);

    return () => {
      window.clearTimeout(t80);
      window.clearTimeout(t350);
      window.clearTimeout(t900);
      window.clearTimeout(roTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("load", onLoad);
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
