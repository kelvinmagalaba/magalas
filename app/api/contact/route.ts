import type { NextRequest } from "next/server";

type RateBucket = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const DEDUP_WINDOW_MS = 30 * 1000;

const rateStore = new Map<string, RateBucket>();
const recentSubmissions = new Map<
  string,
  { referenceNumber: string; expiresAt: number }
>();

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) return true;
  entry.count += 1;
  return false;
}

function str(val: unknown, maxLen = 4000): string {
  return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
}

function generateReference(kind: "project" | "consultation"): string {
  const prefix = kind === "consultation" ? "CNS" : "MGL";
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `${prefix}-${stamp}${rand}`;
}

export async function POST(request: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  // Honeypot spam trap — silently succeed without processing
  const honeypot = str(payload.company_website, 200);
  if (honeypot.length > 0) {
    return Response.json({
      ok: true,
      referenceNumber: "MGL-ACCEPTED",
      receivedAt: new Date().toISOString(),
      storedInDatabase: false,
      emailDelivered: false,
    });
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        error:
          "Too many submissions in a short time. Please wait a few minutes or message us on WhatsApp.",
      },
      { status: 429 },
    );
  }

  const kind: "project" | "consultation" =
    payload.kind === "consultation" ? "consultation" : "project";

  // Accept both new structured keys and legacy StartBriefForm keys
  const fullName = str(payload.full_name ?? payload.name, 140);
  const email = str(payload.email, 180);
  const phone = str(payload.phone, 60);
  const companyName = str(payload.company_name ?? payload.company, 140);
  const serviceCategory =
    str(payload.service_category, 120) ||
    (Array.isArray(payload.services)
      ? payload.services
          .filter((s): s is string => typeof s === "string")
          .join(", ")
      : "");
  const projectName = str(payload.project_name, 160);
  const problemStatement = str(payload.problem_statement, 2000);
  const buildGoal = str(payload.build_goal, 2000);
  const projectDescription = str(
    payload.project_description ?? payload.message,
    4000,
  );
  const budgetRange = str(payload.budget_range ?? payload.budget, 100);
  const timeline = str(payload.timeline, 100);
  const source = str(payload.source, 100);
  const referenceUrl = str(payload.reference_url, 500);
  const consent =
    payload.consent === undefined ? true : Boolean(payload.consent);

  // Consultation-specific fields
  const meetingTopic = str(payload.meeting_topic, 240);
  const preferredDate = str(payload.preferred_date, 40);
  const preferredTimeWindow = str(payload.preferred_time_window, 80);
  const timezone = str(payload.timezone, 80);
  const meetingMethod = str(payload.meeting_method, 60);

  if (!fullName) {
    return Response.json(
      { ok: false, field: "full_name", error: "Please enter your full name." },
      { status: 400 },
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      {
        ok: false,
        field: "email",
        error: "Please enter a valid email address.",
      },
      { status: 400 },
    );
  }

  if (kind === "project") {
    if (!serviceCategory) {
      return Response.json(
        {
          ok: false,
          field: "service_category",
          error: "Please select the service you are interested in.",
        },
        { status: 400 },
      );
    }
    if (!projectDescription || projectDescription.length < 10) {
      return Response.json(
        {
          ok: false,
          field: "project_description",
          error:
            "Please briefly describe your project or idea (at least 10 characters).",
        },
        { status: 400 },
      );
    }
  } else {
    if (!meetingTopic) {
      return Response.json(
        {
          ok: false,
          field: "meeting_topic",
          error: "Please share a brief topic for the discovery consultation.",
        },
        { status: 400 },
      );
    }
    if (!preferredDate) {
      return Response.json(
        {
          ok: false,
          field: "preferred_date",
          error: "Please select a preferred date.",
        },
        { status: 400 },
      );
    }
  }

  if (!consent) {
    return Response.json(
      {
        ok: false,
        field: "consent",
        error:
          "Please confirm privacy consent so we can respond to your request.",
      },
      { status: 400 },
    );
  }

  // Duplicate submission prevention
  const now = Date.now();
  const dedupKey = `${ip}|${kind}|${email.toLowerCase()}|${(projectDescription || meetingTopic).slice(0, 60)}`;
  const existing = recentSubmissions.get(dedupKey);
  if (existing && existing.expiresAt > now) {
    return Response.json({
      ok: true,
      duplicate: true,
      id: existing.referenceNumber,
      referenceNumber: existing.referenceNumber,
      receivedAt: new Date().toISOString(),
      storedInDatabase: false,
      emailDelivered: false,
    });
  }

  const nowIso = new Date().toISOString();
  const referenceNumber = generateReference(kind);
  const compiledProjectNotes = [
    projectName ? `Project Name: ${projectName}` : null,
    projectDescription,
    problemStatement ? `Problem to Solve: ${problemStatement}` : null,
    buildGoal ? `Goal / What to Build: ${buildGoal}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  const record = {
    reference_number: referenceNumber,
    kind,
    full_name: fullName,
    email,
    phone,
    company_name: companyName,
    service_category:
      kind === "consultation"
        ? `Consultation: ${meetingMethod || "Discovery"}`
        : serviceCategory,
    project_description:
      kind === "consultation"
        ? `Topic: ${meetingTopic} | Preferred Date: ${preferredDate}${preferredTimeWindow ? ` (${preferredTimeWindow})` : ""} | Timezone: ${timezone || "Not specified"} | Method: ${meetingMethod || "Google Meet"}`
        : compiledProjectNotes,
    budget_range: budgetRange,
    timeline,
    source,
    attachment_urls: referenceUrl ? [referenceUrl] : [],
    consent,
    status: "New",
    created_at: nowIso,
    updated_at: nowIso,
  };

  let storedInDatabase = false;
  let emailDelivered = false;
  let studioAccepted = false;

  // 1. Optional Supabase persistence (server-side service role only, never exposed to client)
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const dbRes = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/rest/v1/project_inquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify(record),
        },
      );
      if (dbRes.ok) storedInDatabase = true;
    } catch {
      storedInDatabase = false;
    }
  }

  // 2. Optional Resend transactional email notifications (only report success if provider confirms)
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "MAGALAS <onboarding@resend.dev>";

  if (resendKey && notifyTo) {
    try {
      const studioSubject =
        kind === "consultation"
          ? `New Consultation Request — ${fullName}`
          : `New Project Inquiry — ${fullName}`;
      const studioBody = [
        `Reference: ${referenceNumber}`,
        `Type: ${kind}`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        phone ? `Phone / WhatsApp: ${phone}` : null,
        companyName ? `Company: ${companyName}` : null,
        `Service: ${record.service_category}`,
        budgetRange ? `Budget: ${budgetRange}` : null,
        timeline ? `Timeline: ${timeline}` : null,
        source ? `Source: ${source}` : null,
        `Submitted: ${nowIso}`,
        "",
        "Details:",
        record.project_description,
      ]
        .filter(Boolean)
        .join("\n");

      const studioRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyTo],
          reply_to: email,
          subject: studioSubject,
          text: studioBody,
        }),
      });

      studioAccepted = studioRes.ok;
      const clientRes =
        studioAccepted &&
        (await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject:
              kind === "consultation"
                ? "We Received Your Consultation Request — MAGALAS"
                : "We Received Your Project Inquiry — MAGALAS",
            text: [
              "Thank you for reaching out to MAGALAS.",
              "",
              kind === "consultation"
                ? "We have received your discovery consultation request and will follow up to confirm your meeting time."
                : "We have received your project inquiry and will review the information you shared. Our team will contact you to discuss the next steps.",
              "",
              `Your reference is: ${referenceNumber}`,
              "",
              "Technology Designed Around Your Business.",
            ].join("\n"),
          }),
        }));

      emailDelivered = Boolean(clientRes && clientRes.ok);
    } catch {
      emailDelivered = false;
    }
  }

  // 3. Optional generic webhook relay
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (whRes.ok && !storedInDatabase) storedInDatabase = true;
    } catch {
      // Do not fail inquiry acknowledgement if optional webhook fails
    }
  }

  // Never issue a receipt or cache an unsuccessful attempt.
  if (!storedInDatabase && !studioAccepted) {
    return Response.json(
      {
        ok: false,
        error:
          "We couldn’t confirm delivery. Your details are still here. You can review them in WhatsApp and send them there.",
      },
      { status: 503 },
    );
  }
  recentSubmissions.set(dedupKey, {
    referenceNumber,
    expiresAt: now + DEDUP_WINDOW_MS,
  });
  return Response.json({
    ok: true,
    id: referenceNumber,
    referenceNumber,
    receivedAt: nowIso,
    storedInDatabase,
    emailDelivered,
  });
}
