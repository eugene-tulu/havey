import { NextResponse } from "next/server";

type LeadPayload = {
  type?: "consultation" | "checklist";
  email?: string;
  fullName?: string;
  company?: string;
  role?: string;
  phone?: string;
  employees?: string;
  topic?: string;
  plan?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValid(payload: LeadPayload) {
  if (!payload.type) return false;
  if (!payload.email || !EMAIL_PATTERN.test(payload.email)) return false;

  if (payload.type === "consultation") {
    return Boolean(
      payload.fullName && payload.company && payload.role && payload.employees && payload.topic,
    );
  }

  return payload.type === "checklist";
}

export async function POST(request: Request) {
  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!isValid(payload)) {
    return NextResponse.json(
      { ok: false, error: "Please check the required fields." },
      { status: 422 },
    );
  }

  const record = {
    type: payload.type,
    email: payload.email,
    fullName: payload.fullName,
    company: payload.company,
    role: payload.role,
    phone: payload.phone,
    employees: payload.employees,
    topic: payload.topic,
    plan: payload.plan,
    message: payload.message,
    receivedAt: new Date().toISOString(),
  };

  try {
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });

      if (!response.ok) {
        return NextResponse.json(
          { ok: false, error: "Lead delivery failed." },
          { status: 502 },
        );
      }
    } else {
      // No email provider or webhook configured yet — keep the lead in the server log.
      // Replace by setting LEAD_WEBHOOK_URL (Formspree, Zapier, Resend bridge, etc.).
      console.info("[havey:lead]", JSON.stringify(record));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Lead delivery failed." },
      { status: 502 },
    );
  }
}
