import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp, Workflow, Landmark, Gauge } from "lucide-react";
import { consultingAreas } from "@/lib/consulting";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";
import { ProductHero } from "@/components/products/product-hero";

export const metadata: Metadata = {
  title: "Consultoria Industrial para MPMEs do Nordeste",
  description:
    "Gestão de produção, gestão operacional, análise de processos e captação de recursos. A experiência de grandes indústrias a serviço do crescimento da sua empresa.",
  alternates: { canonical: "/consultoria" },
  openGraph: {
    images: [{ url: "/assets/og-social/og_consultoria.jpg", width: 1200, height: 630 }],
  },
};

const icons = [Gauge, Workflow, TrendingUp, Landmark];

export default function ConsultoriaPage() {
  return (
    <>
      <ProductHero
        badge="// CONSULTORIA EMPRESARIAL"
        title="A experiência de grandes indústrias, aplicada ao seu crescimento"
        subtitle="Método de gestão testado em operações de grande porte, dimensionado para a realidade das micro, pequenas e médias empresas do Nordeste."
        image="/assets/consultoria/hero_consultoria.jpg"
      />

      {/* Problema → Solução → Resultado */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="COMO FUNCIONA"
            title="Problema, método e resultado — sem promessa vazia"
            align="center"
          />
          <Reveal stagger={0.15} className="grid gap-bento-gap md:grid-cols-3">
            {[
              {
                label: "01 · PROBLEMA",
                title: "Diagnóstico honesto",
                desc: "Antes de propor qualquer coisa, medimos a realidade: eficiência, processos, gestão e finanças. Números, não impressões.",
              },
              {
                label: "02 · MÉTODO",
                title: "Plano executável",
                desc: "Método de grande indústria dimensionado para MPME: ações de ganho rápido primeiro, estruturação em ciclos mensais.",
              },
              {
                label: "03 · RESULTADO",
                title: "Ganho mensurável",
                desc: "Cada ciclo entrega indicador melhorado — OEE, lead time, margem ou capital acessado. Sem métrica, não é resultado.",
              },
            ].map((item) => (
              <SpotlightCard key={item.label} className="p-8">
                <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
                  {item.label}
                </p>
                <h3 className="mt-3 text-headline-sm text-on-surface">{item.title}</h3>
                <p className="mt-3 text-body-md text-on-surface-variant">{item.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Áreas de consultoria */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="ÁREAS DE ATUAÇÃO"
            title="Quatro frentes para destravar sua empresa"
          />
          <Reveal stagger={0.1} className="grid gap-bento-gap md:grid-cols-2">
            {consultingAreas.map((area, i) => {
              const Icon = icons[i % icons.length];
              return (
                <SpotlightCard key={area.slug} tilt className="group">
                  <Link href={`/consultoria/${area.slug}`} className="block">
                    <div className="relative aspect-[2/1] overflow-hidden">
                      <Image
                        src={area.image}
                        alt={area.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="img-zoom object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-carbon-steel/30 to-transparent" />
                      <div className="glass-ios-blue absolute left-5 top-5 flex size-11 items-center justify-center !rounded-xl">
                        <Icon className="size-5 text-tech-blue-soft" aria-hidden />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-headline-sm text-on-surface">{area.name}</h3>
                      <p className="mt-2 text-body-md text-on-surface-variant">
                        {area.heroSubtitle}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tech-blue-soft">
                        Conhecer metodologia
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Digitalização */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto grid max-w-container items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <div className="product-card-glass relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/assets/consultoria/tablet_indicadores.jpg"
                alt="Dashboard de indicadores industriais em tablet"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeader
              tag="GESTÃO POR DADOS"
              title="Indicadores no lugar de achismo"
              subtitle="Implantamos painéis simples e visíveis — OEE, lead time, margem por produto — para as decisões saírem da sensação e entrarem no dado."
              className="mb-0"
            />
          </div>
        </div>
      </section>

      <CtaFinal
        title="Quer saber onde sua empresa está perdendo dinheiro?"
        subtitle="Agende um diagnóstico com quem já geriu produção de grande indústria — e fala a língua da MPME."
      />
    </>
  );
}
