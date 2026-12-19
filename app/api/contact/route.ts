import { NextResponse } from "next/server";

const reply = (status: number, error?: string) =>
  NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return reply(400, "invalid_json");
  }

  const text = (key: string, max: number) => String(body?.[key] ?? "").trim().slice(0, max);
  const name = text("name", 100).replace(/[\r\n]+/g, " ");
  const email = text("email", 200);
  const company = text("company", 150);
  const message = text("message", 4000);

  if (text("website", 200)) return reply(200); // honeypot: pretend success to bots
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, "missing_fields");

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, "not_configured");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "asadmujeeb559@gmail.com"],
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${message}\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || "not given"}`,
    }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("Resend rejected the message:", res?.status, await res?.text().catch(() => ""));
    return reply(502, "delivery_failed");
  }
  return reply(200);
}
