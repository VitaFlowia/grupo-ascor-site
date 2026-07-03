import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  solution: z.string().min(1, "Informe a solução desejada"),
  segment: z.string().min(1, "Informe o segmento"),
  description: z.string().min(10, "Descreva sua necessidade"),
  name: z.string().min(2, "Informe seu nome"),
  company: z.string().optional().default(""),
  whatsapp: z.string().min(8, "Informe um WhatsApp válido"),
  city: z.string().optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Mensagem pré-formatada para o WhatsApp comercial
  const message =
    `Olá, sou ${data.name}${data.company ? ` da empresa ${data.company}` : ""}.\n` +
    `Preciso de: ${data.solution}\n` +
    `Segmento: ${data.segment}\n` +
    `Sobre meu produto: ${data.description}` +
    (data.city ? `\nCidade: ${data.city}` : "") +
    (data.whatsapp ? `\nMeu WhatsApp: ${data.whatsapp}` : "");

  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5500000000000";
  const whatsappURL = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  // Persistência do lead no Supabase (ativa quando SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY existirem)
  // Tabela esperada: ver supabase/leads.sql na raiz do projeto
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          whatsapp: data.whatsapp,
          city: data.city,
          solution: data.solution,
          segment: data.segment,
          description: data.description,
        }),
      });
    } catch {
      // Persistência é secundária: o lead segue para o WhatsApp mesmo se falhar.
    }
  }

  // Envio de e-mail via Resend (opcional — ativa quando RESEND_API_KEY existir)
  const resendKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;
  if (resendKey && contactEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Site Grupo ASCOR <leads@grupoascor.com.br>",
          to: [contactEmail],
          subject: `[LEAD] ${data.solution} — ${data.name}${data.company ? ` (${data.company})` : ""}`,
          text: message,
        }),
      });
    } catch {
      // E-mail é secundário: o lead segue para o WhatsApp mesmo se falhar.
    }
  }

  // Notificação instantânea no WhatsApp da equipe via UAZAPI (https://docs.uazapi.com)
  // Ativa quando UAZAPI_URL + UAZAPI_TOKEN + UAZAPI_NOTIFY_NUMBER existirem no .env.local
  const uazapiUrl = process.env.UAZAPI_URL;
  const uazapiToken = process.env.UAZAPI_TOKEN;
  const uazapiNumber = process.env.UAZAPI_NOTIFY_NUMBER;
  if (uazapiUrl && uazapiToken && uazapiNumber) {
    try {
      await fetch(`${uazapiUrl.replace(/\/$/, "")}/send/text`, {
        method: "POST",
        headers: { token: uazapiToken, "Content-Type": "application/json" },
        body: JSON.stringify({
          number: uazapiNumber,
          text: `🔔 NOVO LEAD DO SITE\n\n${message}`,
        }),
      });
    } catch {
      // Notificação é secundária: o lead já foi salvo/encaminhado.
    }
  }

  return NextResponse.json({ success: true, whatsappURL });
}
