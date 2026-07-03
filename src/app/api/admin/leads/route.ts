import { NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const STATUSES = ["novo", "em_contato", "proposta", "ganho", "perdido"] as const;

function authorized(request: Request) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  return request.headers.get("x-admin-key") === password;
}

function supabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}

/** Lista os leads (mais recentes primeiro). */
export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }
  const supabase = supabaseConfig();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase não configurado. Preencha SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local e crie a tabela com supabase/leads.sql." },
      { status: 503 }
    );
  }

  const res = await fetch(
    `${supabase.url}/rest/v1/leads?select=*&order=created_at.desc&limit=200`,
    {
      headers: { apikey: supabase.key, Authorization: `Bearer ${supabase.key}` },
      cache: "no-store",
    }
  );
  if (!res.ok) {
    return NextResponse.json({ error: "Erro ao consultar o Supabase" }, { status: 502 });
  }
  return NextResponse.json({ leads: await res.json() });
}

/** Atualiza o status de um lead. */
export async function PATCH(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }
  const supabase = supabaseConfig();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase não configurado" }, { status: 503 });
  }

  const schema = z.object({ id: z.string().uuid(), status: z.enum(STATUSES) });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const res = await fetch(`${supabase.url}/rest/v1/leads?id=eq.${parsed.data.id}`, {
    method: "PATCH",
    headers: {
      apikey: supabase.key,
      Authorization: `Bearer ${supabase.key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ status: parsed.data.status }),
  });
  if (!res.ok) {
    return NextResponse.json({ error: "Erro ao atualizar o lead" }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
