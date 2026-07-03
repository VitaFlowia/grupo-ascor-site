"use client";

import { useRef } from "react";
import { Search, BarChart3, Handshake, Settings, TrendingUp } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/section-header";
import { VideoShowcase } from "@/components/ui/video-showcase";

const steps = [
  { icon: Search, label: "Diagnóstico", desc: "Avaliamos sua necessidade real" },
  { icon: BarChart3, label: "Análise", desc: "Mapeamos fornecedores e soluções" },
  { icon: Handshake, label: "Conexão", desc: "Conectamos ao fornecedor ideal" },
  { icon: Settings, label: "Acompanhamento", desc: "Suporte técnico contínuo" },
  { icon: TrendingUp, label: "Evolução", desc: "Crescimento sustentável" },
];

/** Jornada do cliente — a linha azul percorre os 5 pontos conforme o scroll. */
export function ClientJourney() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".journey-line-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 65%",
            end: "bottom 45%",
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        ".journey-step",
        { opacity: 0, y: 32, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="border-y border-silver-subtle bg-surface-dim py-section-sm">
      <div className="mx-auto max-w-container px-6">
        <SectionHeader
          tag="JORNADA DO CLIENTE"
          title="Do diagnóstico ao crescimento, em cinco movimentos"
          align="center"
        />

        <div className="relative">
          {/* Linha de conexão azul */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-surface-highest md:block" aria-hidden>
            <div className="journey-line-fill h-full w-full bg-gradient-to-r from-tech-blue via-tech-blue to-tech-blue-soft shadow-glow-blue-sm" />
          </div>

          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
            {steps.map(({ icon: Icon, label, desc }, i) => (
              <li key={label} className="journey-step relative text-center opacity-0">
                <div className="glass-ios-blue relative z-10 mx-auto flex size-14 items-center justify-center !rounded-full">
                  <Icon className="size-6 text-tech-blue-soft" aria-hidden />
                </div>
                <p className="mt-4 font-mono text-technical-label uppercase text-tech-blue-soft">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-headline-sm text-on-surface">{label}</h3>
                <p className="mx-auto mt-2 max-w-[220px] text-body-md text-on-surface-variant">
                  {desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <VideoShowcase
            src="/assets/videos/jornada_cliente.mp4"
            poster="/assets/home/manifesto_bg.jpg"
            alt="A jornada do cliente Grupo ASCOR em movimento"
            className="aspect-video md:aspect-[21/9]"
          />
        </div>
      </div>
    </section>
  );
}
