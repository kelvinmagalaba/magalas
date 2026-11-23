"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  NAV,
  WEBSITES_MEGA,
  TOOLS_MEGA,
  SERVICES_MEGA,
  WEBSITE_SHOWCASE,
  PROJECTS,
  SERVICES,
  CONTACT,
  whatsappLink,
} from "@/lib/data";
import { LanguageToggle, useLanguage } from "./LanguageContext";
import { Arrow, ArrowUpRight } from "./ui";

export function BrandMark({
  height,
  size,
  variant = "ink",
}: {
  height?: number;
  size?: number;
  variant?: "ink" | "ivory";
}) {
  const h = height ?? size ?? 20;
  const w = Math.round(h * (260 / 156));
  return (
    <img
      src={
        variant === "ivory"
          ? "/images/logo/magalas-mark-ivory.png"
          : "/images/logo/magalas-mark-ink.png"
      }
      alt=""
      width={w}
      height={h}
      style={{ width: `${w}px`, height: `${h}px` }}
      aria-hidden="true"
      className="brand-mark brand-mark--img"
    />
  );
}

function LinearServiceIcon({ type }: { type: (typeof SERVICES_MEGA)[number]["icon"] }) {
  switch (type) {
    case "web":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" stroke="currentColor" strokeWidth="1.75" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "system":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.75" />
          <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 17.5h7M17.5 14v7" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "uiux":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="11" y="11" width="9" height="9" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "marketing":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <polyline points="4 17 9 12 13 15 20 7" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "hardware":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <rect x="3" y="4" width="18" height="7" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="13" width="18" height="7" stroke="currentColor" strokeWidth="1.75" />
          <line x1="7" y1="7.5" x2="9" y2="7.5" stroke="currentColor" strokeWidth="1.75" />
          <line x1="7" y1="16.5" x2="9" y2="16.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "automation":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8.5 11.2 15.5 7.8M8.5 12.8 15.5 16.2" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
  }
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [solid, setSolid] = useState(false);
  const [darkNav, setDarkNav] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [activeMega, setActiveMega] = useState<"websites" | "tools" | "services" | null>(
    null
  );
  const [hoveredWebIdx, setHoveredWebIdx] = useState(0);
  const [hoveredToolIdx, setHoveredToolIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const closeTimer = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mmenuRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const isSolid = sy > window.innerHeight * 0.14 || sy > 90;
      setSolid(isSolid);
      const darkEls = document.querySelectorAll<HTMLElement>(
        ".section--dark, .footer"
      );
      let hitDark = false;
      for (let i = 0; i < darkEls.length; i++) {
        const r = darkEls[i].getBoundingClientRect();
        if (r.top <= 37 && r.bottom > 37) {
          hitDark = true;
          break;
        }
      }
      setOverDark(hitDark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const syncDarkNav = () => {
      setDarkNav(document.body.classList.contains("dark-nav"));
    };
    syncDarkNav();
    const obs = new MutationObserver(syncDarkNav);
    obs.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setOpenMenu(false);
    setActiveMega(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const locked = openMenu || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    if (locked) window.__lenis?.stop();
    else window.__lenis?.start();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(false);
        setActiveMega(null);
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Tab" && openMenu && mmenuRef.current) {
        const focusables = mmenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  const openMegaMenu = (which: "websites" | "tools" | "services") => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setActiveMega(which);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActiveMega(null), 160);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLabel = (href: string, fallback: string) => {
    if (href === "/websites") return t.nav.websites;
    if (href === "/tools") return t.nav.tools;
    if (href === "/inspiration") return t.nav.inspiration;
    if (href === "/work") return t.nav.work;
    if (href === "/services") return t.nav.services;
    if (href === "/about") return t.nav.about;
    if (href === "/contact") return t.nav.contact;
    return fallback;
  };

  // Instant search across Websites, Tools, Projects, Services
  const q = query.trim().toLowerCase();
  const searchResults = [
    ...WEBSITE_SHOWCASE.map((w) => ({
      type: "Website Prompt",
      title: w.title,
      sub: `${w.category} · ${w.description}`,
      href: `/websites/${w.slug}`,
    })),
    ...TOOLS_MEGA.map((tItem) => ({
      type: "Creative Tool",
      title: tItem.title,
      sub: tItem.desc,
      href: tItem.href,
    })),
    ...PROJECTS.map((p) => ({
      type: `Project (${p.tag})`,
      title: p.title,
      sub: p.summary,
      href: `/work/${p.slug}`,
    })),
    ...SERVICES.map((s) => ({
      type: "Service",
      title: s.title,
      sub: s.short,
      href: `/services/${s.slug}`,
    })),
  ].filter(
    (item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.sub.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
  );

  const isHome = pathname === "/";
  const isDarkTopRoute =
    pathname.startsWith("/websites") ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/contact");
  const useDark = (darkNav || (solid && overDark) || (!solid && isDarkTopRoute)) && !activeMega;
  const headerClass = [
    "header",
    (!isDarkTopRoute && !solid && !useDark && !activeMega) ? "is-light-hero" : "",
    useDark ? "is-dark-nav" : "",
    (solid || activeMega) && !useDark ? "is-solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const logoVariant: "ink" | "ivory" = useDark ? "ivory" : "ink";

  return (
    <>
      <header className={headerClass} onMouseLeave={scheduleCloseMega}>
        <div className="container header__inner">
          {/* Left: MAGALAS supplied symbol + wordmark */}
          <Link href="/" className="logo" aria-label="MAGALAS home">
            <BrandMark height={21} variant={logoVariant} />
            <span>MAGALAS</span>
            <span className="logo__dot" />
          </Link>

          {/* Center: Navigation Links */}
          <nav className="nav" aria-label="Primary">
            <ul className="nav__list">
              {NAV.map((item) => {
                const mega = item.hasMega;
                const expanded = mega && activeMega === mega;
                return (
                  <li
                    key={item.href}
                    className="nav__item"
                    onMouseEnter={() =>
                      mega ? openMegaMenu(mega) : setActiveMega(null)
                    }
                  >
                    <Link
                      href={item.href}
                      className={`nav__link${expanded ? " is-open" : ""}`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      aria-expanded={mega ? !!expanded : undefined}
                      onFocus={() => mega && openMegaMenu(mega)}
                    >
                      <span>{navLabel(item.href, item.label)}</span>
                      {mega && (
                        <svg
                          className="nav__chev"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="square"
                          />
                        </svg>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Search icon + Start a project CTA + Mobile menu button */}
          <div className="header__actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search websites, tools and projects (Ctrl+K)"
              onClick={() => setSearchOpen(true)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.9"
                />
                <path
                  d="M20 20l-3.8-3.8"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="square"
                />
              </svg>
              <span className="icon-btn__kbd">⌘K</span>
            </button>

            <div className="header__cta">
              <Link href="/start" className="btn btn--primary btn--sm">
                {t.nav.startProject} <Arrow />
              </Link>
            </div>

            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpenMenu(true)}
              aria-expanded={openMenu}
              aria-controls="mobile-menu"
            >
              {t.nav.menu} <span className="menu-btn__bars" />
            </button>
          </div>
        </div>

        {/* Mega Menus: Websites, Tools & Services (6 numbered divisions) */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              key={activeMega}
              className="mega"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
              onMouseEnter={() => {
                if (closeTimer.current) window.clearTimeout(closeTimer.current);
              }}
              onMouseLeave={scheduleCloseMega}
            >
              <div className="container">
                {activeMega === "websites" && (
                  <div className="mega__grid">
                    <div>
                      <p className="mega__eyebrow">{t.nav.websitesMegaEyebrow}</p>
                      <div className="mega__links">
                        {WEBSITES_MEGA.map((w, idx) => (
                          <Link
                            key={w.title}
                            href={w.href}
                            className={`mega__item${
                              hoveredWebIdx === idx ? " is-active" : ""
                            }`}
                            onMouseEnter={() => setHoveredWebIdx(idx)}
                            onClick={() => setActiveMega(null)}
                          >
                            <div>
                              <span className="mega__title">
                                {w.title}
                                <span className="mega__tag">{w.tag}</span>
                              </span>
                              <span className="mega__desc">{w.desc}</span>
                            </div>
                            <Arrow size={15} />
                          </Link>
                        ))}
                      </div>
                      <div className="mega__foot">
                        <Link
                          href="/websites"
                          className="btn btn--primary btn--sm"
                          onClick={() => setActiveMega(null)}
                        >
                          Browse All Websites <Arrow />
                        </Link>
                      </div>
                    </div>

                    <div className="mega__preview">
                      <div className="mega__browser">
                        <div className="mega__dots">
                          <i />
                          <i />
                          <i />
                          <span>
                            {WEBSITES_MEGA[hoveredWebIdx]?.title ??
                              "Website Preview"}
                          </span>
                        </div>
                        <div className="mega__screen">
                          <img
                            src={
                              WEBSITES_MEGA[hoveredWebIdx]?.image ??
                              "/images/websites/web-hotel.jpg"
                            }
                            alt={WEBSITES_MEGA[hoveredWebIdx]?.title ?? ""}
                          />
                        </div>
                      </div>
                      <p className="mega__caption">
                        Interactive viewport previews, live theme customiser &amp;
                        copyable prompts.
                      </p>
                    </div>
                  </div>
                )}

                {activeMega === "tools" && (
                  <div className="mega__grid">
                    <div>
                      <p className="mega__eyebrow">{t.nav.toolsMegaEyebrow}</p>
                      <div className="mega__links">
                        {TOOLS_MEGA.map((toolItem, idx) => (
                          <Link
                            key={toolItem.slug}
                            href={toolItem.href}
                            className={`mega__item${
                              hoveredToolIdx === idx ? " is-active" : ""
                            }`}
                            onMouseEnter={() => setHoveredToolIdx(idx)}
                            onClick={() => setActiveMega(null)}
                          >
                            <div>
                              <span className="mega__title">
                                {toolItem.title}
                                <span className="mega__tag">{toolItem.badge}</span>
                              </span>
                              <span className="mega__desc">{toolItem.desc}</span>
                            </div>
                            <Arrow size={15} />
                          </Link>
                        ))}
                      </div>
                      <div className="mega__foot">
                        <Link
                          href="/tools"
                          className="btn btn--primary btn--sm"
                          onClick={() => setActiveMega(null)}
                        >
                          Explore All Tools <Arrow />
                        </Link>
                      </div>
                    </div>

                    <div className="mega__preview">
                      <div className="mega__lab">
                        <div className="mega__lab-top">
                          <span className="eyebrow">Live Motion Specimen</span>
                          <span className="mega__tag">60 FPS</span>
                        </div>
                        <div
                          key={hoveredToolIdx}
                          className="mega__lab-stage"
                        >
                          <p className="mega__lab-kicker">
                            {TOOLS_MEGA[hoveredToolIdx]?.badge} ·{" "}
                            {TOOLS_MEGA[hoveredToolIdx]?.title}
                          </p>
                          <p className="mega__lab-word">
                            <span>Motion</span> <em>Crafted</em>{" "}
                            <span>With</span> <span>Intent.</span>
                          </p>
                          <div className="mega__lab-bar">
                            <span />
                          </div>
                        </div>
                        <p className="mega__caption">
                          {TOOLS_MEGA[hoveredToolIdx]?.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeMega === "services" && (
                  <div className="mega--services">
                    <div className="mega--services__head">
                      <p className="mega__eyebrow">{t.nav.servicesMegaEyebrow}</p>
                      <Link
                        href="/services"
                        className="btn btn--primary btn--sm"
                        onClick={() => setActiveMega(null)}
                      >
                        {t.nav.servicesMegaAll} <Arrow />
                      </Link>
                    </div>
                    <div className="mega--services__grid">
                      {SERVICES_MEGA.map((svc) => (
                        <Link
                          key={svc.num}
                          href={svc.href}
                          className="mega-svc"
                          onClick={() => setActiveMega(null)}
                        >
                          <div className="mega-svc__top">
                            <span className="mega-svc__num">{svc.num}</span>
                            <span className="mega-svc__icon">
                              <LinearServiceIcon type={svc.icon} />
                            </span>
                          </div>
                          <strong className="mega-svc__title">{svc.title}</strong>
                          <span className="mega-svc__desc">{svc.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Instant Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Search MAGALAS"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="search-modal"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="search-modal__bar">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M20 20l-3.8-3.8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  className="search-modal__input"
                  placeholder={t.nav.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  type="button"
                  className="chip"
                  onClick={() => setSearchOpen(false)}
                >
                  ESC
                </button>
              </div>

              <div className="search-modal__list">
                {searchResults.slice(0, 10).map((item) => (
                  <button
                    key={`${item.type}-${item.title}`}
                    type="button"
                    className="search-modal__row"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(item.href);
                    }}
                  >
                    <div>
                      <span className="search-modal__badge">{item.type}</span>
                      <p className="search-modal__title">{item.title}</p>
                      <p className="search-modal__sub">{item.sub}</p>
                    </div>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
                {searchResults.length === 0 && (
                  <p className="muted" style={{ padding: "24px 8px" }}>
                    No matching items found. Try &ldquo;Hotel&rdquo;,
                    &ldquo;Text Animations&rdquo;, &ldquo;JoyVite&rdquo; or
                    &ldquo;POS&rdquo;.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen Animated Mobile Menu (Focus-Trapped & Swipe-Down Dismissible) */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            ref={mmenuRef}
            id="mobile-menu"
            className="mmenu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            onTouchStart={(e) => {
              touchStartY.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartY.current === null) return;
              const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
              if (endY - touchStartY.current > 72) {
                setOpenMenu(false);
              }
              touchStartY.current = null;
            }}
          >
            <div className="mmenu__top">
              <Link href="/" className="logo" aria-label="MAGALAS home">
                <BrandMark height={20} variant="ivory" />
                <span>MAGALAS</span>
                <span className="logo__dot" />
              </Link>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="menu-btn"
                  onClick={() => {
                    setOpenMenu(false);
                    setSearchOpen(true);
                  }}
                >
                  {t.nav.search}
                </button>
                <button
                  type="button"
                  className="menu-btn"
                  onClick={() => setOpenMenu(false)}
                  autoFocus
                >
                  {t.nav.close} ✕
                </button>
              </div>
            </div>

            <ul className="mmenu__list">
              {[
                { num: "01", label: t.nav.services, href: "/services", sub: "Web, Systems & Automation" },
                { num: "02", label: t.nav.work, href: "/work", sub: "Case Studies" },
                { num: "03", label: t.nav.websites, href: "/websites", sub: "Prompts & Live Demos" },
                { num: "04", label: t.nav.tools, href: "/tools", sub: "Motion & Shaders" },
                { num: "05", label: t.nav.about, href: "/about", sub: "Studio Story" },
                { num: "06", label: t.footer.insights, href: "/insights", sub: "Articles & Guides" },
                { num: "07", label: t.nav.contact, href: "/contact", sub: "Get in Touch" },
              ].map((item, i) => (
                <motion.li
                  key={item.href}
                  className="mmenu__item"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + i * 0.035,
                    duration: 0.34,
                    ease: [0.2, 0.7, 0.2, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={`mmenu__link${isActive(item.href) ? " is-active" : ""}`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    <span className="mmenu__num">{item.num}</span>
                    <span className="mmenu__label">{item.label}</span>
                    <span className="mmenu__sub">{item.sub}</span>
                    <span className="mmenu__go" aria-hidden="true">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="mmenu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
            >
              <div className="mmenu__actions">
                <Link href="/start" className="btn btn--primary">
                  {t.nav.startProject} <Arrow size={15} />
                </Link>
                <a
                  href={whatsappLink()}
                  className="btn btn--outline"
                  target="_blank"
                  rel="noopener"
                >
                  {t.mobileBar.whatsapp}
                </a>
              </div>
              <div className="mmenu__foot-meta">
                <div className="mmenu__contact">
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
                <LanguageToggle dark />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
