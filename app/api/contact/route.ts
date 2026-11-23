import type { NextRequest } from "next/server";

type RateBucket = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const rateStore = new Map<string, RateBucket>();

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
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot field: silently discard automated submissions
  const honeypot =
    typeof payload.company_website === "string" ? payload.company_website.trim() : "";
  if (honeypot.length > 0) {
    return Response.json({
      ok: true,
      id: "accepted",
      receivedAt: new Date().toISOString(),
    });
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      { ok: false, error: "rate_limited" },
      { status: 429 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const timeline =
    typeof payload.timeline === "string" ? payload.timeline.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const services = Array.isArray(payload.services)
    ? payload.services.filter((s): s is string => typeof s === "string")
    : [];

  if (!name) {
    return Response.json(
      { ok: false, field: "name", error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { ok: false, field: "email", error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const submission = {
    id: `mgl_${Date.now().toString(36)}`,
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone,
    services,
    timeline,
    message,
  };

  // Optional webhook relay when deployed with CONTACT_WEBHOOK_URL configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
    } catch {
      // Do not block inquiry acknowledgement if external webhook is unreachable
    }
  }

  return Response.json({
    ok: true,
    id: submission.id,
    receivedAt: submission.receivedAt,
  });
}
