import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  DiagnosticFormPayload,
  LeadClass,
  classifyLead,
} from "@/app/lib/leadClassifier";
import { CONTACT_EMAIL, SITE_URL } from "@/app/constants/constants";

const DEFAULT_NOTION_ENDPOINT =
  "https://back-webs-2-0-production.up.railway.app/dnm/submit-form";

function sha256(input: string): string {
  return createHash("sha256")
    .update(input.trim().toLowerCase())
    .digest("hex");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 16;
}

async function sendMetaConversionsApiLead(
  req: NextRequest,
  form: DiagnosticFormPayload,
  leadClass: LeadClass,
) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const accessToken = process.env.META_CONVERSIONS_API_TOKEN?.trim();
  if (!pixelId || !accessToken) return;

  const phoneDigits = form.whatsapp.replace(/\D/g, "");
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
  const userAgent = req.headers.get("user-agent") || undefined;

  const eventPayload = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_source_url: `${SITE_URL}/${form.locale || "es"}`,
        user_data: {
          em: [sha256(form.correo)],
          ph: [sha256(phoneDigits)],
          client_ip_address: clientIp,
          client_user_agent: userAgent,
        },
        custom_data: {
          lead_class: leadClass,
          company: form.empresa,
          country: form.pais,
        },
      },
    ],
    ...(process.env.META_TEST_EVENT_CODE?.trim()
      ? { test_event_code: process.env.META_TEST_EVENT_CODE.trim() }
      : {}),
  };

  try {
    await fetch(
      `https://graph.facebook.com/v20.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventPayload),
      },
    );
  } catch (err) {
    console.error("Meta CAPI error:", err);
  }
}

async function sendEmailNotification(
  form: DiagnosticFormPayload,
  leadClass: LeadClass,
) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return;

  const toEmail = process.env.CONTACT_NOTIFY_EMAIL?.trim() || CONTACT_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "DNM Web <notificaciones@agenciadnm.com>";

  const subject = `[Lead ${leadClass}] ${form.nombre} – ${form.empresa}`;
  const textBody = [
    `Clasificación: Lead ${leadClass}`,
    `Nombre: ${form.nombre}`,
    `Empresa: ${form.empresa}`,
    `Correo: ${form.correo}`,
    `WhatsApp: ${form.whatsapp}`,
    `País: ${form.pais}`,
    `Posición actual: ${form.posicion}`,
    `Evento próximos 12 meses: ${form.evento}`,
    `Marca empresarial: ${form.liderazgo}`,
    `Quién decide la inversión: ${form.decisor}`,
    `Rango de inversión: ${form.inversion || "No especificado"}`,
    `Contexto / Motivo: ${form.motivo || "No especificado"}`,
  ].join("\n");

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: form.correo,
        subject,
        text: textBody,
      }),
    });
  } catch (err) {
    console.error("Email notification error:", err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<DiagnosticFormPayload>;

    const form: DiagnosticFormPayload = {
      nombre: (body.nombre || "").trim(),
      empresa: (body.empresa || "").trim(),
      correo: (body.correo || "").trim(),
      whatsapp: (body.whatsapp || "").trim(),
      pais: (body.pais || "").trim(),
      posicion: (body.posicion || "").trim(),
      evento: (body.evento || "").trim(),
      liderazgo: (body.liderazgo || "").trim(),
      decisor: (body.decisor || "").trim(),
      inversion: (body.inversion || "").trim(),
      motivo: (body.motivo || "").trim(),
      locale: (body.locale || "es").trim(),
    };

    if (
      !form.nombre ||
      !form.empresa ||
      !form.correo ||
      !form.whatsapp ||
      !form.pais ||
      !form.posicion ||
      !form.evento ||
      !form.liderazgo ||
      !form.decisor
    ) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    if (!isValidEmail(form.correo)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 },
      );
    }

    if (!isValidPhone(form.whatsapp)) {
      return NextResponse.json(
        { error: "Invalid WhatsApp number." },
        { status: 400 },
      );
    }

    const leadClass = classifyLead(form);

    // Format summary in `motivo` so existing Notion integration captures all 11 fields + Lead Class cleanly
    const enrichedMotive = [
      `[Lead ${leadClass}]`,
      `WhatsApp: ${form.whatsapp}`,
      `País: ${form.pais}`,
      `Evento 12m: ${form.evento}`,
      `Decisor: ${form.decisor}`,
      form.inversion ? `Inversión: ${form.inversion}` : null,
      form.motivo ? `Contexto: ${form.motivo}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const notionUrl =
      process.env.NOTION_API_URL?.trim() || DEFAULT_NOTION_ENDPOINT;

    const notionResponse = await fetch(notionUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: form.nombre,
        correo: form.correo,
        empresa: form.empresa,
        posicion: form.posicion,
        liderazgo: form.liderazgo,
        motivo: enrichedMotive,
      }),
    });

    if (!notionResponse.ok) {
      const errData = (await notionResponse.json().catch(() => ({}))) as {
        error?: string;
      };
      return NextResponse.json(
        { error: errData.error || "Failed to save submission." },
        { status: 502 },
      );
    }

    // Optional Google Sheets / CRM Webhook
    const crmWebhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
    const sideEffects: Promise<unknown>[] = [
      sendEmailNotification(form, leadClass),
      sendMetaConversionsApiLead(req, form, leadClass),
    ];

    if (crmWebhookUrl) {
      sideEffects.push(
        fetch(crmWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            leadClass,
            submittedAt: new Date().toISOString(),
          }),
        }).catch((err) => console.error("CRM webhook error:", err)),
      );
    }

    await Promise.allSettled(sideEffects);

    return NextResponse.json({ ok: true, leadClass });
  } catch (err) {
    console.error("Contact API Error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}

