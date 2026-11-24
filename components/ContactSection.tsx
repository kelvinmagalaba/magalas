"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BUDGET_RANGE_OPTIONS,
  CONSULTATION_METHODS,
  DISCOVERY_SOURCE_OPTIONS,
  INQUIRY_SERVICE_OPTIONS,
  SITE_CONFIG,
  TIMELINE_OPTIONS,
  buildWhatsAppUrl,
} from "@/lib/config";
import { Arrow, ArrowUpRight, WhatsAppIcon } from "./ui";

type ContactTab = "project" | "consultation";

type FieldErrors = {
  full_name?: string;
  email?: string;
  service_category?: string;
  project_description?: string;
  meeting_topic?: string;
  preferred_date?: string;
  consent?: string;
  form?: string;
};

type SubmitReceipt = {
  kind: ContactTab;
  referenceNumber: string;
  receivedAt: string;
  storedInDatabase: boolean;
  emailDelivered: boolean;
};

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
  const [tab, setTab] = useState<ContactTab>("project");

  // Shared contact fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");

  // Project inquiry fields
  const [serviceCategory, setServiceCategory] = useState<string>(INQUIRY_SERVICE_OPTIONS[0]);
  const [projectDescription, setProjectDescription] = useState("");
  const [budgetRange, setBudgetRange] = useState<string>("Not sure yet");
  const [timeline, setTimeline] = useState<string>("Within 1 month");
  const [source, setSource] = useState<string>("Google");
  const [referenceUrl, setReferenceUrl] = useState("");

  // Consultation fields (honest request fallback when no external scheduler is connected)
  const [meetingTopic, setMeetingTopic] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeWindow, setPreferredTimeWindow] = useState("Morning (09:00 – 12:00)");
  const [timezone, setTimezone] = useState("Africa/Dar_es_Salaam (EAT)");
  const [meetingMethod, setMeetingMethod] = useState<string>(CONSULTATION_METHODS[0]);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [receipt, setReceipt] = useState<SubmitReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formCardRef = useRef<HTMLDivElement>(null);

  // Read ?type= and ?service= query params cleanly on mount + auto-detect user timezone
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) setTimezone(tz);
    } catch {
      // keep default timezone
    }

    const params = new URLSearchParams(window.location.search);
    const qType = params.get("type");
    if (qType === "consultation") setTab("consultation");
    else if (qType === "project") setTab("project");

    const qService = params.get("service");
    if (qService) {
      const match = INQUIRY_SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === qService.toLowerCase()
      );
      if (match) setServiceCategory(match);
    }
  }, []);

  useEffect(() => {
    if (status !== "sent" || !formCardRef.current) return;
    const el = formCardRef.current;
    const targetTop = Math.max(0, window.scrollY + el.getBoundingClientRect().top - 104);
    if (window.__lenis) {
      window.__lenis.resize();
      window.__lenis.scrollTo(targetTop, { duration: 0.45 });
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, [status]);

  const copyStudioEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
    } catch {
      // ignore clipboard errors
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const clearError = (key: keyof FieldErrors) => {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp || status === "sending") return;

    const nextErrors: FieldErrors = {};
    if (!fullName.trim()) nextErrors.full_name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (tab === "project") {
      if (!serviceCategory) nextErrors.service_category = "Please choose a service.";
      if (!projectDescription.trim() || projectDescription.trim().length < 10) {
        nextErrors.project_description =
          "Please describe what you want to build and the problem you want solved.";
      }
    } else {
      if (!meetingTopic.trim()) {
        nextErrors.meeting_topic = "Please share what you would like to discuss.";
      }
      if (!preferredDate) {
        nextErrors.preferred_date = "Please choose a preferred date.";
      }
    }

    if (!consent) {
      nextErrors.consent = "Please confirm consent so MAGALAS can contact you about this request.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const bodyPayload =
        tab === "project"
          ? {
              kind: "project",
              full_name: fullName.trim(),
              email: email.trim(),
              phone: phone.trim(),
              company_name: companyName.trim(),
              service_category: serviceCategory,
              project_description: projectDescription.trim(),
              budget_range: budgetRange,
              timeline,
              source,
              reference_url: referenceUrl.trim(),
              consent,
              company_website: hp,
            }
          : {
              kind: "consultation",
              full_name: fullName.trim(),
              email: email.trim(),
              phone: phone.trim(),
              company_name: companyName.trim(),
              meeting_topic: meetingTopic.trim(),
              preferred_date: preferredDate,
              preferred_time_window: preferredTimeWindow,
              timezone,
              meeting_method: meetingMethod,
              consent,
              company_website: hp,
            };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        field?: keyof FieldErrors;
        error?: string;
        referenceNumber?: string;
        receivedAt?: string;
        storedInDatabase?: boolean;
        emailDelivered?: boolean;
      };

      if (!res.ok || !data.ok) {
        setStatus("idle");
        if (data.field) {
          setErrors({ [data.field]: data.error || "Please check this field." });
        } else {
          setErrors({
            form:
              data.error ||
              "We could not process your request right now. Please try again or reach us on WhatsApp.",
          });
        }
        return;
      }

      setReceipt({
        kind: tab,
        referenceNumber: data.referenceNumber || "MGL-RECEIVED",
        receivedAt: data.receivedAt || new Date().toISOString(),
        storedInDatabase: Boolean(data.storedInDatabase),
        emailDelivered: Boolean(data.emailDelivered),
      });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setErrors({
        form: "Network issue while sending your request. Please try again or continue via WhatsApp.",
      });
    }
  };

  const waFollowUp = buildWhatsAppUrl(
    receipt?.kind === "consultation"
      ? `Hello MAGALAS, I submitted consultation request ${receipt.referenceNumber} (${fullName}, ${email}). Topic: ${meetingTopic} · Preferred date: ${preferredDate} (${preferredTimeWindow}, ${timezone}) via ${meetingMethod}.`
      : `Hello MAGALAS, I submitted project inquiry ${receipt?.referenceNumber ?? ""} (${fullName}${companyName ? ` — ${companyName}` : ""}, ${email}). Service: ${serviceCategory} · Budget: ${budgetRange} · Timeline: ${timeline}. ${projectDescription}`
  );

  return (
    <section
      id="contact"
      className="section section--dark contact--desk"
      aria-labelledby="contact-title"
    >
      <div className="container ct-grid">
        {/* Left Studio Contact Desk — Multiple Channels */}
        <div className="ct-left">
          <p className="eyebrow">Contact MAGALAS</p>
          <h1 id="contact-title" className="h2 contact__title mt-s">
            Let&apos;s talk about your next project.
          </h1>
          <p className="lead muted contact__lead">
            Whether you have a fully defined project or just an idea, tell us what
            you&apos;re thinking. We&apos;ll help you explore the right solution.
          </p>

          {/* Direct Channels: WhatsApp, Email, Phone & Location */}
          <div className="ct-channels">
            {/* Option A — Prominent WhatsApp Contact Card */}
            <div className="ct-channel hover-card">
              <div>
                <span className="ct-channel__label">WhatsApp Direct</span>
                <p className="ct-channel__val" style={{ fontSize: 16 }}>
                  Fastest way to start a conversation
                </p>
                <span className="ct-channel__note">
                  Opens WhatsApp on mobile or desktop with a ready-to-send message.
                </span>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <WhatsAppIcon size={17} /> Chat on WhatsApp <Arrow />
              </a>
            </div>

            {/* Email Contact Card */}
            <div className="ct-channel hover-card">
              <div>
                <span className="ct-channel__label">Formal Email Inquiries</span>
                <a href={`mailto:${SITE_CONFIG.email}`} className="ct-channel__val">
                  {SITE_CONFIG.email}
                </a>
                {SITE_CONFIG.isEmailPlaceholder && (
                  <span className="ct-channel__note">
                    Configurable studio address (update via NEXT_PUBLIC_CONTACT_EMAIL).
                  </span>
                )}
              </div>
              <button
                type="button"
                className="ct-copy-btn"
                onClick={copyStudioEmail}
                aria-live="polite"
              >
                {copiedEmail ? "Copied ✓" : "Copy Email"}
              </button>
            </div>

            {/* Phone Contact Card (shown only when configured) */}
            {SITE_CONFIG.phoneDisplay && (
              <div className="ct-channel hover-card">
                <div>
                  <span className="ct-channel__label">Phone Call</span>
                  <a
                    href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                    className="ct-channel__val"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  {SITE_CONFIG.isPhonePlaceholder && (
                    <span className="ct-channel__note">
                      Placeholder number — set NEXT_PUBLIC_PHONE_DISPLAY before launch.
                    </span>
                  )}
                </div>
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="ct-copy-btn"
                >
                  Call Studio
                </a>
              </div>
            )}

            {/* Studio Location & Workflow Note */}
            <div className="ct-channel ct-channel--location">
              <div>
                <span className="ct-channel__label">What happens next</span>
                <p className="ct-channel__val" style={{ fontSize: 14.5, lineHeight: 1.5 }}>
                  Review → Discovery conversation → Clear scope &amp; quotation → Kickoff.
                  Submitting an inquiry never creates a charge or obligation.
                </p>
              </div>
              <span className="ct-status">
                <i aria-hidden="true" /> {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          {/* Configured Social Media Links (only rendered when official links are configured) */}
          {SITE_CONFIG.socials.length > 0 && (
            <div className="ct-socials-wrap">
              <span className="ct-channel__label">Official Social Channels</span>
              <div className="ct-socials">
                {SITE_CONFIG.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-social-pill"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Elevated Warm Ivory Form Card (Project Inquiry + Consultation Booking) */}
        <div
          ref={formCardRef}
          className={`form-card ct-form-card bg-ivory${
            status === "sent" ? " ct-form-card--sent" : ""
          }`}
        >
          {status === "sent" && receipt ? (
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
              <h2 className="h3">Thank you for reaching out to MAGALAS.</h2>
              <p className="muted">
                {receipt.kind === "consultation"
                  ? "Your discovery consultation request has been received. We'll review your preferred time and confirm the meeting details directly—no time slot is confirmed until we reply."
                  : "Your project inquiry has been received. We'll review your information and get back to you as soon as possible."}
              </p>

              <div
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  borderRadius: 12,
                  background: "#ebe9e1",
                  border: "1px solid rgba(23, 41, 35, 0.12)",
                  textAlign: "left",
                  fontSize: 13.5,
                  lineHeight: 1.55,
                }}
              >
                <div>
                  <strong>Reference:</strong>{" "}
                  <code style={{ fontWeight: 700 }}>{receipt.referenceNumber}</code>
                </div>
                <div>
                  <strong>Submitted for:</strong> {fullName} ({email})
                </div>
                <div style={{ marginTop: 6, color: "#4f5b55", fontSize: 12.5 }}>
                  {receipt.emailDelivered
                    ? "Confirmation email dispatched to your inbox."
                    : "Automated email delivery is not yet connected on this environment — click below to share your reference directly on WhatsApp for an immediate reply."}
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                <a
                  href={waFollowUp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <WhatsAppIcon size={16} /> Continue on WhatsApp <Arrow />
                </a>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setStatus("idle");
                    setReceipt(null);
                    setProjectDescription("");
                    setMeetingTopic("");
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form className="form ct-form" onSubmit={handleSubmit} noValidate>
              {/* Mode Switcher: Project Inquiry vs Book a Consultation */}
              <div
                role="tablist"
                aria-label="Contact request type"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 6,
                  padding: 4,
                  borderRadius: 12,
                  background: "#ebe9e1",
                  marginBottom: 8,
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "project"}
                  onClick={() => {
                    setTab("project");
                    setErrors({});
                  }}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 9,
                    fontSize: 13,
                    fontWeight: 600,
                    background: tab === "project" ? "#172923" : "transparent",
                    color: tab === "project" ? "#F5F4EF" : "#172923",
                    transition: "background 160ms ease, color 160ms ease",
                  }}
                >
                  Project Inquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "consultation"}
                  onClick={() => {
                    setTab("consultation");
                    setErrors({});
                  }}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 9,
                    fontSize: 13,
                    fontWeight: 600,
                    background: tab === "consultation" ? "#172923" : "transparent",
                    color: tab === "consultation" ? "#F5F4EF" : "#172923",
                    transition: "background 160ms ease, color 160ms ease",
                  }}
                >
                  Book a Consultation
                </button>
              </div>

              <div className="ct-form__head">
                <p className="ct-form__kicker">
                  {tab === "project"
                    ? "STRUCTURED PROJECT BRIEF"
                    : "DISCOVERY CONSULTATION · 15–30 MIN"}
                </p>
                <h2>
                  {tab === "project"
                    ? "Tell us about what you want to build."
                    : "Request a Discovery Consultation."}
                </h2>
              </div>

              {tab === "consultation" && SITE_CONFIG.bookingUrl && (
                <div
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: "#ebe9e1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontSize: 13.5, color: "#172923" }}>
                    Prefer live calendar scheduling?
                  </span>
                  <a
                    href={SITE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Open Booking Calendar <ArrowUpRight size={14} />
                  </a>
                </div>
              )}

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

              {/* Row 1: Full Name & Email */}
              <div className="ct-form__row">
                <div className="field">
                  <input
                    id="c-name"
                    type="text"
                    className="field__input"
                    placeholder=" "
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearError("full_name");
                    }}
                    aria-invalid={!!errors.full_name}
                    aria-describedby={errors.full_name ? "c-name-err" : undefined}
                    required
                  />
                  <label htmlFor="c-name" className="field__label">
                    Full Name *
                  </label>
                  {errors.full_name && (
                    <p id="c-name-err" className="field__error-row" role="alert">
                      <AlertIcon />
                      <span>{errors.full_name}</span>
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
                      clearError("email");
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "c-email-err" : undefined}
                    required
                  />
                  <label htmlFor="c-email" className="field__label">
                    Email Address *
                  </label>
                  {errors.email && (
                    <p id="c-email-err" className="field__error-row" role="alert">
                      <AlertIcon />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Phone/WhatsApp & Company */}
              <div className="ct-form__row">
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
                    Phone / WhatsApp (Optional)
                  </label>
                </div>

                <div className="field">
                  <input
                    id="c-company"
                    type="text"
                    className="field__input"
                    placeholder=" "
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                  <label htmlFor="c-company" className="field__label">
                    Company / Business Name (Optional)
                  </label>
                </div>
              </div>

              {tab === "project" ? (
                <>
                  {/* Service Dropdown */}
                  <div className="field">
                    <label
                      htmlFor="c-service"
                      style={{
                        display: "block",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#4f5b55",
                        marginBottom: 6,
                      }}
                    >
                      What service are you interested in? *
                    </label>
                    <select
                      id="c-service"
                      className="field__input"
                      value={serviceCategory}
                      onChange={(e) => {
                        setServiceCategory(e.target.value);
                        clearError("service_category");
                      }}
                      required
                      style={{ paddingTop: 12, paddingBottom: 12 }}
                    >
                      {INQUIRY_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Description */}
                  <div className="field">
                    <label
                      htmlFor="c-desc"
                      style={{
                        display: "block",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#4f5b55",
                        marginBottom: 6,
                      }}
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="c-desc"
                      className="field__input"
                      rows={4}
                      placeholder="Describe what you want to build, your business, the problem to solve, key features, and any reference ideas..."
                      value={projectDescription}
                      onChange={(e) => {
                        setProjectDescription(e.target.value);
                        clearError("project_description");
                      }}
                      aria-invalid={!!errors.project_description}
                      aria-describedby={errors.project_description ? "c-desc-err" : undefined}
                      required
                      style={{ paddingTop: 12 }}
                    />
                    {errors.project_description && (
                      <p id="c-desc-err" className="field__error-row" role="alert">
                        <AlertIcon />
                        <span>{errors.project_description}</span>
                      </p>
                    )}
                  </div>

                  {/* Budget & Timeline */}
                  <div className="ct-form__row">
                    <div className="field">
                      <label
                        htmlFor="c-budget"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Estimated Budget (Optional)
                      </label>
                      <select
                        id="c-budget"
                        className="field__input"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      >
                        {BUDGET_RANGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label
                        htmlFor="c-timeline"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Preferred Timeline
                      </label>
                      <select
                        id="c-timeline"
                        className="field__input"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Discovery Source & Reference Link */}
                  <div className="ct-form__row">
                    <div className="field">
                      <label
                        htmlFor="c-source"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        How did you hear about MAGALAS?
                      </label>
                      <select
                        id="c-source"
                        className="field__input"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      >
                        {DISCOVERY_SOURCE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label
                        htmlFor="c-ref"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Reference Link / Brief URL (Optional)
                      </label>
                      <input
                        id="c-ref"
                        type="url"
                        className="field__input"
                        placeholder="https://..."
                        value={referenceUrl}
                        onChange={(e) => setReferenceUrl(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Consultation Request Fields */}
                  <div className="field">
                    <label
                      htmlFor="c-topic"
                      style={{
                        display: "block",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#4f5b55",
                        marginBottom: 6,
                      }}
                    >
                      Meeting Topic *
                    </label>
                    <input
                      id="c-topic"
                      type="text"
                      className="field__input"
                      placeholder="e.g., Company website redesign or custom POS system"
                      value={meetingTopic}
                      onChange={(e) => {
                        setMeetingTopic(e.target.value);
                        clearError("meeting_topic");
                      }}
                      aria-invalid={!!errors.meeting_topic}
                      required
                      style={{ paddingTop: 12, paddingBottom: 12 }}
                    />
                    {errors.meeting_topic && (
                      <p className="field__error-row" role="alert">
                        <AlertIcon />
                        <span>{errors.meeting_topic}</span>
                      </p>
                    )}
                  </div>

                  <div className="ct-form__row">
                    <div className="field">
                      <label
                        htmlFor="c-date"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="c-date"
                        type="date"
                        className="field__input"
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          clearError("preferred_date");
                        }}
                        aria-invalid={!!errors.preferred_date}
                        required
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      />
                      {errors.preferred_date && (
                        <p className="field__error-row" role="alert">
                          <AlertIcon />
                          <span>{errors.preferred_date}</span>
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label
                        htmlFor="c-timewin"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Preferred Time Window
                      </label>
                      <input
                        id="c-timewin"
                        type="text"
                        className="field__input"
                        value={preferredTimeWindow}
                        onChange={(e) => setPreferredTimeWindow(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      />
                    </div>
                  </div>

                  <div className="ct-form__row">
                    <div className="field">
                      <label
                        htmlFor="c-tz"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Time Zone
                      </label>
                      <input
                        id="c-tz"
                        type="text"
                        className="field__input"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      />
                    </div>

                    <div className="field">
                      <label
                        htmlFor="c-method"
                        style={{
                          display: "block",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#4f5b55",
                          marginBottom: 6,
                        }}
                      >
                        Meeting Method
                      </label>
                      <select
                        id="c-method"
                        className="field__input"
                        value={meetingMethod}
                        onChange={(e) => setMeetingMethod(e.target.value)}
                        style={{ paddingTop: 12, paddingBottom: 12 }}
                      >
                        {CONSULTATION_METHODS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p style={{ fontSize: 12, color: "#4f5b55", lineHeight: 1.45 }}>
                    This submits a consultation request. We will confirm your exact meeting
                    slot directly by email or WhatsApp.
                  </p>
                </>
              )}

              {/* Privacy Consent Checkbox */}
              <div>
                <label
                  htmlFor="c-consent"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    color: "#32413B",
                    cursor: "pointer",
                  }}
                >
                  <input
                    id="c-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      clearError("consent");
                    }}
                    style={{ marginTop: 3, width: 16, height: 16, accentColor: "#172923" }}
                    required
                  />
                  <span>
                    I consent to MAGALAS reviewing this submission and contacting me
                    regarding my inquiry, in accordance with the{" "}
                    <Link href="/privacy" style={{ textDecoration: "underline", fontWeight: 600 }}>
                      Privacy Policy
                    </Link>
                    . *
                  </span>
                </label>
                {errors.consent && (
                  <p className="field__error-row" role="alert" style={{ marginTop: 6 }}>
                    <AlertIcon />
                    <span>{errors.consent}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--block"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <span className="spinner" aria-hidden="true" /> Sending...
                  </>
                ) : tab === "project" ? (
                  <>
                    Submit Project Inquiry <Arrow />
                  </>
                ) : (
                  <>
                    Book a Consultation <Arrow />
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
