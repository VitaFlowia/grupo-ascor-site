"use client";

import { useCallback, useEffect, useState } from "react";
import { KeyRound, Loader2, LogOut, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  company: string | null;
  whatsapp: string;
  city: string | null;
  solution: string;
  segment: string;
  description: string;
  status: string;
};

const STATUSES = [
  { value: "novo", label: "Novo", color: "text-tech-blue-soft" },
  { value: "em_contato", label: "Em contato", color: "text-vivid-gold" },
  { value: "proposta", label: "Proposta", color: "text-vivid-cyan" },
  { value: "ganho", label: "Ganho", color: "text-vivid-lime" },
  { value: "perdido", label: "Perdido", color: "text-vivid-orange" },
];

/** Painel de gestão de leads — protegido por senha (ADMIN_PASSWORD no .env). */
export function LeadsPanel() {
  const [key, setKey] = useState("");
  const [input, setInput] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (adminKey: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/leads", { headers: { "x-admin-key": adminKey } });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erro ao carregar");
      setLeads(json.leads);
      setKey(adminKey);
      sessionStorage.setItem("ascor-admin-key", adminKey);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado");
      setKey("");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("ascor-admin-key");
    if (saved) load(saved);
  }, [load]);

  async function updateStatus(id: string, status: string) {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status } : l)));
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ id, status }),
    });
  }

  if (!key) {
    return (
      <div className="form-glass mx-auto max-w-md p-8">
        <div className="glass-ios-blue mx-auto flex size-12 items-center justify-center !rounded-xl">
          <KeyRound className="size-5 text-tech-blue-soft" aria-hidden />
        </div>
        <h1 className="mt-4 text-center text-headline-sm text-on-surface">Painel de Leads</h1>
        <p className="mt-2 text-center text-body-md text-on-surface-variant">
          Acesso restrito à equipe Grupo ASCOR.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) load(input.trim());
          }}
          className="mt-6 space-y-4"
        >
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Senha de acesso"
            aria-label="Senha de acesso"
            className="form-input-glass min-h-11 w-full rounded-xl px-4 py-3 text-body-md"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn-glass-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
          >
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : "Entrar"}
          </button>
          {error && <p className="text-center text-sm text-vivid-orange">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-container">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">Painel de Leads</h1>
          <p className="mt-1 font-mono text-technical-label uppercase text-on-surface-variant">
            {leads.length} leads · novo → em contato → proposta → ganho
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => load(key)}
            className="btn-glass-ghost inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <RefreshCw className={cn("size-4", loading && "animate-spin")} aria-hidden />
            Atualizar
          </button>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("ascor-admin-key");
              setKey("");
              setLeads([]);
            }}
            className="btn-glass-ghost inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <LogOut className="size-4" aria-hidden />
            Sair
          </button>
        </div>
      </div>

      {leads.length === 0 ? (
        <div className="glass-ios-dark !rounded-xl p-10 text-center text-body-lg text-on-surface-variant">
          Nenhum lead ainda. Assim que alguém enviar o formulário de contato, ele aparece aqui.
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => {
            const status = STATUSES.find((s) => s.value === lead.status) ?? STATUSES[0];
            return (
              <div key={lead.id} className="glass-ios-dark !rounded-xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-body-lg font-semibold text-on-surface">
                      {lead.name}
                      {lead.company && (
                        <span className="text-on-surface-variant"> · {lead.company}</span>
                      )}
                    </p>
                    <p className="mt-1 font-mono text-sm text-on-surface-variant">
                      {new Date(lead.created_at).toLocaleString("pt-BR")} ·{" "}
                      {lead.city || "cidade não informada"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`https://wa.me/55${lead.whatsapp.replace(/\D/g, "").replace(/^55/, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-ghost inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold text-whatsapp"
                    >
                      WhatsApp: {lead.whatsapp}
                    </a>
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      aria-label={`Status do lead ${lead.name}`}
                      className={cn(
                        "form-input-glass min-h-11 rounded-xl px-3 py-2 font-mono text-sm",
                        status.color
                      )}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value} className="bg-surface-container">
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="badge-glass px-3 py-1 font-mono text-technical-label">
                    {lead.solution}
                  </span>
                  <span className="badge-glass px-3 py-1 font-mono text-technical-label">
                    {lead.segment}
                  </span>
                </div>
                <p className="mt-3 text-body-md text-on-surface-variant">{lead.description}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
