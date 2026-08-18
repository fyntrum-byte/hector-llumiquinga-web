import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { consultationSchema } from "@/lib/validation";
import { siteConfig } from "@/lib/site-config";

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Cuerpo de la solicitud inválido." }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Datos inválidos.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, city, phone, email, area, detail, source } = parsed.data;
  const sourceLabel =
    source === "whatsapp-banner" ? "Banner WhatsApp (Consulta Gratuita)" : "Formulario de Contacto";

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL || siteConfig.email;

  if (!apiKey) {
    // TODO: configurar RESEND_API_KEY en .env.local para enviar correos reales.
    // La consulta se valida y se registra en el log del servidor, pero no se envía por email
    // hasta que se configure una API key de Resend. Esto permite probar el flujo del
    // formulario (loading/success) en desarrollo sin credenciales reales.
    console.warn("[consultation] RESEND_API_KEY no configurada — consulta recibida pero NO enviada por email:", {
      name,
      city,
      phone,
      email,
      area,
      detail,
      source: sourceLabel,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Sitio Web <onboarding@resend.dev>",
      to: toEmail,
      replyTo: email,
      subject: `Nueva consulta — ${area} (${sourceLabel})`,
      html: `
        <h2>Nueva consulta desde el sitio web</h2>
        <p><strong>Origen:</strong> ${sourceLabel}</p>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Ciudad:</strong> ${escapeHtml(city)}</p>
        <p><strong>WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Área de consulta:</strong> ${escapeHtml(area)}</p>
        <p><strong>Detalle:</strong></p>
        <p>${escapeHtml(detail).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("[consultation] Resend error:", error);
      return NextResponse.json(
        { message: "No se pudo enviar el correo. Inténtalo de nuevo más tarde." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[consultation] Unexpected error sending email:", err);
    return NextResponse.json(
      { message: "No se pudo enviar tu consulta. Inténtalo de nuevo más tarde." },
      { status: 500 }
    );
  }

  // TODO (opcional): guardar también la consulta en una base de datos o Google Sheet.
  // TODO (opcional): disparar notificación automática por WhatsApp vía Make/Zapier/n8n.

  return NextResponse.json({ ok: true, delivered: true });
}
