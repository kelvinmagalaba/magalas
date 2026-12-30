"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { copyText } from "@/lib/copy";
import gsap from "gsap";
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
import "./contact/contact-redesign.css";

type ContactMode = "project" | "consultation";
type InquiryStep = 1 | 2 | 3 | 4;

type Receipt = {
  referenceNumber: string;
  kind: ContactMode;
  storedInDatabase: boolean;
  emailDelivered: boolean;
  duplicate?: boolean;
};

const STEP_LABELS: { step: InquiryStep; num: string; label: string }[] = [
  { step: 1, num: "01", label: "YOU" },
  { step: 2, num: "02", label: "PROJECT" },
  { step: 3, num: "03", label: "DETAILS" },
  { step: 4, num: "04", label: "SUBMIT" },
];

export default function ContactSection() {
  const pageRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLElement>(null);

  const [mode, setMode] = useState<ContactMode>("project");
  const [step, setStep] = useState<InquiryStep>(1);

  // Shared / Step 01 — About You
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");

  // Step 02 — Your Project
  const [serviceCategory, setServiceCategory] = useState<string>(
    INQUIRY_SERVICE_OPTIONS[0],
  );

  // Step 03 — Project Details
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [buildGoal, setBuildGoal] = useState("");
  const [referenceUrl, setReferenceUrl] = useState("");

  // Step 04 — Expectations & Final Submission
  const [budgetRange, setBudgetRange] = useState<string>(
    BUDGET_RANGE_OPTIONS[0],
  );
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[4]);
  const [source, setSource] = useState<string>("");
  const [consent, setConsent] = useState(false);

  // Consultation fields (honest fallback when no external booking URL is configured)
  const [meetingTopic, setMeetingTopic] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeWindow, setPreferredTimeWindow] = useState(
    "Morning (09:00 – 12:00 EAT)",
  );
  const [meetingMethod, setMeetingMethod] = useState<string>(
    CONSULTATION_METHODS[0],
  );

  // Anti-spam honeypot
  const [honeypot, setHoneypot] = useState("");

  // UI feedback states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Parse ?type= and ?service= query parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const svc = params.get("service");
    if (type === "consultation") setMode("consultation");
    else if (type === "project") setMode("project");

    if (svc) {
      const previousNames: Record<string, number> = {
        "website design & development": 0,
        "software & business systems": 1,
        "digital products & platforms": 1,
        "it & technology solutions": 4,
        "automation & digital transformation": 5,
      };
      const requested =
        INQUIRY_SERVICE_OPTIONS[previousNames[svc.toLowerCase()]] ?? svc;
      const matched = INQUIRY_SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === requested.toLowerCase(),
      );
      if (matched) setServiceCategory(matched);
    }
  }, []);

  // Subtle hero motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".cn-hero__line-inner", {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".cn-hero__fade", {
        y: 18,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToDesk = (nextMode?: ContactMode) => {
    if (nextMode) {
      setMode(nextMode);
      setReceipt(null);
      setErrors({});
      setSubmitError(null);
    }
    const el = deskRef.current;
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -74, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyStudioEmail = async () => {
    if (!(await copyText(SITE_CONFIG.email))) return;
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const validateStep = (targetStep: InquiryStep): boolean => {
    const nextErrs: Record<string, string> = {};
    if (targetStep === 1) {
      if (!fullName.trim()) nextErrs.full_name = "Please enter your full name.";
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrs.email = "Please enter a valid email address.";
      }
    }
    if (targetStep === 2) {
      if (!serviceCategory) {
        nextErrs.service_category = "Please choose the service that fits best.";
      }
    }
    if (targetStep === 3) {
      if (projectDescription.trim().length < 10) {
        nextErrs.project_description =
          "Share a brief summary of your idea or project (at least 10 characters).";
      }
    }
    if (targetStep === 4) {
      if (!consent) {
        nextErrs.consent =
          "Please confirm privacy consent so we can reply to your inquiry.";
      }
    }
    setErrors(nextErrs);
    return Object.keys(nextErrs).length === 0;
  };

  const validateConsultation = (): boolean => {
    const nextErrs: Record<string, string> = {};
    if (!fullName.trim()) nextErrs.full_name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrs.email = "Please enter a valid email address.";
    }
    if (!meetingTopic.trim()) {
      nextErrs.meeting_topic = "Let us know what you'd like to discuss.";
    }
    if (!preferredDate) {
      nextErrs.preferred_date = "Please choose a preferred date.";
    }
    if (!consent) {
      nextErrs.consent =
        "Please confirm privacy consent so we can follow up with you.";
    }
    setErrors(nextErrs);
    return Object.keys(nextErrs).length === 0;
  };

  const goNextStep = () => {
    setSubmitError(null);
    if (!validateStep(step)) return;
    setStep((prev) => (prev < 4 ? ((prev + 1) as InquiryStep) : prev));
  };

  const goPrevStep = () => {
    setErrors({});
    setSubmitError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as InquiryStep) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    if (mode === "project") {
      if (step < 4) {
        goNextStep();
        return;
      }
      if (!validateStep(1)) {
        setStep(1);
        return;
      }
      if (!validateStep(3)) {
        setStep(3);
        return;
      }
      if (!validateStep(4)) return;
    } else {
      if (!validateConsultation()) return;
    }

    setSubmitting(true);
    try {
      const payload =
        mode === "project"
          ? {
              kind: "project",
              full_name: fullName.trim(),
              email: email.trim(),
              phone: phone.trim(),
              company_name: companyName.trim(),
              service_category: serviceCategory,
              project_name: projectName.trim(),
              project_description: projectDescription.trim(),
              problem_statement: problemStatement.trim(),
              build_goal: buildGoal.trim(),
              reference_url: referenceUrl.trim(),
              budget_range: budgetRange,
              timeline,
              source,
              consent,
              company_website: honeypot,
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
              meeting_method: meetingMethod,
              timezone:
                Intl.DateTimeFormat().resolvedOptions().timeZone || "EAT",
              consent,
              company_website: honeypot,
            };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        field?: string;
        referenceNumber?: string;
        storedInDatabase?: boolean;
        emailDelivered?: boolean;
        duplicate?: boolean;
      };

      if (!res.ok || !data.ok) {
        if (data.field) {
          setErrors({ [data.field]: data.error ?? "Please check this field." });
        }
        setSubmitError(
          data.error ??
            "We couldn't submit your request right now. Please try again or reach us on WhatsApp.",
        );
        return;
      }

      setReceipt({
        referenceNumber: data.referenceNumber ?? "MGL-RECEIVED",
        kind: mode,
        storedInDatabase: Boolean(data.storedInDatabase),
        emailDelivered: Boolean(data.emailDelivered),
        duplicate: Boolean(data.duplicate),
      });
    } catch {
      setSubmitError(
        "Network issue while sending your inquiry. You can retry or message us directly on WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectHref = buildWhatsAppUrl(
    "Hello MAGALAS, I visited your website and would like to discuss a project.",
  );

  const draftHref = buildWhatsAppUrl(
    [
      "Hello MAGALAS, I’m " + fullName.trim() + ".",
      mode === "project"
        ? [
            serviceCategory,
            projectName,
            projectDescription,
            problemStatement,
            buildGoal,
            referenceUrl,
            budgetRange,
            timeline,
          ]
            .filter(Boolean)
            .join("\n")
        : [
            "Consultation",
            meetingTopic,
            preferredDate,
            preferredTimeWindow,
            meetingMethod,
          ]
            .filter(Boolean)
            .join("\n"),
      companyName,
      email,
      phone,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  const whatsappReceiptHref = receipt
    ? buildWhatsAppUrl(
        `Hello MAGALAS, I just submitted a ${
          receipt.kind === "consultation"
            ? "consultation request"
            : "project inquiry"
        } (Ref: ${receipt.referenceNumber}) for ${
          mode === "project" ? serviceCategory : meetingTopic
        }.`,
      )
    : whatsappDirectHref;

  return (
    <div ref={pageRef} className="cn-page">
      {/* ═══════════════════════════════════════════════════════════
          SECTION 01 — CONTACT HERO (Forest Ink)
          ═══════════════════════════════════════════════════════════ */}
      <section className="mx-black mx-talk" aria-label="Contact MAGALAS">
        <div className="mx-wrap">
          <div>
            <small className="mx-label cn-hero__fade">
              Contact MAGALAS　/　Tanzania
            </small>
            <h1 className="cn-hero__line-inner">
              {mode === "consultation"
                ? "Plan a call."
                : "Let’s talk about your project."}
            </h1>
          </div>
          <div className="cn-hero__fade">
            <p>
              Tell us what your customers or your team need to do. A short
              description is enough to start.
            </p>
            <button className="mx-btn" onClick={() => scrollToDesk(mode)}>
              {mode === "consultation" ? "Request a call" : "Start an enquiry"}
              <Arrow size={19} />
            </button>
            <a
              className="mx-line"
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 02 — EDITORIAL CONTACT OPTIONS (Asymmetric)
          ═══════════════════════════════════════════════════════════ */}
      <section className="cn-options" aria-label="Communication channels">
        <div className="cn-wrap">
          <div className="cn-options__grid">
            {/* Option 01 — WhatsApp Dominant Direct Channel */}
            <article className="cn-wa-feature cn-dark">
              <div>
                <span className="cn-wa-feature__num">01</span>
                <span className="cn-kicker" style={{ marginTop: 10 }}>
                  <i aria-hidden="true" />
                  FASTEST DIRECT CHANNEL
                </span>
                <h2>Let&apos;s chat on WhatsApp.</h2>
                <p>
                  Have a quick question or want to discuss your idea? Reach out
                  directly.
                </p>

                <div className="cn-wa-feature__phone">
                  <span>Direct Line &amp; WhatsApp</span>
                  <a href={`tel:+${SITE_CONFIG.whatsappNumber}`}>
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cn-btn-lime"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <WhatsAppIcon size={17} />
                  <span>Start WhatsApp Conversation</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>

            {/* Options 02, 03, 04 — Architectural Hairline Stack */}
            <div className="cn-channels-stack">
              {/* Option 02 — Project Inquiry */}
              <div className="cn-channel-row">
                <span className="cn-channel-row__num">02</span>
                <div>
                  <h3>Tell us about your project.</h3>
                  <p>
                    Share a few details about what you want to build, and
                    we&apos;ll get back to you.
                  </p>
                </div>
                <div className="cn-channel-row__action">
                  <button
                    type="button"
                    className="cn-btn-ink"
                    onClick={() => scrollToDesk("project")}
                  >
                    <span>Submit Project Inquiry</span>
                    <Arrow size={14} />
                  </button>
                </div>
              </div>

              {!SITE_CONFIG.isEmailPlaceholder && (
                <div className="cn-channel-row">
                  <span className="cn-channel-row__num">03</span>
                  <div>
                    <h3>Prefer email?</h3>
                    <p>
                      For detailed inquiries, proposals, collaborations, and
                      business communication.
                    </p>
                    <div className="cn-email-line">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="cn-email-link"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <button
                        type="button"
                        className={`cn-copy-pill${copiedEmail ? " is-copied" : ""}`}
                        onClick={copyStudioEmail}
                        aria-live="polite"
                      >
                        {copiedEmail ? "Copied ✓" : "Copy Email"}
                      </button>
                    </div>
                  </div>
                  <div className="cn-channel-row__action">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="cn-btn-outline-dark"
                    >
                      <span>Open Email</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              )}
              {/* Option 04 — Book a Consultation */}
              <div className="cn-channel-row">
                <span className="cn-channel-row__num">
                  {SITE_CONFIG.isEmailPlaceholder ? "03" : "04"}
                </span>
                <div>
                  <h3>Let&apos;s meet and discuss.</h3>
                  <p>
                    Book a short discovery consultation to discuss your
                    business, project, or digital ideas.
                  </p>
                </div>
                <div className="cn-channel-row__action">
                  {SITE_CONFIG.bookingUrl ? (
                    <a
                      href={SITE_CONFIG.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cn-btn-outline-dark"
                    >
                      <span>Book a Consultation</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="cn-btn-outline-dark"
                      onClick={() => scrollToDesk("consultation")}
                    >
                      <span>Book a Consultation</span>
                      <Arrow size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 03 — MULTI-STEP INQUIRY & CONSULTATION STUDIO DESK
          ═══════════════════════════════════════════════════════════ */}
      <section
        ref={deskRef}
        id="project-inquiry"
        className="cn-desk"
        aria-label="Project inquiry and consultation form"
      >
        <div className="cn-wrap">
          <div className="cn-desk__shell">
            {/* Left Editorial Guide Column */}
            <aside className="cn-desk__aside">
              <span className="cn-kicker">
                <i aria-hidden="true" />
                {mode === "project" ? "PROJECT BRIEF" : "DISCOVERY SESSION"}
              </span>

              <h2>
                {mode === "project" ? (
                  <>
                    Your project in <em>four steps.</em>
                  </>
                ) : (
                  <>
                    Request a <em>discovery call.</em>
                  </>
                )}
              </h2>

              <p>
                {mode === "project"
                  ? "Share your contact details, choose a service and describe what you need. You can skip optional fields."
                  : "Share your preferred day and topic. We’ll reply to confirm a time that works for both of us."}
              </p>

              <div
                className="cn-desk__mode"
                role="tablist"
                aria-label="Choose form type"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "project"}
                  className={`cn-mode-btn${mode === "project" ? " is-active" : ""}`}
                  onClick={() => {
                    setMode("project");
                    setReceipt(null);
                    setErrors({});
                    setSubmitError(null);
                  }}
                >
                  Project Inquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "consultation"}
                  className={`cn-mode-btn${
                    mode === "consultation" ? " is-active" : ""
                  }`}
                  onClick={() => {
                    setMode("consultation");
                    setReceipt(null);
                    setErrors({});
                    setSubmitError(null);
                  }}
                >
                  Book a Consultation
                </button>
              </div>

              <div className="cn-desk__notes">
                <div>
                  <span>What happens next</span>
                  <strong>
                    Review → Discovery conversation → Clear scope &amp;
                    quotation → Kickoff
                  </strong>
                </div>
                <div>
                  <span>No obligation</span>
                  <strong>
                    Submitting an inquiry never creates a charge or commitment.
                  </strong>
                </div>
              </div>

              {SITE_CONFIG.socials.length > 0 && (
                <div className="cn-socials" aria-label="MAGALAS social links">
                  {SITE_CONFIG.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {soc.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </aside>

            {/* Right Primary Conversion Form Surface */}
            <div className="cn-form-surface">
              {receipt ? (
                <div
                  className="cn-success cn-step-in"
                  role="status"
                  aria-live="polite"
                >
                  <div className="cn-success__mark" aria-hidden="true">
                    ✓
                  </div>
                  <h3>Thank you. Your inquiry is on its way.</h3>
                  <p className="cn-success__copy">
                    We&apos;ve received your{" "}
                    {receipt.kind === "consultation"
                      ? "consultation request"
                      : "project details"}
                    . We&apos;ll review your inquiry and get back to you as soon
                    as possible.
                  </p>

                  <div className="cn-receipt">
                    <div>
                      <strong>Reference Number:</strong>{" "}
                      <code>{receipt.referenceNumber}</code>
                    </div>
                    <div>
                      <strong>Contact:</strong> {fullName} ({email})
                    </div>
                    {receipt.kind === "project" ? (
                      <div>
                        <strong>Service:</strong> {serviceCategory}
                      </div>
                    ) : (
                      <div>
                        <strong>Requested Date:</strong> {preferredDate} ·{" "}
                        {preferredTimeWindow} ({meetingMethod})
                      </div>
                    )}
                    <p className="cn-receipt__note">
                      {receipt.emailDelivered
                        ? "We sent a confirmation to your email."
                        : "Keep this reference for your next conversation with us."}
                    </p>
                  </div>

                  <div className="cn-success__actions">
                    <a
                      href={whatsappReceiptHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cn-btn-lime"
                    >
                      <WhatsAppIcon size={16} />
                      <span>Continue on WhatsApp</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <Link href="/" className="cn-btn-outline-dark">
                      <span>Return to Website</span>
                    </Link>
                    <button
                      type="button"
                      className="cn-btn-outline-dark"
                      onClick={() => {
                        setReceipt(null);
                        setStep(1);
                        setProjectDescription("");
                        setProblemStatement("");
                        setBuildGoal("");
                        setMeetingTopic("");
                        setConsent(false);
                      }}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : mode === "project" ? (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="company_website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="cn-hp"
                    aria-hidden="true"
                  />

                  {/* 4-Step Progress Indicator */}
                  <div className="cn-progress" aria-label="Inquiry progress">
                    <div className="cn-progress__steps">
                      {STEP_LABELS.map((item) => {
                        const isCurrent = item.step === step;
                        const isDone = item.step < step;
                        return (
                          <button
                            key={item.step}
                            type="button"
                            disabled={!isDone}
                            className={`cn-step-pill${
                              isCurrent ? " is-current" : ""
                            }${isDone ? " is-done" : ""}`}
                            onClick={() => {
                              if (isDone) {
                                setErrors({});
                                setStep(item.step);
                              }
                            }}
                          >
                            <span>{item.num}</span>
                            <span>— {item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 01 — ABOUT YOU */}
                  {step === 1 && (
                    <div key="step-1" className="cn-step-in">
                      <div className="cn-step-head">
                        <h3>About You</h3>
                        <p>Who should we get back to?</p>
                      </div>

                      <div className="cn-fields">
                        <div className="cn-field">
                          <label htmlFor="cn-full-name">Full Name *</label>
                          <input
                            id="cn-full-name"
                            type="text"
                            autoComplete="name"
                            className="cn-input"
                            placeholder="Your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            aria-invalid={Boolean(errors.full_name)}
                          />
                          {errors.full_name && (
                            <span className="cn-err">{errors.full_name}</span>
                          )}
                        </div>

                        <div className="cn-field">
                          <label htmlFor="cn-email">Email Address *</label>
                          <input
                            id="cn-email"
                            type="email"
                            autoComplete="email"
                            className="cn-input"
                            placeholder="you@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                          />
                          {errors.email && (
                            <span className="cn-err">{errors.email}</span>
                          )}
                        </div>

                        <div className="cn-field">
                          <label htmlFor="cn-phone">
                            <span>Phone / WhatsApp</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <input
                            id="cn-phone"
                            type="tel"
                            autoComplete="tel"
                            className="cn-input"
                            placeholder="+255 6XX XXX XXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>

                        <div className="cn-field">
                          <label htmlFor="cn-company">
                            <span>Company / Business Name</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <input
                            id="cn-company"
                            type="text"
                            autoComplete="organization"
                            className="cn-input"
                            placeholder="Business or organization"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 02 — YOUR PROJECT */}
                  {step === 2 && (
                    <div key="step-2" className="cn-step-in">
                      <div className="cn-step-head">
                        <h3>Your Project</h3>
                        <p>Which capability best matches what you need?</p>
                      </div>

                      <div
                        className="cn-service-grid"
                        role="radiogroup"
                        aria-label="Service selection"
                      >
                        {INQUIRY_SERVICE_OPTIONS.map((opt) => {
                          const selected = serviceCategory === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              className={`cn-service-opt${
                                selected ? " is-selected" : ""
                              }`}
                              onClick={() => setServiceCategory(opt)}
                            >
                              <span>{opt}</span>
                              <span
                                className="cn-service-opt__dot"
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                      {errors.service_category && (
                        <p className="cn-err" style={{ marginTop: 10 }}>
                          {errors.service_category}
                        </p>
                      )}
                    </div>
                  )}

                  {/* STEP 03 — PROJECT DETAILS */}
                  {step === 3 && (
                    <div key="step-3" className="cn-step-in">
                      <div className="cn-step-head">
                        <h3>Project Details</h3>
                        <p>
                          Give us context in your own words — rough ideas are
                          completely welcome.
                        </p>
                      </div>

                      <div className="cn-fields">
                        <div className="cn-field cn-field--full">
                          <label htmlFor="cn-proj-name">
                            <span>Project Name</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <input
                            id="cn-proj-name"
                            type="text"
                            className="cn-input"
                            placeholder="Working title or business name"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                          />
                        </div>

                        <div className="cn-field cn-field--full">
                          <label htmlFor="cn-proj-desc">
                            Project Description *
                          </label>
                          <textarea
                            id="cn-proj-desc"
                            className="cn-textarea"
                            placeholder="Tell us about your business, what you want to create, and any important context..."
                            value={projectDescription}
                            onChange={(e) =>
                              setProjectDescription(e.target.value)
                            }
                            aria-invalid={Boolean(errors.project_description)}
                          />
                          {errors.project_description && (
                            <span className="cn-err">
                              {errors.project_description}
                            </span>
                          )}
                        </div>

                        <div className="cn-field">
                          <label htmlFor="cn-problem">
                            <span>What problem are you trying to solve?</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <textarea
                            id="cn-problem"
                            className="cn-textarea cn-textarea--compact"
                            placeholder="Manual processes, outdated site, low inquiries..."
                            value={problemStatement}
                            onChange={(e) =>
                              setProblemStatement(e.target.value)
                            }
                          />
                        </div>

                        <div className="cn-field">
                          <label htmlFor="cn-goal">
                            <span>What are you hoping to build?</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <textarea
                            id="cn-goal"
                            className="cn-textarea cn-textarea--compact"
                            placeholder="Key outcomes or features you envision..."
                            value={buildGoal}
                            onChange={(e) => setBuildGoal(e.target.value)}
                          />
                        </div>

                        <div className="cn-field cn-field--full">
                          <label htmlFor="cn-ref-url">
                            <span>Reference Links</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <input
                            id="cn-ref-url"
                            type="url"
                            className="cn-input"
                            placeholder="https://example.com (inspiration, current website, or brief doc)"
                            value={referenceUrl}
                            onChange={(e) => setReferenceUrl(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 04 — EXPECTATIONS & FINAL SUBMISSION */}
                  {step === 4 && (
                    <div key="step-4" className="cn-step-in">
                      <div className="cn-step-head">
                        <h3>Expectations &amp; Submit</h3>
                        <p>
                          Optional budget and timeline ranges help us recommend
                          the right scope.
                        </p>
                      </div>

                      <div className="cn-fields">
                        <div className="cn-field cn-field--full">
                          <label>
                            <span>Estimated Budget</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <div className="cn-choice-group">
                            {BUDGET_RANGE_OPTIONS.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                className={`cn-choice${
                                  budgetRange === opt ? " is-selected" : ""
                                }`}
                                onClick={() => setBudgetRange(opt)}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="cn-field cn-field--full">
                          <label>
                            <span>Target Timeline</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <div className="cn-choice-group">
                            {TIMELINE_OPTIONS.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                className={`cn-choice${
                                  timeline === opt ? " is-selected" : ""
                                }`}
                                onClick={() => setTimeline(opt)}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="cn-field cn-field--full">
                          <label htmlFor="cn-source">
                            <span>How did you hear about MAGALAS?</span>
                            <span className="cn-opt">Optional</span>
                          </label>
                          <select
                            id="cn-source"
                            className="cn-select"
                            value={source}
                            onChange={(e) => setSource(e.target.value)}
                          >
                            <option value="">
                              Select an option (optional)
                            </option>
                            {DISCOVERY_SOURCE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="cn-field cn-field--full">
                          <label className="cn-consent">
                            <input
                              type="checkbox"
                              checked={consent}
                              onChange={(e) => {
                                setConsent(e.target.checked);
                                if (e.target.checked && errors.consent) {
                                  setErrors((prev) => {
                                    const { consent: _c, ...rest } = prev;
                                    return rest;
                                  });
                                }
                              }}
                            />
                            <span>
                              I agree that MAGALAS may use these details to
                              respond to my inquiry in line with our{" "}
                              <Link href="/privacy">Privacy Policy</Link>.
                            </span>
                          </label>
                          {errors.consent && (
                            <span className="cn-err">{errors.consent}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div className="cn-banner-err" role="alert">
                      {submitError}
                      <div style={{ marginTop: 12 }}>
                        <a
                          className="mx-line"
                          href={draftHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Review on WhatsApp <ArrowUpRight size={18} />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="cn-form-footer">
                    {step > 1 ? (
                      <button
                        type="button"
                        className="cn-btn-outline-dark"
                        onClick={goPrevStep}
                      >
                        ← Previous Step
                      </button>
                    ) : (
                      <span
                        style={{
                          fontSize: 12.5,
                          color: "var(--slate-text, #56635c)",
                        }}
                      >
                        Step 0{step} of 04
                      </span>
                    )}

                    {step < 4 ? (
                      <button
                        type="button"
                        className="cn-btn-ink"
                        onClick={goNextStep}
                      >
                        <span>Continue</span>
                        <Arrow size={14} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="cn-btn-ink"
                        disabled={submitting}
                      >
                        <span>
                          {submitting
                            ? "Sending Inquiry..."
                            : "Submit Project Inquiry"}
                        </span>
                        <Arrow size={14} />
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                /* HONEST CONSULTATION REQUEST FALLBACK FORM */
                <form
                  key="consultation-form"
                  className="cn-step-in"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    type="text"
                    name="company_website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="cn-hp"
                    aria-hidden="true"
                  />

                  <div className="cn-step-head">
                    <h3>Discovery Consultation Request</h3>
                    <p>
                      Suggest a day and channel — we&apos;ll confirm the exact
                      time with you personally.
                    </p>
                  </div>

                  <div className="cn-fields">
                    <div className="cn-field">
                      <label htmlFor="cn-c-name">Full Name *</label>
                      <input
                        id="cn-c-name"
                        type="text"
                        className="cn-input"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                      {errors.full_name && (
                        <span className="cn-err">{errors.full_name}</span>
                      )}
                    </div>

                    <div className="cn-field">
                      <label htmlFor="cn-c-email">Email Address *</label>
                      <input
                        id="cn-c-email"
                        type="email"
                        className="cn-input"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      {errors.email && (
                        <span className="cn-err">{errors.email}</span>
                      )}
                    </div>

                    <div className="cn-field">
                      <label htmlFor="cn-c-phone">
                        <span>Phone / WhatsApp</span>
                        <span className="cn-opt">Optional</span>
                      </label>
                      <input
                        id="cn-c-phone"
                        type="tel"
                        className="cn-input"
                        placeholder="+255 6XX XXX XXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="cn-field">
                      <label htmlFor="cn-c-method">Preferred Channel</label>
                      <select
                        id="cn-c-method"
                        className="cn-select"
                        value={meetingMethod}
                        onChange={(e) => setMeetingMethod(e.target.value)}
                      >
                        {CONSULTATION_METHODS.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="cn-field">
                      <label htmlFor="cn-c-date">Preferred Date *</label>
                      <input
                        id="cn-c-date"
                        type="date"
                        className="cn-input"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                      />
                      {errors.preferred_date && (
                        <span className="cn-err">{errors.preferred_date}</span>
                      )}
                    </div>

                    <div className="cn-field">
                      <label htmlFor="cn-c-window">Preferred Time Window</label>
                      <select
                        id="cn-c-window"
                        className="cn-select"
                        value={preferredTimeWindow}
                        onChange={(e) => setPreferredTimeWindow(e.target.value)}
                      >
                        <option value="Morning (09:00 – 12:00 EAT)">
                          Morning (09:00 – 12:00 EAT)
                        </option>
                        <option value="Afternoon (12:00 – 16:00 EAT)">
                          Afternoon (12:00 – 16:00 EAT)
                        </option>
                        <option value="Late Afternoon (16:00 – 18:30 EAT)">
                          Late Afternoon (16:00 – 18:30 EAT)
                        </option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>

                    <div className="cn-field cn-field--full">
                      <label htmlFor="cn-c-topic">
                        What would you like to discuss? *
                      </label>
                      <textarea
                        id="cn-c-topic"
                        className="cn-textarea cn-textarea--compact"
                        placeholder="Website redesign, business system, digital product idea, or IT advisory..."
                        value={meetingTopic}
                        onChange={(e) => setMeetingTopic(e.target.value)}
                      />
                      {errors.meeting_topic && (
                        <span className="cn-err">{errors.meeting_topic}</span>
                      )}
                    </div>

                    <div className="cn-field cn-field--full">
                      <label className="cn-consent">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                        />
                        <span>
                          I agree that MAGALAS may contact me to coordinate this
                          discovery consultation under our{" "}
                          <Link href="/privacy">Privacy Policy</Link>.
                        </span>
                      </label>
                      {errors.consent && (
                        <span className="cn-err">{errors.consent}</span>
                      )}
                    </div>
                  </div>

                  {submitError && (
                    <div className="cn-banner-err" role="alert">
                      {submitError}
                      <div style={{ marginTop: 12 }}>
                        <a
                          className="mx-line"
                          href={draftHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Review on WhatsApp <ArrowUpRight size={18} />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="cn-form-footer">
                    <span
                      style={{
                        fontSize: 12.5,
                        color: "var(--slate-text, #56635c)",
                      }}
                    >
                      Requests are confirmed manually — no automated double
                      bookings.
                    </span>
                    <button
                      type="submit"
                      className="cn-btn-ink"
                      disabled={submitting}
                    >
                      <span>
                        {submitting
                          ? "Sending Request..."
                          : "Request Consultation"}
                      </span>
                      <Arrow size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
