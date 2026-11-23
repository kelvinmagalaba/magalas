"use client";

import { useState } from "react";

/**
 * Realistic, interactive DOM/SVG browser & software UI previews.
 * Replaces generic AI stock imagery with actual engineered interfaces
 * for MAGALAS website concepts, software products (JoyVite, Event Seating,
 * Bulk Messaging, BMS) and agency capabilities.
 */
export function LiveWebsitePreview({ slug }: { slug: string }) {
  const [tab, setTab] = useState(0);

  switch (slug) {
    case "zanzibar-coral-hotel":
      return (
        <div className="lui lui--hotel">
          <div className="lui__nav">
            <span className="lui__brand">CORAL HOUSE · ZANZIBAR</span>
            <div className="lui__pills">
              {["Ocean Villa", "Coral Suite", "Tidal Dining"].map((t, i) => (
                <button
                  key={t}
                  type="button"
                  className={tab === i ? "is-on" : ""}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTab(i);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <span className="lui__cta">Direct Booking ↗</span>
          </div>

          <div className="lui__stage-split">
            <div className="lui__copy">
              <span className="lui__kicker">
                0{tab + 1} /INDIAN OCEAN SANCTUARY · 6°09&apos;S 39°11&apos;E
              </span>
              <h4 className="lui__serif-h">
                {tab === 0
                  ? "Stay by the Ocean."
                  : tab === 1
                  ? "Carved Coral Suites."
                  : "Open-Fire Coastal Table."}
              </h4>
              <p className="lui__p">
                {tab === 0
                  ? "Private coral-stone villas with direct reef access and zero third-party commission."
                  : tab === 1
                  ? "Hand-plastered lime walls, monsoon breeze terraces and private plunge pools."
                  : "Daily catch, spice-island botanicals and sunset listening sessions."}
              </p>
              <div className="lui__booking-strip">
                <div>
                  <small>CHECK IN</small>
                  <strong>Dec 18</strong>
                </div>
                <div>
                  <small>SUITE</small>
                  <strong>
                    {tab === 0
                      ? "Oceanfront"
                      : tab === 1
                      ? "Penthouse"
                      : "Chef Table"}
                  </strong>
                </div>
                <div>
                  <small>RATE</small>
                  <strong>$420 / night</strong>
                </div>
                <span className="lui__badge-lime">Instant Confirm</span>
              </div>
            </div>

            <div className="lui__arch-card">
              <svg viewBox="0 0 260 190" className="lui__svg">
                <rect
                  x="12"
                  y="12"
                  width="236"
                  height="166"
                  rx="12"
                  fill="#1e342d"
                  stroke="rgba(185,231,105,0.35)"
                />
                <circle cx="190" cy="62" r="28" fill="rgba(185,231,105,0.22)" />
                <circle cx="190" cy="62" r="14" fill="#B9E769" />
                <path
                  d="M12 135 Q 80 118, 145 135 T 248 130 L 248 178 L 12 178 Z"
                  fill="rgba(245,244,239,0.12)"
                />
                <line
                  x1="32"
                  y1="44"
                  x2="120"
                  y2="44"
                  stroke="#F5F4EF"
                  strokeWidth="2"
                />
                <line
                  x1="32"
                  y1="58"
                  x2="94"
                  y2="58"
                  stroke="rgba(245,244,239,0.5)"
                  strokeWidth="2"
                />
                <text
                  x="32"
                  y="156"
                  fill="#B9E769"
                  fontSize="10"
                  fontWeight="700"
                >
                  HIGH TIDE 17:40 · 28°C
                </text>
              </svg>
            </div>
          </div>
        </div>
      );

    case "ledgerly-finance-cloud":
      return (
        <div className="lui lui--light">
          <div className="lui__nav">
            <span className="lui__brand">LEDGERLY · TREASURY OS</span>
            <span className="lui__badge-lime">LIVE RECONCILIATION</span>
          </div>
          <div className="lui__metrics-row">
            <div className="lui__mcard">
              <small>NET CASHFLOW (30D)</small>
              <strong>TZS 148,420,000</strong>
              <span className="lui__up">+18.4% vs last month</span>
            </div>
            <div className="lui__mcard">
              <small>SETTLED INVOICES</small>
              <strong>99.2%</strong>
              <span>Automated mobile money match</span>
            </div>
            <div className="lui__mcard">
              <small>ACTIVE BRANCHES</small>
              <strong>08 Locations</strong>
              <span>Real-time ledger sync</span>
            </div>
          </div>
          <div className="lui__bars-chart">
            {[48, 64, 55, 82, 74, 94, 88, 100, 79, 92].map((h, i) => (
              <div key={i} className="lui__bar-col">
                <span style={{ height: `${h}%` }} />
                <small>W{i + 1}</small>
              </div>
            ))}
          </div>
        </div>
      );

    case "atelier-nuru-architects":
      return (
        <div className="lui lui--mono">
          <div className="lui__nav">
            <span className="lui__brand">ATELIER NURU · MONOGRAPH</span>
            <span>DAR ES SALAAM / ZANZIBAR</span>
          </div>
          <div className="lui__swiss-grid">
            <div>
              <span className="lui__kicker">CIVIC PAVILION</span>
              <h4 className="lui__serif-h">Architecture of Quiet Permanence.</h4>
              <p className="lui__p">
                Rammed earth, cast concrete and passive tropical ventilation
                studies.
              </p>
            </div>
            <svg viewBox="0 0 220 140" className="lui__svg">
              <rect
                x="10"
                y="10"
                width="200"
                height="120"
                fill="none"
                stroke="#172923"
                strokeWidth="1.2"
              />
              <line
                x1="75"
                y1="10"
                x2="75"
                y2="130"
                stroke="#172923"
                strokeDasharray="4 4"
              />
              <line
                x1="145"
                y1="10"
                x2="145"
                y2="130"
                stroke="#172923"
                strokeDasharray="4 4"
              />
              <path
                d="M25 110 L75 45 L145 45 L195 110 Z"
                fill="rgba(23,41,35,0.08)"
                stroke="#172923"
                strokeWidth="1.6"
              />
              <circle cx="110" cy="45" r="5" fill="#B9E769" stroke="#172923" />
            </svg>
          </div>
        </div>
      );

    case "kilele-specialty-roasters":
      return (
        <div className="lui lui--dark">
          <div className="lui__nav">
            <span className="lui__brand">KILELE · 1,900M ARABICA</span>
            <span className="lui__badge-lime">HARVEST 2026</span>
          </div>
          <div className="lui__stage-split">
            <div>
              <span className="lui__kicker">MOSHI · KILIMANJARO SLOPES</span>
              <h4 className="lui__serif-h">Grown on Volcanic Soil.</h4>
              <div className="lui__roast-meters">
                <span>Acidity ●●●●○</span>
                <span>Body ●●●●●</span>
                <span>Notes: Blackcurrant · Cocoa</span>
              </div>
            </div>
            <div className="lui__pack-box">
              <span>250G WHOLE BEAN</span>
              <strong>LOT #04 — BOURBON</strong>
              <small>TZS 24,000 · Direct Subscription</small>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="lui lui--dark">
          <div className="lui__nav">
            <span className="lui__brand">
              {slug.replace(/-/g, " ").toUpperCase()}
            </span>
            <span className="lui__badge-lime">INTERACTIVE SYSTEM</span>
          </div>
          <div className="lui__stage-split">
            <div>
              <span className="lui__kicker">MAGALAS STUDIO BLUEPRINT</span>
              <h4 className="lui__serif-h">
                Engineered for Speed &amp; Conversion.
              </h4>
              <p className="lui__p">
                Responsive 12-column grid, custom motion choreography and clean
                component architecture.
              </p>
            </div>
            <svg viewBox="0 0 200 140" className="lui__svg">
              <circle
                cx="100"
                cy="70"
                r="52"
                fill="none"
                stroke="rgba(185,231,105,0.45)"
                strokeWidth="1.5"
              />
              <circle
                cx="100"
                cy="70"
                r="30"
                fill="none"
                stroke="#F5F4EF"
                strokeDasharray="4 4"
              />
              <circle cx="100" cy="70" r="8" fill="#B9E769" />
            </svg>
          </div>
        </div>
      );
  }
}

export function LiveSoftwareMockup({ slug }: { slug: string }) {
  const [selectedTable, setSelectedTable] = useState(0);
  const [rsvpFilter, setRsvpFilter] = useState<"all" | "vip" | "checked">(
    "all"
  );

  // 01 — JoyVite Digital Invitations & QR Check-in
  if (slug.includes("joyvite")) {
    return (
      <div className="sui sui--joyvite">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>JoyVite · Event &amp; Digital Invitation OS</span>
          </div>
          <div className="sui__tabs">
            {(
              [
                ["all", "284 Confirmed"],
                ["vip", "64 VIP Passes"],
                ["checked", "192 Checked In"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={rsvpFilter === k ? "is-on" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setRsvpFilter(k);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="sui__joy-grid">
          {/* Digital Invitation Card Pass */}
          <div className="sui__pass">
            <span className="sui__pass-tag">DIGITAL INVITATION PASS · #JV-084</span>
            <h4>Amina &amp; Daniel — Royal Gala</h4>
            <p> Serena Ballroom, Dar es Salaam · 18:30 EAT</p>
            <div className="sui__pass-row">
              <div>
                <small>GUEST</small>
                <strong>Hon. Neema Mwakasege</strong>
              </div>
              <div>
                <small>TABLE</small>
                <strong>VIP Table 02 · Seat B</strong>
              </div>
              <div className="sui__qr" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          {/* Live Gate Check-in & WhatsApp RSVP Telemetry */}
          <div className="sui__telemetry">
            <div className="sui__stat-pair">
              <div>
                <small>WHATSAPP CARDS DELIVERED</small>
                <strong>300 / 300 (100%)</strong>
              </div>
              <div>
                <small>QR GATE SCAN SPEED</small>
                <strong>0.4s / guest</strong>
              </div>
            </div>

            <div className="sui__guest-rows">
              {[
                { name: "Dr. Kelvin Massawe", tier: "VIP", status: "Checked In ✓", table: "T-01" },
                { name: "Fatma Said Bakari", tier: "VIP", status: "Checked In ✓", table: "T-02" },
                { name: "David & Sarah Kimaro", tier: "Double", status: "RSVP Confirmed", table: "T-04" },
              ].map((g) => (
                <div key={g.name} className="sui__grow">
                  <div>
                    <strong>{g.name}</strong>
                    <small>{g.tier} Pass · {g.table}</small>
                  </div>
                  <span className="sui__gstatus">{g.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 02 — RetailOS (Retail Management & POS)
  if (slug.includes("retailos") || slug.includes("duka")) {
    return (
      <div className="sui sui--light">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>RetailOS · Point of Sale &amp; Multi-Branch Stock</span>
          </div>
          <span className="lui__badge-lime">04 BRANCHES SYNCED</span>
        </div>

        <div className="lui__metrics-row" style={{ padding: 20 }}>
          <div className="lui__mcard">
            <small>TODAY&apos;S REVENUE</small>
            <strong>TZS 6,840,000</strong>
            <span className="lui__up">142 receipts · M-Pesa &amp; Cash</span>
          </div>
          <div className="lui__mcard">
            <small>ACTIVE INVENTORY</small>
            <strong>1,284 SKUs</strong>
            <span>03 low-stock reorder alerts</span>
          </div>
          <div className="lui__mcard">
            <small>CASHIER AUDIT</small>
            <strong>100% Balanced</strong>
            <span>Real-time shift reconciliation</span>
          </div>
        </div>
      </div>
    );
  }

  // 03 — NEXLink (ISP Management Platform)
  if (slug.includes("nexlink")) {
    return (
      <div className="sui sui--dark">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>NEXLink · ISP Billing &amp; Subscriber Telemetry</span>
          </div>
          <span className="lui__badge-lime">99.94% NETWORK UPTIME</span>
        </div>

        <div className="sui__msg-grid">
          <div className="sui__composer">
            <small>AUTOMATED MOBILE MONEY RENEWAL</small>
            <p className="sui__bubble">
              Fiber 50Mbps Plan renewed for <b>Sub #NL-4092</b> via M-Pesa
              webhook. Router session provisioned in <b>0.6s</b>.
            </p>
            <div className="sui__progress">
              <div className="sui__progress-bar">
                <span style={{ width: "92%" }} />
              </div>
              <small>1,840 active fiber &amp; wireless subscribers online</small>
            </div>
          </div>

          <div className="sui__msg-stats">
            <div>
              <small>BILLING AUTOMATION</small>
              <strong>Instant Voucher &amp; PPPoE Activation</strong>
            </div>
            <div>
              <small>BANDWIDTH NODES</small>
              <strong>14 Access Points · Dar es Salaam</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 04 — VeagroHub (Business & Supply Chain Management)
  if (slug.includes("veagrohub")) {
    return (
      <div className="sui sui--light">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>VeagroHub · Procurement, Warehouse &amp; Distribution ERP</span>
          </div>
          <span className="lui__badge-lime">SUPPLY CHAIN LIVE</span>
        </div>

        <div className="lui__metrics-row" style={{ padding: 20 }}>
          <div className="lui__mcard">
            <small>WAREHOUSE STOCK</small>
            <strong>420.5 Metric Tons</strong>
            <span className="lui__up">3 regional depots active</span>
          </div>
          <div className="lui__mcard">
            <small>DISPATCH ORDERS</small>
            <strong>38 In Transit</strong>
            <span>Automated waybills &amp; delivery proof</span>
          </div>
          <div className="lui__mcard">
            <small>SUPPLIER SETTLEMENTS</small>
            <strong>TZS 94.2M</strong>
            <span>Verified intake &amp; quality grading</span>
          </div>
        </div>
      </div>
    );
  }
  if (slug.includes("seating")) {
    const tables = [
      { id: "T-01", name: "Presidential VIP", seats: "10 / 10", status: "Full" },
      { id: "T-02", name: "Executive Board", seats: "8 / 10", status: "2 Open" },
      { id: "T-03", name: "Family & Hosts", seats: "10 / 10", status: "Full" },
      { id: "T-04", name: "Partners East", seats: "9 / 10", status: "1 Open" },
    ];
    return (
      <div className="sui sui--light">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>Event Seating · Interactive Banquet Floorplan</span>
          </div>
          <span className="lui__badge-lime">37 / 40 SEATS ASSIGNED</span>
        </div>

        <div className="sui__seating-grid">
          <div className="sui__floorplan">
            {tables.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`sui__table-node${
                  selectedTable === idx ? " is-active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedTable(idx);
                }}
              >
                <span className="sui__table-ring" />
                <strong>{t.id}</strong>
                <small>{t.seats}</small>
              </button>
            ))}
          </div>

          <div className="sui__table-inspector">
            <span className="lui__kicker">
              ACTIVE TABLE · {tables[selectedTable].id}
            </span>
            <h4>{tables[selectedTable].name}</h4>
            <p className="muted" style={{ fontSize: 13 }}>
              Capacity: {tables[selectedTable].seats} seated · Status:{" "}
              {tables[selectedTable].status}
            </p>
            <div className="sui__seat-pills">
              {["Seat 1 · Confirmed", "Seat 2 · Checked In", "Seat 3 · VIP Dietary", "Seat 4 · Confirmed"].map(
                (s) => (
                  <span key={s}>{s}</span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 03 — Bulk Messaging Automation
  if (slug.includes("messaging")) {
    return (
      <div className="sui sui--dark">
        <div className="sui__topbar">
          <div className="mega__dots">
            <i />
            <i />
            <i />
            <span>MAGALAS Broadcast · SMS &amp; WhatsApp Pipeline</span>
          </div>
          <span className="lui__badge-lime">99.4% DELIVERY RATE</span>
        </div>

        <div className="sui__msg-grid">
          <div className="sui__composer">
            <small>TEMPLATE PREVIEW WITH DYNAMIC TOKENS</small>
            <p className="sui__bubble">
              Habari <b>{"{{guest_name}}"}</b>, your digital pass for{" "}
              <b>{"{{event_title}}"}</b> is ready. Your assigned seat is{" "}
              <b>{"{{table_no}}"}</b>. Show your QR pass at the entrance.
            </p>
            <div className="sui__progress">
              <div className="sui__progress-bar">
                <span style={{ width: "94%" }} />
              </div>
              <small>1,420 / 1,500 messages delivered in 18s</small>
            </div>
          </div>

          <div className="sui__msg-stats">
            <div>
              <small>CHANNELS</small>
              <strong>WhatsApp + Local SMS Sender ID</strong>
            </div>
            <div>
              <small>AUTOMATION TRIGGERS</small>
              <strong>RSVP Reminder · Payment Receipt · Gate Pass</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 04 — Business Management Systems (POS / ERP / School / SACCO)
  return (
    <div className="sui sui--light">
      <div className="sui__topbar">
        <div className="mega__dots">
          <i />
          <i />
          <i />
          <span>MAGALAS BMS · Multi-Branch POS, Stock &amp; Finance</span>
        </div>
        <span className="lui__badge-lime">ALL BRANCHES ONLINE</span>
      </div>

      <div className="lui__metrics-row">
        <div className="lui__mcard">
          <small>TODAY&apos;S SALES</small>
          <strong>TZS 6,840,000</strong>
          <span className="lui__up">142 transactions · M-Pesa &amp; Cash</span>
        </div>
        <div className="lui__mcard">
          <small>STOCK HEALTH</small>
          <strong>1,284 SKUs</strong>
          <span>03 low-stock reorder alerts</span>
        </div>
        <div className="lui__mcard">
          <small>AUDIT TRAIL</small>
          <strong>100% Verified</strong>
          <span>Role-based cashier &amp; manager logs</span>
        </div>
      </div>
    </div>
  );
}
