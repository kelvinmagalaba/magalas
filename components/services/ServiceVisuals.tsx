"use client";

import { useState } from "react";

/* ─────────────────────────────────────────────────────────────
   01 — Website Design & Development
   Interactive Layered Multi-Device Architectural Showcase
   ───────────────────────────────────────────────────────────── */
const WEB_REELS = [
  {
    id: "hospitality",
    label: "Hospitality",
    domain: "kilima-zanzibar.co.tz",
    title: "Kilima Zanzibar",
    note: "Coastal sanctuary · Direct reservation experience",
    image: "/images/websites/web-hotel.jpg",
    mobileTag: "Direct Booking",
    mobileHeadline: "Stay by the Ocean",
  },
  {
    id: "commerce",
    label: "E-Commerce",
    domain: "kileleroasters.co.tz",
    title: "Kilele Arabica",
    note: "Single-origin storefront · Kilimanjaro coffee brand",
    image: "/images/projects/proj-graphic.jpg",
    mobileTag: "Online Store",
    mobileHeadline: "Grown on the Mountain",
  },
  {
    id: "studio",
    label: "Editorial Systems",
    domain: "magalas.co.tz/websites",
    title: "MAGALAS Web Systems",
    note: "Modular design architecture · Custom frontend builds",
    image: "/images/hero/hero-websites.jpg",
    mobileTag: "Design System",
    mobileHeadline: "Built Around Brand",
  },
] as const;

export function WebsiteShowcaseVisual() {
  const [activeId, setActiveId] = useState<(typeof WEB_REELS)[number]["id"]>(
    WEB_REELS[0].id
  );
  const current = WEB_REELS.find((w) => w.id === activeId) ?? WEB_REELS[0];

  return (
    <div className="sv-vis-web">
      <div className="sv-vis-web__bar">
        <div className="sv-vis-web__tabs" role="tablist" aria-label="Website showcase previews">
          {WEB_REELS.map((item, idx) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`sv-tab${active ? " is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <span>0{idx + 1}</span>
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="sv-vis-web__url" aria-live="polite">
          {current.domain}
        </span>
      </div>

      <div className="sv-vis-web__stage">
        {/* Primary Desktop Viewport */}
        <div className="sv-browser sv-parallax-slow">
          <div className="sv-browser__chrome" aria-hidden="true">
            <span />
            <span />
            <span />
            <div className="sv-browser__address">{current.domain}</div>
          </div>
          <div className="sv-browser__frame">
            <img
              key={current.id}
              src={current.image}
              alt={`${current.title} — ${current.note}`}
              className="sv-browser__img sv-panel-in"
            />
          </div>
        </div>

        {/* Overlapping Floating Mobile Screen */}
        <div className="sv-phone sv-parallax-fast" aria-hidden="true">
          <div className="sv-phone__notch" />
          <div className="sv-phone__screen">
            <div key={current.id} className="sv-phone__content sv-panel-in">
              <div className="sv-phone__thumb">
                <img src={current.image} alt="" />
              </div>
              <span className="sv-phone__tag">{current.mobileTag}</span>
              <p className="sv-phone__title">{current.mobileHeadline}</p>
              <div className="sv-phone__rule" />
              <div className="sv-phone__cta">Explore</div>
            </div>
          </div>
        </div>
      </div>

      <div className="sv-vis-web__meta">
        <span>{current.title}</span>
        <span>{current.note}</span>
        <span>Desktop + Mobile Responsive</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   02 — Software & Business Systems
   Sculptural Layered System Visualization (Interactive Module Switcher)
   ───────────────────────────────────────────────────────────── */
const SYSTEM_MODULES = [
  {
    key: "pos",
    label: "POS & Billing",
    code: "MOD / 01",
    headline: "Counter checkout synced directly to inventory and daily cashflow.",
    flow: ["Counter Sale", "Stock Ledger", "Receipt & Summary"],
    rows: [
      { label: "Counter Station 01", meta: "POS Terminal", state: "Online" },
      { label: "Receipt & Tax Log", meta: "Auto-recorded", state: "Synced" },
      { label: "Branch Reconciliation", meta: "End-of-day view", state: "Ready" },
    ],
  },
  {
    key: "inventory",
    label: "Inventory Control",
    code: "MOD / 02",
    headline: "Multi-location stock levels, reorder alerts, and supplier logs in one view.",
    flow: ["Warehouse In", "Branch Transfer", "Low-Stock Alert"],
    rows: [
      { label: "Main Store Ledger", meta: "Live SKU tracking", state: "Active" },
      { label: "Reorder Thresholds", meta: "Automated notice", state: "Armed" },
      { label: "Supplier Purchase Log", meta: "Audit trail", state: "Clean" },
    ],
  },
  {
    key: "booking",
    label: "Booking & CRM",
    code: "MOD / 03",
    headline: "Client schedules, confirmations, and customer history without spreadsheets.",
    flow: ["Client Request", "Slot Confirmed", "WhatsApp Reminder"],
    rows: [
      { label: "Appointment Calendar", meta: "Conflict-free slots", state: "Live" },
      { label: "Customer Directory", meta: "Service history", state: "Indexed" },
      { label: "Staff Assignment", meta: "Role permissions", state: "Active" },
    ],
  },
] as const;

export function SoftwareSystemVisual() {
  const [modKey, setModKey] = useState<(typeof SYSTEM_MODULES)[number]["key"]>(
    "pos"
  );
  const current =
    SYSTEM_MODULES.find((m) => m.key === modKey) ?? SYSTEM_MODULES[0];

  return (
    <div className="sv-vis-soft">
      {/* Grounding real-world business photograph layered behind */}
      <div className="sv-vis-soft__photo sv-parallax-slow">
        <img
          src="/images/projects/proj-bms.jpg"
          alt="Business owner operating a tablet POS terminal"
        />
        <span className="sv-vis-soft__caption">In-store operations · Real-time sync</span>
      </div>

      {/* Sculptural floating architecture surface */}
      <div className="sv-vis-soft__layer sv-parallax-fast">
        <div className="sv-vis-soft__tabs" role="tablist" aria-label="Software modules">
          {SYSTEM_MODULES.map((m) => (
            <button
              key={m.key}
              type="button"
              role="tab"
              aria-selected={m.key === current.key}
              className={`sv-soft-tab${m.key === current.key ? " is-active" : ""}`}
              onClick={() => setModKey(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div key={current.key} className="sv-vis-soft__body sv-panel-in">
          <div className="sv-vis-soft__head">
            <span className="sv-vis-soft__code">{current.code}</span>
            <span className="sv-vis-soft__pulse">
              <i aria-hidden="true" /> Connected System
            </span>
          </div>
          <p className="sv-vis-soft__lead">{current.headline}</p>

          {/* Connected Signal Path */}
          <div className="sv-vis-soft__flow" aria-label="Workflow sequence">
            {current.flow.map((step, i) => (
              <div key={step} className="sv-vis-soft__node">
                <span>{step}</span>
                {i < current.flow.length - 1 && (
                  <svg viewBox="0 0 28 12" fill="none" aria-hidden="true">
                    <path
                      d="M1 6h24M20 2l5 4-5 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>

          {/* Clean Typographic Status Rows */}
          <div className="sv-vis-soft__rows">
            {current.rows.map((r) => (
              <div key={r.label} className="sv-vis-soft__row">
                <div>
                  <strong>{r.label}</strong>
                  <small>{r.meta}</small>
                </div>
                <span className="sv-vis-soft__state">{r.state}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   03 — Creative Design & Branding
   Editorial Poster Monograph & Interactive Brand Specimen
   ───────────────────────────────────────────────────────────── */
const BRAND_PLATES = [
  {
    id: "identity",
    label: "Identity System",
    edition: "PLATE 01 / MONOGRAPH",
    glyph: "Aa",
    title: "Visual clarity built to outlast trends.",
    sub: "Logo construction · Grids · Brand books",
  },
  {
    id: "packaging",
    label: "Print & Packaging",
    edition: "PLATE 02 / TACTILE",
    glyph: "Kg",
    title: "Tactile presence from packaging to poster.",
    sub: "Packaging · Flyers · Signage · Print craft",
  },
  {
    id: "campaigns",
    label: "Campaign Craft",
    edition: "PLATE 03 / EDITORIAL",
    glyph: "03",
    title: "Cohesive digital storytelling across every touchpoint.",
    sub: "Social direction · Launch kits · Art direction",
  },
] as const;

export function BrandingExhibitionVisual() {
  const [plateId, setPlateId] = useState<(typeof BRAND_PLATES)[number]["id"]>(
    "identity"
  );
  const current =
    BRAND_PLATES.find((p) => p.id === plateId) ?? BRAND_PLATES[0];

  return (
    <div className="sv-vis-brand">
      {/* Left Tall Architectural Brand Specimen Poster */}
      <div className="sv-poster sv-parallax-slow">
        <div className="sv-poster__top">
          <span>{current.edition}</span>
          <span>MAGALAS STUDIO</span>
        </div>

        <div key={current.id} className="sv-poster__center sv-panel-in">
          <div className="sv-poster__glyph" aria-hidden="true">
            {current.glyph}
          </div>
          <p className="sv-poster__headline">{current.title}</p>
          <span className="sv-poster__sub">{current.sub}</span>
        </div>

        {/* Strict Brand Swatch Strip */}
        <div className="sv-poster__swatches" aria-label="MAGALAS identity palette">
          <span style={{ background: "#172923", color: "#F5F4EF" }}>#172923</span>
          <span style={{ background: "#F5F4EF", color: "#172923" }}>#F5F4EF</span>
          <span style={{ background: "#B9E769", color: "#172923" }}>#B9E769</span>
          <span style={{ background: "#69766F", color: "#F5F4EF" }}>#69766F</span>
        </div>

        <div className="sv-poster__switcher" role="tablist" aria-label="Brand specimen plates">
          {BRAND_PLATES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === current.id}
              className={`sv-poster__btn${p.id === current.id ? " is-active" : ""}`}
              onClick={() => setPlateId(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Offset Tactile Print / Packaging Composition */}
      <div className="sv-brand-spread sv-parallax-fast">
        <figure className="sv-brand-spread__fig">
          <img
            src="/images/projects/proj-graphic.jpg"
            alt="Kilele single-origin coffee brand identity and packaging showcase"
          />
          <figcaption>
            <span>03 / A</span>
            <span>Packaging &amp; Digital Identity · Kilele Arabica</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   04 — Digital Products & Platforms
   Interactive 3-Stage Evolution: Concept → Architecture → Live Product
   ───────────────────────────────────────────────────────────── */
const PRODUCT_STAGES = [
  {
    id: "concept",
    num: "01",
    label: "Concept & MVP",
    summary: "Distilling the core user value into a focused, testable first release.",
  },
  {
    id: "architecture",
    num: "02",
    label: "Platform Architecture",
    summary: "Modular services connecting web, mobile, authentication, and scalable data.",
  },
  {
    id: "live",
    num: "03",
    label: "Live Digital Product",
    summary: "Polished multi-device interfaces designed to ship, learn, and scale over time.",
  },
] as const;

export function ProductEcosystemVisual() {
  const [stageId, setStageId] = useState<(typeof PRODUCT_STAGES)[number]["id"]>(
    "live"
  );
  const current =
    PRODUCT_STAGES.find((s) => s.id === stageId) ?? PRODUCT_STAGES[2];

  return (
    <div className="sv-vis-prod">
      <div className="sv-prod-controls" role="tablist" aria-label="Product evolution stages">
        {PRODUCT_STAGES.map((s) => {
          const active = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`sv-prod-step${active ? " is-active" : ""}`}
              onClick={() => setStageId(s.id)}
            >
              <span className="sv-prod-step__num">{s.num}</span>
              <span className="sv-prod-step__label">{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="sv-prod-stage">
        {stageId === "concept" && (
          <div key="concept" className="sv-prod-blueprint sv-panel-in">
            <div className="sv-prod-blueprint__grid">
              <div className="sv-bp-col">
                <span>01 / PROBLEM HYPOTHESIS</span>
                <strong>Single friction point</strong>
                <p>Define the core task users repeat weekly and strip out noise.</p>
              </div>
              <div className="sv-bp-col">
                <span>02 / CORE FLOW</span>
                <strong>Onboard → Act → Value</strong>
                <p>Wireframed user journey validated before writing heavy code.</p>
              </div>
              <div className="sv-bp-col is-lime">
                <span>03 / MVP SCOPE</span>
                <strong>Shippable V1</strong>
                <p>Lean, reliable release ready for real customers and feedback.</p>
              </div>
            </div>
            <svg
              className="sv-bp-svg"
              viewBox="0 0 960 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 60 C 200 60, 220 20, 480 60 C 740 100, 760 60, 920 60"
                stroke="rgba(185,231,105,0.55)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle cx="40" cy="60" r="5" fill="#F5F4EF" />
              <circle cx="480" cy="60" r="6" fill="#B9E769" />
              <circle cx="920" cy="60" r="5" fill="#B9E769" />
            </svg>
          </div>
        )}

        {stageId === "architecture" && (
          <div key="architecture" className="sv-prod-arch sv-panel-in">
            <div className="sv-arch-tier">
              <span className="sv-arch-tag">CLIENTS</span>
              <div className="sv-arch-items">
                <div>Web Application</div>
                <div>Mobile Experience</div>
                <div>Admin Portal</div>
              </div>
            </div>
            <div className="sv-arch-connector" aria-hidden="true" />
            <div className="sv-arch-tier is-core">
              <span className="sv-arch-tag">CORE API &amp; LOGIC</span>
              <div className="sv-arch-items">
                <div>Auth &amp; Roles</div>
                <div>Business Rules</div>
                <div>Webhooks &amp; Payments</div>
              </div>
            </div>
            <div className="sv-arch-connector" aria-hidden="true" />
            <div className="sv-arch-tier">
              <span className="sv-arch-tag">DATA &amp; INFRA</span>
              <div className="sv-arch-items">
                <div>Structured Database</div>
                <div>File Storage</div>
                <div>Automated Backups</div>
              </div>
            </div>
          </div>
        )}

        {stageId === "live" && (
          <div key="live" className="sv-prod-live sv-panel-in">
            <div className="sv-prod-live__media">
              <img
                src="/images/projects/proj-joyvite.jpg"
                alt="Joyvite digital invitation and RSVP mobile product built by MAGALAS"
              />
            </div>
            <div className="sv-prod-live__aside">
              <span className="sv-prod-live__kicker">LIVE PRODUCT · JOYVITE</span>
              <h4>From idea to multi-device platform.</h4>
              <p>
                Guest invitations, digital RSVP tracking, and structured event
                management engineered inside the MAGALAS product ecosystem.
              </p>
              <div className="sv-prod-live__specs">
                <span>Web + Mobile</span>
                <span>Modular Core</span>
                <span>Built to Scale</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="sv-prod-caption">{current.summary}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   05 — Digital Marketing & Growth
   Dynamic Editorial Campaign Collage (Non-Dashboard)
   ───────────────────────────────────────────────────────────── */
export function GrowthCampaignVisual() {
  return (
    <div className="sv-vis-growth">
      {/* Tall Mobile Story Campaign Frame */}
      <div className="sv-story-frame sv-parallax-fast">
        <img
          src="/images/websites/web-realestate.jpg"
          alt="Digital campaign mobile story creative preview"
        />
        <div className="sv-story-frame__top">
          <span className="sv-story-frame__pill">CAMPAIGN STORY</span>
          <span>01 / 04</span>
        </div>
        <div className="sv-story-frame__bottom">
          <p className="sv-story-frame__title">Designed to stop the scroll.</p>
          <span className="sv-story-frame__sub">Social Content · Paid Creative</span>
        </div>
      </div>

      {/* Offset Editorial Campaign Horizontal Frame */}
      <div className="sv-campaign-side sv-parallax-slow">
        <figure className="sv-campaign-card">
          <img
            src="/images/websites/web-restaurant.jpg"
            alt="Hospitality brand content direction and digital presence"
          />
          <figcaption>
            <span>CONTENT DIRECTION</span>
            <strong>Story-led brand visibility across every channel.</strong>
          </figcaption>
        </figure>

        {/* Minimal Editorial Cadence Strip */}
        <div className="sv-cadence" aria-label="Growth cadence">
          <div>
            <span>01</span>
            <strong>Position</strong>
          </div>
          <div>
            <span>02</span>
            <strong>Create</strong>
          </div>
          <div>
            <span>03</span>
            <strong>Publish</strong>
          </div>
          <div>
            <span>04</span>
            <strong>Refine</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   06 — IT & Technology Solutions
   Architectural Workspace Plate + Precision Infrastructure Topology
   ───────────────────────────────────────────────────────────── */
export function InfrastructureVisual() {
  return (
    <div className="sv-vis-infra">
      <div className="sv-infra-plate sv-parallax-slow">
        <img
          src="/images/websites/web-fintech.jpg"
          alt="Modern business workspace equipped with clean workstations and connected technology"
        />
        <div className="sv-infra-overlay">
          <span className="sv-infra-tag">WORKSPACE &amp; NETWORK ARCHITECTURE</span>
          <div className="sv-infra-layers">
            <div>
              <span>01</span>
              <strong>Hardware &amp; Workstations</strong>
            </div>
            <div>
              <span>02</span>
              <strong>Reliable Network Setup</strong>
            </div>
            <div>
              <span>03</span>
              <strong>Cloud &amp; Backup Hygiene</strong>
            </div>
            <div>
              <span>04</span>
              <strong>Ongoing Technical Care</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   07 — Automation & Digital Transformation
   Interactive Before / After Connected Workflow Canvas
   ───────────────────────────────────────────────────────────── */
const WORKFLOW_NODES = [
  {
    id: "in",
    title: "Customer Inquiry",
    manual: "Lost across chats & calls",
    connected: "Captured automatically",
  },
  {
    id: "crm",
    title: "Central Record",
    manual: "Copied into spreadsheets",
    connected: "Logged & tagged instantly",
  },
  {
    id: "alert",
    title: "WhatsApp & Email",
    manual: "Delayed manual reply",
    connected: "Instant alert dispatched",
  },
  {
    id: "ops",
    title: "Billing & Stock",
    manual: "Re-entered twice",
    connected: "Synced via API",
  },
  {
    id: "view",
    title: "Owner Visibility",
    manual: "End-of-week guesswork",
    connected: "Live operational clarity",
  },
] as const;

export function AutomationWorkflowVisual() {
  const [mode, setMode] = useState<"connected" | "manual">("connected");
  const isConnected = mode === "connected";

  return (
    <div className={`sv-vis-auto${isConnected ? " is-connected" : " is-manual"}`}>
      <div className="sv-auto-head">
        <div className="sv-auto-toggle" role="tablist" aria-label="Workflow transformation view">
          <button
            type="button"
            role="tab"
            aria-selected={!isConnected}
            className={`sv-auto-btn${!isConnected ? " is-active" : ""}`}
            onClick={() => setMode("manual")}
          >
            Before · Manual Process
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isConnected}
            className={`sv-auto-btn${isConnected ? " is-active" : ""}`}
            onClick={() => setMode("connected")}
          >
            After · Connected by MAGALAS
          </button>
        </div>
        <span className="sv-auto-status" aria-live="polite">
          <i aria-hidden="true" />
          {isConnected
            ? "Single automated pathway · Zero duplicate entry"
            : "Fragmented steps · Manual handoffs & delays"}
        </span>
      </div>

      <div className="sv-auto-canvas">
        {/* Background SVG flow line connecting all 5 nodes on desktop */}
        <svg
          className="sv-auto-svg"
          viewBox="0 0 1120 120"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="sv-auto-track"
            d={
              isConnected
                ? "M 56 60 L 1064 60"
                : "M 56 36 C 210 92, 340 16, 560 78 C 760 112, 910 26, 1064 82"
            }
          />
          {isConnected && (
            <path className="sv-auto-pulse" d="M 56 60 L 1064 60" />
          )}
        </svg>

        <div className="sv-auto-nodes">
          {WORKFLOW_NODES.map((node, idx) => (
            <div
              key={node.id}
              className="sv-auto-node"
              style={{
                ["--drift-y" as string]:
                  !isConnected && idx % 2 === 1 ? "22px" : !isConnected && idx === 2 ? "-16px" : "0px",
              }}
            >
              <span className="sv-auto-node__num">0{idx + 1}</span>
              <strong className="sv-auto-node__title">{node.title}</strong>
              <span className="sv-auto-node__note">
                {isConnected ? node.connected : node.manual}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
