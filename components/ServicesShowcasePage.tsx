"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappLink } from "@/lib/data";
import { Arrow, ArrowUpRight, WhatsAppIcon } from "./ui";
import {
  CAPABILITY_DISCIPLINES,
  EDITORIAL_PROCESS,
  ENGAGEMENT_MODELS,
  SERVICE_CHAPTERS,
  type ServiceChapterId,
} from "./services/servicesEditorialData";
import {
  AutomationWorkflowVisual,
  BrandingExhibitionVisual,
  GrowthCampaignVisual,
  InfrastructureVisual,
  ProductEcosystemVisual,
  SoftwareSystemVisual,
  WebsiteShowcaseVisual,
} from "./services/ServiceVisuals";
import "./services/services-redesign.css";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesShowcasePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const chaptersWrapRef = useRef<HTMLDivElement>(null);
  const processWrapRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] =
    useState<ServiceChapterId>("websites");
  const [railVisible, setRailVisible] = useState(false);
  const [activeDisciplineId, setActiveDisciplineId] = useState<string>("uiux");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const activeChapterObj =
    SERVICE_CHAPTERS.find((c) => c.id === activeChapter) ?? SERVICE_CHAPTERS[0];
  const activeChapterIdx = SERVICE_CHAPTERS.findIndex(
    (c) => c.id === activeChapter
  );
  const isRailOnInk = activeChapterObj.theme === "ink";

  const activeDiscipline =
    CAPABILITY_DISCIPLINES.find((d) => d.id === activeDisciplineId) ??
    CAPABILITY_DISCIPLINES[0];

  const scrollToChapter = (id: ServiceChapterId) => {
    const el = document.getElementById(`service-${id}`);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.05 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Track which chapter is currently active & when the floating chapter nav should appear
  useEffect(() => {
    const chapterEls = SERVICE_CHAPTERS.map((c) =>
      document.getElementById(`service-${c.id}`)
    ).filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute(
            "data-chapter"
          ) as ServiceChapterId | null;
          if (id) setActiveChapter(id);
        }
      },
      { rootMargin: "-22% 0px -48% 0px", threshold: [0.05, 0.2, 0.5] }
    );
    chapterEls.forEach((el) => io.observe(el));

    const onScroll = () => {
      const wrap = chaptersWrapRef.current;
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      setRailVisible(r.top < vh * 0.6 && r.bottom > vh * 0.32);

      // Process timeline progress highlight without hijacking scroll
      const proc = processWrapRef.current;
      if (proc) {
        const pr = proc.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (vh * 0.72 - pr.top) / (pr.height + vh * 0.15))
        );
        proc.style.setProperty("--proc-prog", progress.toFixed(3));
        const idx = Math.min(
          EDITORIAL_PROCESS.length - 1,
          Math.floor(progress * EDITORIAL_PROCESS.length)
        );
        if (pr.top < vh * 0.78 && pr.bottom > 100) {
          setActiveStepIdx(idx);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Intentional GSAP Entrance & Subtle Scroll Parallax (respects reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Hero staggered masked line reveal
      gsap.from(".sv-hero__line-inner", {
        yPercent: 108,
        opacity: 0,
        duration: 0.92,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".sv-hero__fade", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Subtle architectural parallax on hero plate image
      gsap.to(".sv-hero__plate img", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".sv-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Chapter reveals (fast, never blocking reading)
      gsap.utils.toArray<HTMLElement>(".sv-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Desktop-only subtle dual-layer visual depth parallax
      const mm = gsap.matchMedia();
      mm.add("(min-width: 960px)", () => {
        gsap.utils.toArray<HTMLElement>(".sv-parallax-fast").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26 },
            {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest(".sv-chapter") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const ch01 = SERVICE_CHAPTERS[0];
  const ch02 = SERVICE_CHAPTERS[1];
  const ch03 = SERVICE_CHAPTERS[2];
  const ch04 = SERVICE_CHAPTERS[3];
  const ch05 = SERVICE_CHAPTERS[4];
  const ch06 = SERVICE_CHAPTERS[5];
  const ch07 = SERVICE_CHAPTERS[6];

  const railProgressPct =
    ((activeChapterIdx + 1) / SERVICE_CHAPTERS.length) * 100;

  return (
    <div ref={pageRef} className="sv-page">
      {/* ═══════════════════════════════════════════════════════════
          SECTION 01 — CINEMATIC EDITORIAL HERO
          ═══════════════════════════════════════════════════════════ */}
      <section className="sv-hero" aria-label="MAGALAS Services Overview">
        <div className="sv-wrap">
          <div className="sv-hero__topbar sv-hero__fade">
            <span className="sv-kicker">
              <i aria-hidden="true" />
              WHAT WE DO / 07 CAPABILITIES
            </span>
            <span className="sv-hero__loc">
              MAGALAS STUDIO · TANZANIA &amp; INTERNATIONAL
            </span>
          </div>

          <h1 className="sv-hero__headline">
            <span className="sv-hero__line">
              <span className="sv-hero__line-inner">Technology, design</span>
            </span>
            <span className="sv-hero__line">
              <span className="sv-hero__line-inner">
                &amp;{" "}
                <em className="sv-hero__serif">digital experiences</em>
              </span>
            </span>
            <span className="sv-hero__line">
              <span className="sv-hero__line-inner">
                built around your business.
              </span>
            </span>
          </h1>

          <div className="sv-hero__lower">
            <div className="sv-hero__copy-col sv-hero__fade">
              <p className="sv-hero__lead">
                From digital experiences and software to creative design and
                business technology, we build solutions designed around the way
                your business works.
              </p>

              <button
                type="button"
                className="sv-hero__scroll"
                onClick={() => scrollToChapter("websites")}
              >
                <span className="sv-hero__scroll-line" aria-hidden="true" />
                <span>Explore 01 — 07</span>
              </button>
            </div>

            <div className="sv-hero__plate sv-hero__fade">
              <img
                src="/images/hero/hero-studio.jpg"
                alt="MAGALAS architectural studio space illuminated by a single Digital Lime line"
              />
              <span className="sv-hero__plate-tag">
                <i aria-hidden="true" />
                Technology Designed Around Your Business
              </span>
            </div>
          </div>

          {/* Minimal Animated Chapter Jump Strip */}
          <nav
            className="sv-hero__index sv-hero__fade"
            aria-label="Jump to a service chapter"
          >
            {SERVICE_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className="sv-hero__idx-btn"
                onClick={() => scrollToChapter(ch.id)}
              >
                <span>{ch.num}</span>
                <strong>{ch.shortTitle}</strong>
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MINIMAL FLOATING SERVICE NAVIGATION (Desktop Rail + Mobile Sticky Bar)
          ═══════════════════════════════════════════════════════════ */}
      <nav
        className={`sv-rail${railVisible ? " is-visible" : ""}${
          isRailOnInk ? " is-on-ink" : ""
        }`}
        aria-label="Service chapters"
      >
        <div className="sv-rail__track" aria-hidden="true">
          <div
            className="sv-rail__fill"
            style={{ height: `${railProgressPct}%` }}
          />
        </div>
        {SERVICE_CHAPTERS.map((ch) => {
          const active = ch.id === activeChapter;
          return (
            <button
              key={ch.id}
              type="button"
              className={`sv-rail__btn${active ? " is-active" : ""}`}
              aria-current={active ? "true" : undefined}
              aria-label={`Jump to ${ch.num} ${ch.title}`}
              onClick={() => scrollToChapter(ch.id)}
            >
              <span className="sv-rail__label">{ch.shortTitle}</span>
              <span className="sv-rail__num">{ch.num}</span>
            </button>
          );
        })}
      </nav>

      <div ref={chaptersWrapRef} className="sv-chapters">
        {/* Mobile & Tablet Intelligent Sticky Chapter Bar */}
        <nav
          className={`sv-mob-nav${isRailOnInk ? " is-on-ink" : ""}`}
          aria-label="Browse service chapters"
        >
          <div className="sv-mob-nav__inner">
            {SERVICE_CHAPTERS.map((ch) => {
              const active = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`sv-mob-nav__btn${active ? " is-active" : ""}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => scrollToChapter(ch.id)}
                >
                  <span>{ch.num}</span>
                  <span>{ch.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 01 — WEBSITE DESIGN & DEVELOPMENT (Warm Ivory)
            Full-Width Monumental Header + Multi-Device Showcase
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch01.id}`}
          data-chapter={ch01.id}
          className="sv-chapter sv-chapter--ivory"
        >
          <div className="sv-wrap">
            <div className="sv-ch01__head sv-reveal">
              <div>
                <div className="sv-ch01__numrow">
                  <span className="sv-num sv-ch01__num">{ch01.num}</span>
                  <span className="sv-kicker">
                    <i aria-hidden="true" />
                    {ch01.category}
                  </span>
                </div>
                <h2 className="sv-ch-title">{ch01.title}</h2>
              </div>
              <p className="sv-ch-desc">{ch01.description}</p>
            </div>

            <div className="sv-reveal">
              <WebsiteShowcaseVisual />
            </div>

            <div className="sv-ch01__foot sv-reveal">
              <ul className="sv-cap-list" aria-label="Website capabilities">
                {ch01.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>

              <div className="sv-cta-row">
                <Link
                  href={`/contact?type=project&service=${encodeURIComponent(
                    ch01.serviceParam
                  )}`}
                  className="sv-link-cta"
                >
                  <span>{ch01.ctaLabel}</span>
                  <Arrow size={15} />
                </Link>
                <Link href="/websites" className="sv-link-ghost">
                  <span>View Live Builds</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 02 — SOFTWARE & BUSINESS SYSTEMS (Forest Ink)
            Dark Editorial Split + Sculptural System Layers
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch02.id}`}
          data-chapter={ch02.id}
          className="sv-chapter sv-chapter--ink section--dark"
        >
          <div className="sv-wrap">
            <div className="sv-ch02__grid">
              <div className="sv-reveal">
                <span className="sv-num sv-ch02__num">{ch02.num}</span>
                <span className="sv-kicker">
                  <i aria-hidden="true" />
                  {ch02.category}
                </span>
                <h2 className="sv-ch-title" style={{ marginTop: 14 }}>
                  {ch02.title}
                </h2>
                <p className="sv-ch-desc" style={{ marginTop: 18 }}>
                  {ch02.description}
                </p>

                <ul className="sv-cap-list" aria-label="Software capabilities">
                  {ch02.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>

                <div className="sv-cta-row">
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(
                      ch02.serviceParam
                    )}`}
                    className="sv-link-cta"
                  >
                    <span>{ch02.ctaLabel}</span>
                    <Arrow size={15} />
                  </Link>
                  <Link
                    href={`/services/${ch02.detailSlug}`}
                    className="sv-link-ghost"
                  >
                    <span>Full Scope</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="sv-reveal">
                <SoftwareSystemVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 03 — CREATIVE DESIGN & BRANDING (Warm Ivory)
            Full-Width Editorial Type Banner + Asymmetric Monograph Spread
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch03.id}`}
          data-chapter={ch03.id}
          className="sv-chapter sv-chapter--ivory"
        >
          <div className="sv-wrap">
            <div className="sv-ch03__banner sv-reveal">
              <h2 className="sv-ch03__huge">
                Creative <em>Design</em>
                <br />
                &amp; Branding
              </h2>
              <div className="sv-ch03__meta">
                <span className="sv-kicker">
                  <i aria-hidden="true" />
                  {ch03.category}
                </span>
                <span className="sv-num">{ch03.num}</span>
              </div>
            </div>

            <div className="sv-ch03__spread">
              <div className="sv-reveal">
                <BrandingExhibitionVisual />
              </div>

              <div className="sv-ch03__copy sv-reveal">
                <p className="sv-ch-desc">{ch03.description}</p>

                <ul
                  className="sv-cap-list sv-cap-list--stack"
                  aria-label="Creative and branding capabilities"
                >
                  {ch03.capabilities.map((cap, idx) => (
                    <li key={cap}>
                      <span>{cap}</span>
                      <span
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontStyle: "italic",
                          color: "var(--slate)",
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="sv-cta-row">
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(
                      ch03.serviceParam
                    )}`}
                    className="sv-link-cta"
                  >
                    <span>{ch03.ctaLabel}</span>
                    <Arrow size={15} />
                  </Link>
                  <Link
                    href={`/services/${ch03.detailSlug}`}
                    className="sv-link-ghost"
                  >
                    <span>Full Scope</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 04 — DIGITAL PRODUCTS & PLATFORMS (Forest Ink)
            Interactive 3-Stage Evolution: Concept → Architecture → Live
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch04.id}`}
          data-chapter={ch04.id}
          className="sv-chapter sv-chapter--ink section--dark"
        >
          <div className="sv-wrap">
            <div className="sv-ch04__top sv-reveal">
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <span className="sv-num sv-ch04__num">{ch04.num}</span>
                  <span className="sv-kicker">
                    <i aria-hidden="true" />
                    {ch04.category}
                  </span>
                </div>
                <h2 className="sv-ch-title" style={{ marginTop: 10 }}>
                  {ch04.title}
                </h2>
              </div>
              <p className="sv-ch-desc">{ch04.description}</p>
            </div>

            <div className="sv-reveal">
              <ProductEcosystemVisual />
            </div>

            <div className="sv-ch01__foot sv-reveal">
              <ul
                className="sv-cap-list"
                aria-label="Digital product capabilities"
              >
                {ch04.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>

              <div className="sv-cta-row">
                <Link
                  href={`/contact?type=project&service=${encodeURIComponent(
                    ch04.serviceParam
                  )}`}
                  className="sv-link-cta"
                >
                  <span>{ch04.ctaLabel}</span>
                  <Arrow size={15} />
                </Link>
                <Link href="/work/joyvite" className="sv-link-ghost">
                  <span>Inspect Joyvite</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 05 — DIGITAL MARKETING & GROWTH (Warm Ivory)
            Reversed Visual-Left Campaign Collage + Editorial Right
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch05.id}`}
          data-chapter={ch05.id}
          className="sv-chapter sv-chapter--ivory"
        >
          <div className="sv-wrap">
            <div className="sv-ch05__grid">
              <div className="sv-reveal">
                <GrowthCampaignVisual />
              </div>

              <div className="sv-ch05__copy sv-reveal">
                <span className="sv-num sv-ch05__num">{ch05.num}</span>
                <span className="sv-kicker">
                  <i aria-hidden="true" />
                  {ch05.category}
                </span>
                <h2 className="sv-ch-title" style={{ marginTop: 14 }}>
                  {ch05.title}
                </h2>
                <p className="sv-ch-desc" style={{ marginTop: 18 }}>
                  {ch05.description}
                </p>

                <ul className="sv-cap-list" aria-label="Growth capabilities">
                  {ch05.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>

                <div className="sv-cta-row">
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(
                      ch05.serviceParam
                    )}`}
                    className="sv-link-cta"
                  >
                    <span>{ch05.ctaLabel}</span>
                    <Arrow size={15} />
                  </Link>
                  <Link
                    href={`/services/${ch05.detailSlug}`}
                    className="sv-link-ghost"
                  >
                    <span>Full Scope</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 06 — IT & TECHNOLOGY SOLUTIONS (Forest Ink)
            Full-Bleed Architectural Workspace Plate + Spatial Topology
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch06.id}`}
          data-chapter={ch06.id}
          className="sv-chapter sv-chapter--ink section--dark"
        >
          <div className="sv-wrap">
            <div className="sv-ch06__head sv-reveal">
              <div>
                <span className="sv-kicker">
                  <i aria-hidden="true" />
                  {ch06.category}
                </span>
                <h2 className="sv-ch-title" style={{ marginTop: 12 }}>
                  {ch06.title}
                </h2>
              </div>
              <span
                className="sv-num"
                style={{
                  fontSize: "clamp(3.6rem, 7vw, 6.4rem)",
                  color: "rgba(185, 231, 105, 0.88)",
                }}
              >
                {ch06.num}
              </span>
            </div>

            <div className="sv-ch06__grid">
              <div className="sv-reveal">
                <InfrastructureVisual />
              </div>

              <div className="sv-reveal">
                <p className="sv-ch-desc">{ch06.description}</p>

                <ul
                  className="sv-cap-list sv-cap-list--stack"
                  aria-label="IT and technology capabilities"
                >
                  {ch06.capabilities.map((cap, idx) => (
                    <li key={cap}>
                      <span>{cap}</span>
                      <span
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontStyle: "italic",
                          color: "var(--lime)",
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="sv-cta-row">
                  <Link
                    href={`/contact?type=project&service=${encodeURIComponent(
                      ch06.serviceParam
                    )}`}
                    className="sv-link-cta"
                  >
                    <span>{ch06.ctaLabel}</span>
                    <Arrow size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            CHAPTER 07 — AUTOMATION & DIGITAL TRANSFORMATION (Warm Ivory)
            Interactive Before / After Connected Workflow Canvas
            ───────────────────────────────────────────────────────── */}
        <section
          id={`service-${ch07.id}`}
          data-chapter={ch07.id}
          className="sv-chapter sv-chapter--ivory"
        >
          <div className="sv-wrap">
            <div className="sv-ch07__head sv-reveal">
              <div>
                <div className="sv-ch01__numrow">
                  <span className="sv-num sv-ch01__num">{ch07.num}</span>
                  <span className="sv-kicker">
                    <i aria-hidden="true" />
                    {ch07.category}
                  </span>
                </div>
                <h2 className="sv-ch-title">{ch07.title}</h2>
              </div>
              <p className="sv-ch-desc">{ch07.description}</p>
            </div>

            <div className="sv-reveal">
              <AutomationWorkflowVisual />
            </div>

            <div className="sv-ch07__foot sv-reveal">
              <ul className="sv-cap-list" aria-label="Automation capabilities">
                {ch07.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>

              <div className="sv-cta-row">
                <Link
                  href={`/contact?type=project&service=${encodeURIComponent(
                    ch07.serviceParam
                  )}`}
                  className="sv-link-cta"
                >
                  <span>{ch07.ctaLabel}</span>
                  <Arrow size={15} />
                </Link>
                <Link
                  href={`/services/${ch07.detailSlug}`}
                  className="sv-link-ghost"
                >
                  <span>Full Scope</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 08 — INTERACTIVE CAPABILITIES DISCIPLINE FIELD
          ═══════════════════════════════════════════════════════════ */}
      <section className="sv-section--ink section--dark" aria-label="Studio capabilities">
        <div className="sv-wrap">
          <div className="sv-caps__head sv-reveal">
            <div>
              <span className="sv-kicker">
                <i aria-hidden="true" />
                FULL-SPECTRUM CRAFT
              </span>
              <h2 className="sv-caps__title">
                From the first idea to the <em>final experience.</em>
              </h2>
            </div>
            <p className="sv-caps__hint">
              Select or hover any discipline below to see how our strategy,
              design, engineering, and delivery connect into one cohesive build.
            </p>
          </div>

          <div
            className={`sv-caps__field sv-reveal${
              activeDisciplineId ? " has-active" : ""
            }`}
            role="listbox"
            aria-label="Technical and creative capabilities"
          >
            {CAPABILITY_DISCIPLINES.map((disc, idx) => {
              const isActive = disc.id === activeDiscipline.id;
              const isLinked = activeDiscipline.links.includes(disc.id);
              return (
                <button
                  key={disc.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`sv-disc-btn${isActive ? " is-active" : ""}${
                    isLinked ? " is-linked" : ""
                  }`}
                  onMouseEnter={() => setActiveDisciplineId(disc.id)}
                  onFocus={() => setActiveDisciplineId(disc.id)}
                  onClick={() => setActiveDisciplineId(disc.id)}
                >
                  <small>{String(idx + 1).padStart(2, "0")}</small>
                  <span>{disc.label}</span>
                </button>
              );
            })}
          </div>

          <div className="sv-caps__readout" aria-live="polite">
            <span className="sv-caps__phase">
              {activeDiscipline.phase} · {activeDiscipline.label}
            </span>
            <p className="sv-caps__note">{activeDiscipline.note}</p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 09 — OUR PROCESS (Connected Scroll Timeline)
          ═══════════════════════════════════════════════════════════ */}
      <section className="sv-section--ivory" aria-label="Our process">
        <div className="sv-wrap">
          <div className="sv-proc__head sv-reveal">
            <span className="sv-kicker">
              <i aria-hidden="true" />
              HOW WE WORK
            </span>
            <h2 className="sv-proc__title">
              A thoughtful process. <em>Meaningful results.</em>
            </h2>
          </div>

          <div ref={processWrapRef} className="sv-proc__rail-wrap sv-reveal">
            <div className="sv-proc__line" aria-hidden="true">
              <div className="sv-proc__line-fill" />
            </div>

            <div className="sv-proc__steps">
              {EDITORIAL_PROCESS.map((step, idx) => {
                const active = idx === activeStepIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    className={`sv-proc__step${active ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveStepIdx(idx)}
                    onFocus={() => setActiveStepIdx(idx)}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    <span className="sv-proc__dot" aria-hidden="true" />
                    <span className="sv-proc__num">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.summary}</p>
                    <span className="sv-proc__output">{step.output}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 10 — ENGAGEMENT MODELS (Minimal Architectural Rows)
          ═══════════════════════════════════════════════════════════ */}
      <section className="sv-engage" aria-label="Engagement models">
        <div className="sv-wrap">
          <div className="sv-engage__head sv-reveal">
            <div>
              <span className="sv-kicker">
                <i aria-hidden="true" />
                WORKING WITH MAGALAS
              </span>
              <h2 className="sv-engage__title">Engagement Models</h2>
            </div>
            <p className="sv-ch-desc" style={{ maxWidth: "38ch" }}>
              Clear collaboration structured around your goals — never rigid
              templates or hidden scope.
            </p>
          </div>

          <div className="sv-engage__list sv-reveal">
            {ENGAGEMENT_MODELS.map((model) => (
              <Link
                key={model.num}
                href={model.href}
                className="sv-engage__row"
              >
                <span className="sv-engage__num">{model.num}</span>
                <div>
                  <h3 className="sv-engage__name">{model.title}</h3>
                  <span className="sv-engage__meta">{model.meta}</span>
                </div>
                <p className="sv-engage__desc">{model.description}</p>
                <span className="sv-engage__arrow" aria-hidden="true">
                  <Arrow size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 11 — FINAL CLOSING CTA (Forest Ink Monolith)
          ═══════════════════════════════════════════════════════════ */}
      <section className="sv-final section--dark" aria-label="Start a project">
        <div className="sv-final__horizon" aria-hidden="true" />
        <div className="sv-wrap">
          <div className="sv-final__inner sv-reveal">
            <span className="sv-kicker">
              <i aria-hidden="true" />
              LET&apos;S BUILD TOGETHER
            </span>
            <h2 className="sv-final__title">
              Have something in mind?
              <br />
              Let&apos;s <em>make it happen.</em>
            </h2>
            <p className="sv-final__copy">
              Tell us about your idea, business, or challenge. Let&apos;s
              explore how technology and design can help.
            </p>

            <div className="sv-final__actions">
              <Link
                href="/contact?type=project"
                className="sv-final__btn-primary"
              >
                <span>Start a Project</span>
                <Arrow size={16} />
              </Link>
              <a
                href={whatsappLink(
                  "Hello MAGALAS, I explored your Services page and would like to discuss a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sv-final__btn-wa"
              >
                <WhatsAppIcon size={17} />
                <span>Talk to Us on WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
