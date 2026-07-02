"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const solutions = [
  "Rótulos e Etiquetas",
  "Rótulos Sleeve",
  "Embalagens Rígidas",
  "Embalagens Flexíveis",
  "Filmes Técnicos",
  "Sacos e Sacolas",
  "Acabamentos Especiais",
  "Consultoria de Gestão",
  "Representação no Nordeste",
  "Outro assunto",
];

const segmentOptions = [
  "Alimentos",
  "Bebidas",
  "Laticínios",
  "Cosméticos",
  "Limpeza",
  "Suplementos",
  "Pet Food",
  "Agroindústria",
  "Frigorífico",
  "Vestuário",
  "Padaria",
  "Outro",
];

type FormData = {
  solution: string;
  segment: string;
  description: string;
  name: string;
  company: string;
  whatsapp: string;
  city: string;
};

const initialData: FormData = {
  solution: "",
  segment: "",
  description: "",
  name: "",
  company: "",
  whatsapp: "",
  city: "",
};

/** Formulário inteligente em 4 steps com glass effect e envio para WhatsApp + e-mail. */
export function ContactForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [waLink, setWaLink] = useState<string>("");

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  const canAdvance =
    (step === 0 && data.solution) ||
    (step === 1 && data.segment) ||
    (step === 2 && data.description.trim().length >= 10) ||
    (step === 3 && data.name.trim() && data.whatsapp.trim());

  const set = (patch: Partial<FormData>) => setData((d) => ({ ...d, ...patch }));

  async function submit() {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erro ao enviar");
      setWaLink(json.whatsappURL);
      setStatus("done");
      window.open(json.whatsappURL, "_blank", "noopener,noreferrer");
    } catch {
      // Fallback: abre WhatsApp direto mesmo se a API falhar
      const msg =
        `Olá, sou ${data.name}${data.company ? ` da empresa ${data.company}` : ""}.\n` +
        `Preciso de: ${data.solution}\nSegmento: ${data.segment}\n` +
        `Sobre meu produto: ${data.description}\nCidade: ${data.city}`;
      const url = whatsappUrl(msg);
      setWaLink(url);
      setStatus("done");
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  if (status === "done") {
    return (
      <div className="form-glass p-10 text-center md:p-14">
        <CheckCircle2 className="mx-auto size-14 text-whatsapp" aria-hidden />
        <h2 className="mt-6 text-headline-md text-on-surface">Recebemos seu contato!</h2>
        <p className="mx-auto mt-3 max-w-md text-body-lg text-on-surface-variant">
          Abrimos o WhatsApp com sua mensagem pronta. Se a janela não abriu,{" "}
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-tech-blue-soft underline">
            clique aqui para falar com o especialista
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="form-glass p-6 md:p-10">
      {/* Barra de progresso */}
      <div className="mb-8">
        <div className="flex justify-between font-mono text-technical-label uppercase text-on-surface-variant">
          <span>
            Etapa {step + 1} de {totalSteps}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-highest">
          <div
            className="h-full rounded-full bg-tech-blue shadow-glow-blue-sm transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -32 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          {step === 0 && (
            <fieldset>
              <legend className="text-headline-sm text-on-surface">
                Qual solução você busca?
              </legend>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                {solutions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => set({ solution: s })}
                    aria-pressed={data.solution === s}
                    className={cn(
                      "min-h-11 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-300",
                      data.solution === s
                        ? "glass-ios-blue text-tech-blue-soft shadow-glow-blue-sm"
                        : "glass-ios-dark text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="text-headline-sm text-on-surface">Qual o seu segmento?</legend>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {segmentOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => set({ segment: s })}
                    aria-pressed={data.segment === s}
                    className={cn(
                      "min-h-11 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
                      data.segment === s
                        ? "glass-ios-blue text-tech-blue-soft shadow-glow-blue-sm"
                        : "glass-ios-dark text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="text-headline-sm text-on-surface">
                Conte sobre o seu produto
              </legend>
              <p className="mt-2 text-body-md text-on-surface-variant">
                O que você produz, volumes aproximados e o desafio atual.
              </p>
              <textarea
                value={data.description}
                onChange={(e) => set({ description: e.target.value })}
                rows={5}
                placeholder="Ex: Produzimos polpa de fruta congelada, 50 mil unidades/mês, e precisamos de uma embalagem que aguente o freezer..."
                className="form-input-glass mt-6 w-full rounded-xl p-4 text-body-md"
                aria-label="Descrição do produto e necessidade"
              />
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="text-headline-sm text-on-surface">Seus dados de contato</legend>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <input
                  value={data.name}
                  onChange={(e) => set({ name: e.target.value })}
                  placeholder="Seu nome *"
                  aria-label="Nome"
                  className="form-input-glass min-h-11 rounded-xl px-4 py-3 text-body-md"
                />
                <input
                  value={data.company}
                  onChange={(e) => set({ company: e.target.value })}
                  placeholder="Empresa"
                  aria-label="Empresa"
                  className="form-input-glass min-h-11 rounded-xl px-4 py-3 text-body-md"
                />
                <input
                  value={data.whatsapp}
                  onChange={(e) => set({ whatsapp: e.target.value })}
                  placeholder="WhatsApp com DDD *"
                  aria-label="WhatsApp"
                  inputMode="tel"
                  className="form-input-glass min-h-11 rounded-xl px-4 py-3 text-body-md"
                />
                <input
                  value={data.city}
                  onChange={(e) => set({ city: e.target.value })}
                  placeholder="Cidade/UF"
                  aria-label="Cidade e estado"
                  className="form-input-glass min-h-11 rounded-xl px-4 py-3 text-body-md"
                />
              </div>
            </fieldset>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navegação */}
      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className={cn(
            "btn-glass-ghost inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold",
            step === 0 && "pointer-events-none opacity-30"
          )}
        >
          <ArrowLeft className="size-4" aria-hidden />
          Voltar
        </button>

        {step < totalSteps - 1 ? (
          <button
            type="button"
            onClick={() => canAdvance && setStep((s) => s + 1)}
            disabled={!canAdvance}
            className={cn(
              "btn-glass-primary inline-flex min-h-11 items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold",
              !canAdvance && "pointer-events-none opacity-40"
            )}
          >
            Avançar
            <ArrowRight className="size-4" aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!canAdvance || status === "sending"}
            className={cn(
              "btn-glass-primary inline-flex min-h-11 items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold",
              (!canAdvance || status === "sending") && "pointer-events-none opacity-40"
            )}
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Enviando...
              </>
            ) : (
              <>
                Enviar e abrir WhatsApp
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
