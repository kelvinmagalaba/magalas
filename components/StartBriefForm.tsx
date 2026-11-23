"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES, INDUSTRIES, whatsappLink } from "@/lib/data";
import { Arrow } from "./ui";

const TIMELINES = ["Urgent (2–4 weeks)", "1–2 months", "3+ months", "Flexible"];
const BUDGETS = ["< 1M TZS", "1M – 3M TZS", "3M – 8M TZS", "8M+ TZS", "Need guidance"];

type BriefState = {
  services: string[];
  businessName: string;
  industry: string;
  website: string;
  timeline: string;
  goals: string;
  budget: string;
  name: string;
  contact: string;
};

const INITIAL: BriefState = {
  services: ["Website Design & Development"],
  businessName: "",
  industry: "Retail & E-commerce",
  website: "",
  timeline: "1–2 months",
  goals: "",
  budget: "1M – 3M TZS",
  name: "",
  contact: "",
};

const STORAGE_KEY = "magalas_project_brief_v1";

export default function StartBriefForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<BriefState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setData((prev) => ({ ...prev, ...JSON.parse(saved) }));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const toggleService = (title: string) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.includes(title)
        ? prev.services.filter((s) => s !== title)
        : [...prev.services, title],
    }));
  };

  const next = () => {
    setError("");
    if (step === 0 && data.services.length === 0) {
      setError("Please select at least one service.");
      return;
    }
    if (step === 4) {
      if (!data.name.trim() || !data.contact.trim()) {
        setError("Please enter your name and email or WhatsApp number.");
        return;
      }
      setSubmitted(true);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const summaryWa = whatsappLink(
    `Hello MAGALAS, Project Brief from ${data.name} (${data.businessName || data.industry}):\n• Services: ${data.services.join(", ")}\n• Industry: ${data.industry}\n• Timeline: ${data.timeline}\n• Budget: ${data.budget}\n• Goals: ${data.goals || "Let's discuss"}\n• Contact: ${data.contact}`
  );

  if (submitted) {
    return (
      <div className="form-card" style={{ maxWidth: 720 }}>
        <div className="form__success">
          <div className="form__check" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12l5 5L20 7"
                stroke="#172923"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="h2">Brief received, {data.name}.</h2>
          <p className="lead muted">
            Thank you for sharing your project details. We&apos;ll review your brief and reply within 24 hours — or click below to send this summary directly to our WhatsApp now.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
            <a href={summaryWa} target="_blank" rel="noopener" className="btn btn--primary">
              Send Brief on WhatsApp <Arrow />
            </a>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
              }}
            >
              Edit Brief
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="steps-form">
      <div className="steps-form__progress">
        <span>Step 0{step + 1} / 05</span>
        <div className="steps-form__bar" aria-hidden="true">
          <span style={{ width: `${((step + 1) / 5) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {step === 0 && (
            <div>
              <h2 className="steps-form__q">What can we help you build?</h2>
              <div className="fieldset">
                <div className="chips">
                  {SERVICES.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      className="chip"
                      aria-pressed={data.services.includes(s.title)}
                      onClick={() => toggleService(s.title)}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="form">
              <h2 className="steps-form__q">Tell us about your business.</h2>
              <div className="field">
                <input
                  id="b-name"
                  type="text"
                  className="field__input"
                  placeholder=" "
                  value={data.businessName}
                  onChange={(e) => setData({ ...data, businessName: e.target.value })}
                />
                <label htmlFor="b-name" className="field__label">
                  Business or Organisation Name
                </label>
              </div>

              <fieldset className="fieldset">
                <legend>Industry / Sector</legend>
                <div className="chips">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.slug}
                      type="button"
                      className="chip"
                      aria-pressed={data.industry === ind.title}
                      onClick={() => setData({ ...data, industry: ind.title })}
                    >
                      {ind.title}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <input
                  id="b-web"
                  type="url"
                  className="field__input"
                  placeholder=" "
                  value={data.website}
                  onChange={(e) => setData({ ...data, website: e.target.value })}
                />
                <label htmlFor="b-web" className="field__label">
                  Current Website or Social Page (optional)
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form">
              <h2 className="steps-form__q">Scope & desired timeline.</h2>
              <fieldset className="fieldset">
                <legend>Target launch timeline</legend>
                <div className="chips">
                  {TIMELINES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="chip"
                      aria-pressed={data.timeline === t}
                      onClick={() => setData({ ...data, timeline: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <textarea
                  id="b-goals"
                  className="field__input"
                  placeholder=" "
                  rows={4}
                  value={data.goals}
                  onChange={(e) => setData({ ...data, goals: e.target.value })}
                />
                <label htmlFor="b-goals" className="field__label">
                  What problem are we solving, or what features do you need?
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="steps-form__q">What is your estimated budget range?</h2>
              <p className="muted mb-m">
                This helps us recommend the right approach — whether a lean MVP or a full custom system.
              </p>
              <div className="fieldset">
                <div className="chips">
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      className="chip"
                      aria-pressed={data.budget === b}
                      onClick={() => setData({ ...data, budget: b })}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="form">
              <h2 className="steps-form__q">How should we reach you?</h2>
              <div className="field">
                <input
                  id="b-person"
                  type="text"
                  className="field__input"
                  placeholder=" "
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  required
                />
                <label htmlFor="b-person" className="field__label">
                  Your Full Name *
                </label>
              </div>

              <div className="field">
                <input
                  id="b-contact"
                  type="text"
                  className="field__input"
                  placeholder=" "
                  value={data.contact}
                  onChange={(e) => setData({ ...data, contact: e.target.value })}
                  required
                />
                <label htmlFor="b-contact" className="field__label">
                  Email or WhatsApp Phone Number *
                </label>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && <p className="field__error mt-s">{error}</p>}

      <div className="steps-form__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--outline" onClick={back}>
            ← Back
          </button>
        ) : (
          <span />
        )}

        <button type="button" className="btn btn--primary" onClick={next}>
          {step === 4 ? "Submit Project Brief" : "Continue"} <Arrow />
        </button>
      </div>
    </div>
  );
}
