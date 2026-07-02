"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/section-header";
import { nordesteStatesPaths } from "@/lib/nordeste-map-data";

// Rota narrativa que conecta as capitais, de MA a BA (coordenadas do viewBox do mapa real)
const routeD =
  "M1450 2100 C 1900 2450, 2050 2500, 2400 2500 S 3600 2100, 4150 1800 S 5100 1900, 5300 2100 S 5400 2600, 5300 2800 S 5000 3150, 4800 3250 S 5300 3700, 5350 3950 S 5100 4250, 4950 4350 S 3700 5100, 3000 5500";

/**
 * Mapa real do Nordeste (SVG vetorial fornecido pelo cliente).
 * — Estados sempre visíveis (fill #1E2020 / stroke #434545, cores do asset)
 * — Hover: o estado acende em azul tech
 * — Rota azul "viva": desenha com o scroll e depois pulsa continuamente
 * — Pontos das capitais acendem em sequência
 */
export function NordesteMap() {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".ne-dot",
        { opacity: 0, scale: 0, transformOrigin: "center" },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.12,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ref.current, start: "top 60%", once: true },
        }
      );

      // A rota base se desenha com o scroll…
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
              start: "top 60%",
              end: "center 40%",
              scrub: 1,
            },
          }
        );
      }

      // …e a camada superior fica "viva": tracinhos de luz percorrendo o caminho
      const flow = ref.current?.querySelector<SVGPathElement>(".ne-route-flow");
      if (flow) {
        gsap.to(flow, {
          strokeDashoffset: -1400,
          duration: 3.2,
          repeat: -1,
          ease: "none",
        });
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
            {nordesteStatesPaths.map((s) => (
              <li
                key={s.uf}
                onMouseEnter={() => setHovered(s.uf)}
                onMouseLeave={() => setHovered(null)}
                title={s.name}
                className={`glass-ios-dark cursor-default !rounded-lg px-3 py-2 text-center font-mono text-sm transition-colors duration-300 ${
                  hovered === s.uf ? "text-tech-blue-soft" : "text-on-surface-variant"
                }`}
              >
                {s.uf}
              </li>
            ))}
          </ul>
          <p className="mt-6 min-h-6 font-mono text-technical-label uppercase text-tech-blue-soft">
            {hovered
              ? `// ${nordesteStatesPaths.find((s) => s.uf === hovered)?.name}`
              : "// Passe o mouse sobre um estado"}
          </p>
        </div>

        <figure aria-label="Mapa do Nordeste com os estados de atuação do Grupo ASCOR">
          <svg viewBox="0 0 6147.63 7828.54" className="mx-auto w-full max-w-xl" role="img">
            <title>Mapa da presença do Grupo ASCOR no Nordeste</title>
            <defs>
              <filter id="ne-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="30" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {nordesteStatesPaths.map((s) => (
              <path
                key={s.uf}
                className="ne-state"
                d={s.d}
                fill={hovered === s.uf ? "rgba(3, 86, 255, 0.45)" : "#1E2020"}
                stroke={hovered === s.uf ? "#0356FF" : "#434545"}
                strokeWidth={hovered === s.uf ? 26 : 14}
                strokeLinejoin="round"
                onMouseEnter={() => setHovered(s.uf)}
                onMouseLeave={() => setHovered(null)}
                style={{ transition: "fill 0.3s ease, stroke 0.3s ease", cursor: "pointer" }}
              >
                <title>{s.name}</title>
              </path>
            ))}

            {/* Rota base (desenhada pelo scroll) */}
            <path
              className="ne-route"
              d={routeD}
              fill="none"
              stroke="#0356FF"
              strokeWidth="20"
              strokeLinecap="round"
              opacity="0.5"
              style={{ pointerEvents: "none" }}
            />
            {/* Camada viva: pulsos de luz percorrendo a rota continuamente */}
            <path
              className="ne-route-flow"
              d={routeD}
              fill="none"
              stroke="#B6C4FF"
              strokeWidth="24"
              strokeLinecap="round"
              strokeDasharray="120 580"
              opacity="0.9"
              filter="url(#ne-glow)"
              style={{ pointerEvents: "none" }}
            />

            <g filter="url(#ne-glow)" style={{ pointerEvents: "none" }}>
              {nordesteStatesPaths.map((s) => (
                <circle
                  key={s.uf}
                  className="ne-dot opacity-0"
                  cx={s.dot[0]}
                  cy={s.dot[1]}
                  r="48"
                  fill={hovered === s.uf ? "#B6C4FF" : "#0356FF"}
                  style={{ transition: "fill 0.3s ease" }}
                />
              ))}
            </g>

            <g style={{ pointerEvents: "none" }}>
              {nordesteStatesPaths.map((s) => (
                <text
                  key={s.uf}
                  x={s.dot[0]}
                  y={s.dot[1] - 90}
                  textAnchor="middle"
                  fill={hovered === s.uf ? "#B6C4FF" : "#8E9192"}
                  fontSize="170"
                  fontWeight="600"
                  style={{
                    fontFamily: "var(--font-jetbrains), monospace",
                    transition: "fill 0.3s ease",
                  }}
                >
                  {s.uf}
                </text>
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
