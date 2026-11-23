"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT, whatsappLink } from "@/lib/data";
import { useLanguage } from "./LanguageContext";
import { Arrow, ArrowUpRight, WhatsAppIcon } from "./ui";

const SERVICE_OPTIONS = [
  "Web Development",
  "Software & BMS",
  "UI/UX Design",
  "Automation",
  "Branding",
  "Hardware & IT",
];

const TIMELINE_OPTIONS = [
  "2–4 Weeks",
  "1–3 Months",
  "Long-Term Partner",
  "Exploring Scope",
];

function AlertIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" strokeLinecap="square" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
      <line x1="12" y1="8" x2="12" y2="12.5" stroke="currentColor" strokeWidth="1.9" />
      <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  );
}

export default function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [services, setServices] = useState<string[]>(["Web Development"]);
  const [timeline, setTimeline] = useState("1–3 Months");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    form?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "sent" || !formCardRef.current) return;
    const el = formCardRef.current;
    const targetTop = Math.max(
      0,
      window.scrollY + el.getBoundingClientRect().top - 108
    );
    if (window.__lenis) {
      window.__lenis.resize();
      window.__lenis.scrollTo(targetTop, { duration: 0.45 });
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, [status]);

  const toggleService = (item: string) => {
    setServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const copyStudioEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      // ignore clipboard errors
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;

    const nextErrors: { name?: string; email?: string; form?: string } = {};
    if (!name.trim()) nextErrors.name = t.contact.nameError;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contact.emailError;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services,
          timeline,
          message: message.trim(),
          company_website: hp,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        field?: "name" | "email";
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("idle");
        if (res.status === 429) {
          setErrors({ form: t.contact.rateLimitError });
        } else if (data.field === "name") {
          setErrors({ name: t.contact.nameError });
        } else if (data.field === "email") {
          setErrors({ email: t.contact.emailError });
        } else {
          setErrors({ form: t.contact.genericError });
        }
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("idle");
      setErrors({ form: t.contact.genericError });
    }
  };

  const waSummary = whatsappLink(
    `Hello MAGALAS, I'm ${name || "reaching out"} (${email}${phone ? `, ${phone}` : ""}). Interested in: ${services.join(", ") || "Digital solution"} · Timeline: ${timeline}. ${message}`
  );

  return (
    <section
      id="contact"
      className="section section--dark contact--desk"
      aria-labelledby="contact-title"
    >
      <div className="container ct-grid">
        {/* Left Studio Contact Desk */}
        <div className="ct-left">
          <p className="eyebrow">
            {t.contact.eyebrow}
          </p>
          <h1 id="contact-title" className="h2 contact__title mt-s">
            {t.contact.headingLines.map((line, i) => (
              <span key={i} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="lead muted contact__lead">
            {t.contact.intro}
          </p>

          {/* Direct Channels */}
          <div className="ct-channels">
            <div className="ct-channel hover-card">
              <div>
                <span className="ct-channel__label">{t.contact.emailDesk}</span>
                <a href={`mailto:${CONTACT.email}`} className="ct-channel__val">
                  {CONTACT.email}
                </a>
              </div>
              <button
                type="button"
                className="ct-copy-btn"
                onClick={copyStudioEmail}
              >
                {copiedEmail ? t.contact.copied : t.contact.copyEmail}
              </button>
            </div>

            <div className="ct-channel hover-card">
              <div>
                <span className="ct-channel__label">{t.contact.whatsappLabel}</span>
                <a href={`tel:+${CONTACT.whatsapp}`} className="ct-channel__val">
                  {CONTACT.phoneDisplay}
                </a>
                <span className="ct-channel__note">{t.contact.placeholderNote}</span>
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                className="btn btn--primary btn--sm"
              >
                <WhatsAppIcon size={17} /> {t.contact.chat} <Arrow />
              </a>
            </div>

            <div className="ct-channel ct-channel--location">
              <div>
                <span className="ct-channel__label">{t.contact.locationLabel}</span>
                <p className="ct-channel__val">{t.contact.locationText}</p>
              </div>
              <span className="ct-status">
                <i aria-hidden="true" /> {t.contact.replies}
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="ct-socials-wrap">
            <span className="ct-channel__label">{t.contact.socialsLabel}</span>
            <div className="ct-socials">
              {CONTACT.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener"
                  className="ct-social-pill"
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Elevated Warm Ivory Form Card */}
        <div
          ref={formCardRef}
          className={`form-card ct-form-card bg-ivory${status === "sent" ? " ct-form-card--sent" : ""}`}
        >
          {status === "sent" ? (
            <div className="form__success" role="status" aria-live="polite">
              <div className="form__check" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="#172923"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
              <h3 className="h3">
                {t.contact.sentTitlePrefix} {name}.
              </h3>
              <p className="muted">
                {t.contact.sentBody} <strong>{email}</strong>.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                <a
                  href={waSummary}
                  target="_blank"
                  rel="noopener"
                  className="btn btn--primary btn--sm"
                >
                  {t.contact.continueWa} <Arrow />
                </a>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setStatus("idle");
                    setMessage("");
                  }}
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form className="form ct-form" onSubmit={handleSubmit} noValidate>
              <div className="ct-form__head">
                <p className="ct-form__kicker">{t.contact.formKicker}</p>
                <h3>{t.contact.formHeading}</h3>
              </div>

              {errors.form && (
                <p className="field__error-row field__error-row--box" role="alert">
                  <AlertIcon />
                  <span>{errors.form}</span>
                </p>
              )}

              {/* Honeypot */}
              <input
                type="text"
                name="company_website"
                className="hp"
                tabIndex={-1}
                autoComplete="off"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
              />

              <div className="ct-form__row">
                <div className="field">
                  <input
                    id="c-name"
                    type="text"
                    className="field__input"
                    placeholder=" "
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "c-name-err" : undefined}
                    required
                  />
                  <label htmlFor="c-name" className="field__label">
                    {t.contact.nameLabel}
                  </label>
                  {errors.name && (
                    <p id="c-name-err" className="field__error-row" role="alert">
                      <AlertIcon />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="field">
                  <input
                    id="c-email"
                    type="email"
                    className="field__input"
                    placeholder=" "
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "c-email-err" : undefined}
                    required
                  />
                  <label htmlFor="c-email" className="field__label">
                    {t.contact.emailLabel}
                  </label>
                  {errors.email && (
                    <p id="c-email-err" className="field__error-row" role="alert">
                      <AlertIcon />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <input
                  id="c-phone"
                  type="tel"
                  className="field__input"
                  placeholder=" "
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <label htmlFor="c-phone" className="field__label">
                  {t.contact.phoneLabel}
                </label>
              </div>

              <fieldset className="fieldset">
                <legend>{t.contact.servicesLegend}</legend>
                <div className="chips">
                  {SERVICE_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="chip"
                      aria-pressed={services.includes(item)}
                      onClick={() => toggleService(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="fieldset">
                <legend>{t.contact.timelineLegend}</legend>
                <div className="chips">
                  {TIMELINE_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="chip"
                      aria-pressed={timeline === item}
                      onClick={() => setTimeline(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <textarea
                  id="c-msg"
                  className="field__input"
                  placeholder=" "
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <label htmlFor="c-msg" className="field__label">
                  {t.contact.briefLabel}
                </label>
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--block"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <span className="spinner" aria-hidden="true" /> {t.contact.submitting}
                  </>
                ) : (
                  <>
                    {t.contact.submit} <Arrow />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
