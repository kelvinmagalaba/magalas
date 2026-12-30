"use client";

import Link from "next/link";
import { CONTACT, whatsappLink, SERVICES_MEGA } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/config";
import { BrandMark } from "./Header";
import { LanguageToggle, useLanguage } from "./LanguageContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, lang } = useLanguage();

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <Link href="/" className="logo" aria-label="MAGALAS home">
              <BrandMark height={22} variant="ivory" />
              <span>MAGALAS</span>
              <span className="logo__dot" />
            </Link>
            <p
              className="muted mt-s"
              style={{ maxWidth: "34ch", fontSize: 15 }}
            >
              {t.footer.tagline}
            </p>
          </div>

          <div className="footer__top-actions">
            <LanguageToggle dark />
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={scrollToTop}
            >
              {t.footer.backToTop}
            </button>
          </div>
        </div>

        {/* 4 Structured Groups */}
        <div className="footer__cols">
          <div>
            <p className="footer__h">{t.footer.colMagalas}</p>
            <ul className="footer__links">
              <li>
                <Link href="/about">{t.footer.about}</Link>
              </li>
              {SITE_CONFIG.profileUrl && (
                <li>
                  <a href={SITE_CONFIG.profileUrl} download>
                    {lang === "sw" ? "Wasifu wa kampuni" : "Company profile"}{" "}
                    (PDF)
                  </a>
                </li>
              )}
              <li>
                <Link href="/#process">{t.footer.approach}</Link>
              </li>
              <li>
                <Link href="/insights">{t.footer.insights}</Link>
              </li>
              <li>
                <Link href="/industries">{t.footer.industries}</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__h">{t.footer.colExplore}</p>
            <ul className="footer__links">
              <li>
                <Link href="/websites">{t.footer.websites}</Link>
              </li>
              <li>
                <Link href="/work">{t.footer.work}</Link>
              </li>
              <li>
                <Link href="/tools">{t.footer.tools}</Link>
              </li>
              <li>
                <Link href="/inspiration">{t.nav.inspiration}</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__h">{t.footer.colServices}</p>
            <ul className="footer__links">
              {SERVICES_MEGA.map((item) => (
                <li key={item.slug}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__h">{t.footer.colConnect}</p>
            <ul className="footer__links">
              <li>
                <Link href="/contact?type=project">Contact MAGALAS</Link>
              </li>
              <li>
                <Link href="/contact?type=consultation">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener">
                  WhatsApp ({CONTACT.phoneDisplay}) →
                </a>
              </li>
              <li>
                <a href={`tel:+${CONTACT.whatsapp}`}>
                  Call ({CONTACT.phoneDisplay})
                </a>
              </li>
              <li>
                {!SITE_CONFIG.isEmailPlaceholder ? (
                  <a href={`mailto:${CONTACT.email}`}>
                    Email ({CONTACT.email})
                  </a>
                ) : (
                  <Link href="/contact#project-inquiry">Online enquiry</Link>
                )}
              </li>
              {CONTACT.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__mark-wrap" aria-hidden="true">
        <p className="footer__mark">
          {"MAGALAS".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
      </div>

      <div className="container">
        <div className="footer__bottom">
          <span>
            © {year} MAGALAS. {t.footer.rights}
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy">{t.footer.privacy}</Link>
            <Link href="/terms">{t.footer.terms}</Link>
            <button
              type="button"
              onClick={scrollToTop}
              style={{ color: "var(--lime)", fontWeight: 500 }}
            >
              {t.footer.backToTop}
            </button>
          </nav>
          <span>{CONTACT.location}</span>
        </div>
      </div>
    </footer>
  );
}
