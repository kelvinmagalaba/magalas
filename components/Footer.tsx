"use client";

import Link from "next/link";
import { CONTACT, whatsappLink } from "@/lib/data";
import { BrandMark } from "./Header";
import { LanguageToggle, useLanguage } from "./LanguageContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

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
            <p className="muted mt-s" style={{ maxWidth: "34ch", fontSize: 15 }}>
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
            </ul>
          </div>

          <div>
            <p className="footer__h">{t.footer.colServices}</p>
            <ul className="footer__links">
              <li>
                <Link href="/services/website-design-development">
                  Website Design &amp; Development
                </Link>
              </li>
              <li>
                <Link href="/services/business-management-systems">
                  Software &amp; Business Systems
                </Link>
              </li>
              <li>
                <Link href="/services/graphic-design-branding">
                  Creative Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link href="/services/digital-products-platforms">
                  Digital Products &amp; Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing-seo">
                  Digital Marketing &amp; Growth
                </Link>
              </li>
              <li>
                <Link href="/services/business-hardware-it">
                  IT &amp; Technology Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/business-automation">
                  Automation &amp; Digital Transformation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__h">{t.footer.colConnect}</p>
            <ul className="footer__links">
              <li>
                <Link href="/contact?type=project">Contact MAGALAS</Link>
              </li>
              <li>
                <Link href="/contact?type=consultation">Book a Consultation</Link>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener">
                  WhatsApp ({CONTACT.phoneDisplay}) →
                </a>
              </li>
              <li>
                <a href={`tel:+${CONTACT.whatsapp}`}>Call ({CONTACT.phoneDisplay})</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>Email ({CONTACT.email})</a>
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
            © {year} MAGALAS. {t.footer.rights} ·{" "}
            <strong style={{ color: "var(--ivory)", fontWeight: 600 }}>
              {t.footer.signature}
            </strong>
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
