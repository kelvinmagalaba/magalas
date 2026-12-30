"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, SERVICES, WEBSITE_SHOWCASE } from "@/lib/data";
import { lab, labUrl, studies, studioLinks, studyImage } from "@/lib/studio";
import { LanguageToggle, useLanguage } from "./LanguageContext";
import { Arrow, ArrowUpRight } from "./ui";
import Overlay from "./Overlay";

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

const searchEntries = [
  ...studioLinks.map(([href, name, sw]) => [name, "MAGALAS", href, sw]),
  ["About", "Agency", "/about", "Kuhusu"],
  ["Project enquiry", "Contact", "/contact?type=project", "WhatsApp Wasiliana"],
  ...SERVICES.map((s) => [s.title, "Service", "/services/" + s.slug, s.short]),
  ...PROJECTS.map((s) => [s.title, "Project", "/work/" + s.slug, s.summary]),
  ...studies.map((s) => [
    s.name,
    "Website concept",
    "/websites?site=" + s.id,
    s.category + " " + s.intro,
  ]),
  ...lab.map(([id, name, desc]) => [name, "Creative tool", labUrl(id), desc]),
  ...WEBSITE_SHOWCASE.map((s) => [
    s.title,
    "Demo",
    "/websites/" + s.slug,
    s.description,
  ]),
];
function Search({ close }: { close: () => void }) {
  const [query, q] = useState("");
  const results = searchEntries.filter((v) =>
    v.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Overlay label="Search MAGALAS" kind="mx-search" close={close}>
      <input
        type="search"
        data-focus=""
        aria-label="Search"
        value={query}
        onChange={(e) => q(e.target.value)}
        placeholder="Websites, tools, services…"
      />
      {!results.length && (
        <p role="status">No match. Try “website”, “motion” or “JoyVite”.</p>
      )}
      <div>
        {results.slice(0, query ? 50 : 8).map(([name, area, href]) => (
          <Link key={href} href={href} onClick={close}>
            <span>{name}</span>
            <small>{area}</small>
            <Arrow size={19} />
          </Link>
        ))}
      </div>
    </Overlay>
  );
}
const collections = [
  [
    ["inspiration", "Website inspiration", "/websites"],
    ...studies.map((s) => [
      s.id,
      s.category +
        (["Business", "Portfolio", "SaaS"].includes(s.category)
          ? " websites"
          : ""),
      "/websites?site=" + s.id,
    ]),
  ],
  lab
    .filter((t) => t[0] !== "visual")
    .map(([id, name]) => [id, name, labUrl(id)]),
];
function Mega({ index, close }: { index: number; close: () => void }) {
  const items = collections[index];
  const [spot, set] = useState(1);
  const [id, name, href] = items[spot];
  return (
    <div className="mx-mega" id={"mega-" + index}>
      <div>
        <p className="mx-label">
          {index ? "Creative tools" : "Find a website"}
        </p>
        <div className="mx-cats">
          {items.map(([id, label, url], idx) => (
            <Link
              href={url}
              key={id}
              onClick={close}
              onMouseEnter={() => set(idx)}
              onFocus={() => set(idx)}
            >
              {label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
        <Link
          href={index ? "/tools" : "/websites"}
          onClick={close}
          className="mx-line"
        >
          {index ? "Explore all tools" : "Browse all websites"}
          <Arrow size={19} />
        </Link>
      </div>
      <Link href={href} className="mx-peek" onClick={close}>
        {index ? (
          <span key={id} className={"mx-mini mx-mini-" + id}>
            {["Aa", "◫", "⁙", "↖", "✳", "≋", "Aa"][spot]}
          </span>
        ) : (
          <img
            key={id}
            src={studyImage(studies[Math.max(0, spot - 1)])}
            alt=""
          />
        )}
        <small>
          {name}
          <ArrowUpRight size={18} />
        </small>
      </Link>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const sw = useLanguage().lang === "sw";
  const [solid, setSolid] = useState(false);
  const [overlay, show] = useState<"" | "menu" | "search">("");
  const [mega, setMega] = useState(-1);
  const timer = useRef<number>(0);
  const nav = useRef<HTMLElement>(null);
  function open(i: number) {
    clearTimeout(timer.current);
    setMega(i);
  }
  function close() {
    show("");
    open(-1);
  }
  function later() {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMega(-1), 180);
  }
  useEffect(() => {
    close();
  }, [path]);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 32);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        open(-1);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (document.querySelector("dialog[open]:not(.mx-menu,.mx-search)"))
          return;
        e.preventDefault();
        open(-1);
        show((current) => (current === "search" ? "" : "search"));
      }
    };
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) open(-1);
    };
    scroll();
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  if (path.startsWith("/concepts/")) return null;
  const start = sw ? "Anza mradi" : "Start a Project";
  return (
    <>
      <header
        className="studio-nav"
        data-solid={solid || path !== "/" || mega >= 0}
      >
        <div className="mx-wrap mx-navrow">
          <Link
            className="mx-brand"
            href="/"
            aria-label="MAGALAS home"
            onClick={close}
          >
            <BrandMark height={22} /> MAGALAS
          </Link>
          <nav
            aria-label="Primary"
            ref={nav}
            onMouseLeave={later}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) open(-1);
            }}
          >
            {studioLinks.map(([href, label, local], i) => (
              <div
                className="mx-item"
                key={href}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") open(i < 2 ? i : -1);
                }}
                onMouseLeave={later}
                onMouseEnter={() => clearTimeout(timer.current)}
              >
                <Link
                  onClick={close}
                  href={href}
                  aria-current={path.startsWith(href) ? "page" : undefined}
                >
                  {sw ? local : label}
                </Link>
                {i < 2 && (
                  <button
                    className="mx-drop"
                    aria-label={label + " menu"}
                    aria-expanded={mega === i}
                    aria-controls={mega === i ? "mega-" + i : undefined}
                    onClick={() => open(mega === i ? -1 : i)}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="m3 6 5 5 5-5" />
                    </svg>
                  </button>
                )}
                {mega === i && <Mega index={i} close={close} />}
              </div>
            ))}
          </nav>
          <div className="mx-navend">
            <button
              className="mx-searchbtn"
              aria-label="Search"
              onClick={() => {
                open(-1);
                show("search");
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>
            </button>
            <Link
              className="mx-btn"
              href="/contact?type=project"
              onClick={close}
            >
              {start}
              <ArrowUpRight size={19} />
            </Link>
            <button
              className="mx-mobile"
              aria-label="Menu"
              aria-expanded={overlay === "menu"}
              onClick={() => show("menu")}
            >
              {sw ? "Menyu" : "Menu"}
              <i />
            </button>
          </div>
        </div>
      </header>
      {overlay === "search" && <Search close={close} />}
      {overlay === "menu" && (
        <Overlay kind="mx-menu" label="MAGALAS" close={close}>
          <nav aria-label="Mobile">
            {[
              ...studioLinks,
              ["/about", "About", "Kuhusu"],
              ["/contact", "Contact", "Wasiliana"],
            ].map(([href, label, local], i) => (
              <Link
                href={href}
                key={href}
                onClick={close}
                style={{ animationDelay: i * 50 + "ms" }}
              >
                {sw ? local : label}
                <ArrowUpRight size={26} />
              </Link>
            ))}
          </nav>
          <div className="mx-menuend">
            <Link
              className="mx-btn"
              href="/contact?type=project"
              onClick={close}
            >
              {start}
              <ArrowUpRight size={18} />
            </Link>
            <LanguageToggle dark={false} />
          </div>
        </Overlay>
      )}
    </>
  );
}
