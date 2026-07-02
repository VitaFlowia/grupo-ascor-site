"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/section-header";

type StateInfo = {
  uf: string;
  name: string;
  path: string;
  label: [number, number];
};

const states: StateInfo[] = [
  { uf: "MA", name: "Maranhão", path: "M390 70 L510 95 L555 165 L520 235 L430 215 L365 150 Z", label: [455, 160] },
  { uf: "PI", name: "Piauí", path: "M555 150 L650 145 L700 215 L660 285 L535 250 Z", label: [620, 225] },
  { uf: "CE", name: "Ceará", path: "M680 160 L760 190 L790 255 L730 305 L660 280 L700 215 Z", label: [730, 248] },
  { uf: "RN", name: "Rio Grande do Norte", path: "M760 280 L835 300 L815 355 L735 340 Z", label: [785, 328] },
  { uf: "PB", name: "Paraíba", path: "M720 345 L815 365 L790 420 L710 395 Z", label: [760, 395] },
  { uf: "PE", name: "Pernambuco", path: "M690 398 L792 430 L755 492 L660 455 Z", label: [725, 455] },
  { uf: "AL", name: "Alagoas", path: "M650 462 L755 505 L715 560 L625 520 Z", label: [690, 525] },
  { uf: "SE", name: "Sergipe", path: "M608 522 L715 575 L680 635 L580 575 Z", label: [648, 585] },
  { uf: "BA", name: "Bahia", path: "M430 225 L540 255 L665 465 L585 610 L420 575 L338 410 Z", label: [500, 430] },
];

/** Mapa do Nordeste: estados revelam, pontos acendem em sequência e a rota azul se desenha com o scroll. */
export function NordesteMap() {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".ne-state",
        { opacity: 0, scale: 0.96, transformOrigin: "center" },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 65%", once: true },
        }
      );
      gsap.fromTo(
        ".ne-dot",
        { opacity: 0, scale: 0, transformOrigin: "center" },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.12,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ref.current, start: "top 55%", once: true },
        }
      );
      const route = ref.current?.querySelector<SVGPathElement>(".ne-route");
      if (route) {
        const len = route.getTotalLength();
        gsap.fromTo(
          route,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 55%",
              end: "center 40%",
              scrub: 1,
            },
          }
        );
      }
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="py-section-sm md:py-section-lg">
      <div className="mx-auto grid max-w-container items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <SectionHeader
            tag="PRESENÇA REGIONAL"
            title="O Nordeste inteiro, coberto com presença técnica"
            subtitle="Nove estados atendidos com visitas técnicas, acompanhamento de produção e suporte logístico junto às indústrias representadas."
            className="mb-8"
          />
          <ul className="grid grid-cols-3 gap-3" aria-label="Estados atendidos">
            {states.map((s) => (
              <li
                key={s.uf}
                onMouseEnter={() => setHovered(s.uf)}
                onMouseLeave={() => setHovered(null)}
                className={`glass-ios-dark cursor-default !rounded-lg px-3 py-2 text-center font-mono text-sm transition-colors duration-300 ${
                  hovered === s.uf ? "text-tech-blue-soft" : "text-on-surface-variant"
                }`}
              >
                {s.uf}
              </li>
            ))}
          </ul>
        </div>

        <figure aria-label="Mapa do Nordeste com os estados de atuação do Grupo ASCOR">
          <svg viewBox="330 50 520 600" className="w-full" role="img">
            <title>Mapa da presença do Grupo ASCOR no Nordeste</title>
            <defs>
              <filter id="ne-glow">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {states.map((s) => (
              <g
                key={s.uf}
                className="ne-state opacity-0"
                onMouseEnter={() => setHovered(s.uf)}
                onMouseLeave={() => setHovered(null)}
              >
                <path
                  d={s.path}
                  fill={hovered === s.uf ? "rgba(3, 86, 255, 0.25)" : "#1E2020"}
                  stroke={hovered === s.uf ? "#0356FF" : "rgba(192,192,192,0.25)"}
                  strokeWidth="1.5"
                  style={{ transition: "fill 0.3s ease, stroke 0.3s ease" }}
                />
                <text
                  x={s.label[0]}
                  y={s.label[1]}
                  textAnchor="middle"
                  fill={hovered === s.uf ? "#B6C4FF" : "#8E9192"}
                  fontSize="18"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-jetbrains), monospace", transition: "fill 0.3s ease" }}
                >
                  {s.uf}
                </text>
              </g>
            ))}
            <path
              className="ne-route"
              d="M455 160 C560 190 615 250 725 455 C690 525 670 555 648 585"
              fill="none"
              stroke="#0356FF"
              strokeWidth="2.5"
              opacity="0.8"
            />
            <g filter="url(#ne-glow)">
              {states.map((s) => (
                <circle
                  key={s.uf}
                  className="ne-dot opacity-0"
                  cx={s.label[0]}
                  cy={s.label[1] + 14}
                  r="5"
                  fill="#0356FF"
                />
              ))}
            </g>
          </svg>
          <figcaption className="mt-4 text-center font-mono text-technical-label uppercase text-on-surface-variant">
            {"// AL · BA · CE · MA · PB · PE · PI · RN · SE"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
