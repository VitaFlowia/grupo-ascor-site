import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import {
  Box,
  Droplets,
  Layers,
  PackageCheck,
  Settings2,
  Waves,
  Wrench,
} from "lucide-react";
import { ProductHero } from "@/components/products/product-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Accordion } from "@/components/ui/accordion";
import { VideoShowcase } from "@/components/ui/video-showcase";
import { GlassButton } from "@/components/ui/glass-button";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Máquinas e Equipamentos Industriais — Envase e Empacotamento",
  description:
    "Máquinas de envase, empacotamento vertical e horizontal, aplicadoras de lacre, despolpadeiras e automação industrial em aço inox 304. Grupo ASCOR em parceria com a Potymak.",
  alternates: { canonical: "/solucoes/maquinas-equipamentos" },
  openGraph: {
    title: "Máquinas e Equipamentos Industriais | Grupo ASCOR",
    description:
      "Envase, empacotamento e automação industrial sob medida — parceria Potymak.",
    images: [{ url: "/assets/og-social/og_produtos.jpg", width: 1200, height: 630 }],
  },
};

const linhaCompleta = [
  {
    title: "Despolpadeiras",
    icon: Droplets,
    spec: "Até 1.000 kg/h · aço inox 304 · 3 estágios (picagem, despolpe e refino)",
  },
  {
    title: "Cabeçotes Múltiplos (Multihead)",
    icon: Layers,
    spec: "Dosagem por peso para balas, biscoitos, congelados e grãos",
  },
  {
    title: "Esteiras Transportadoras",
    icon: Waves,
    spec: "Planas ou curvas, correntes em PVC, borracha, teflon, silicone ou PU",
  },
  {
    title: "Tanques e Bombas Positivas",
    icon: Box,
    spec: "200L a 1.000L · parede simples ou dupla · bomba de até 1.000 L/h",
  },
  {
    title: "Datadores Elétricos e Pneumáticos",
    icon: Settings2,
    spec: "Data de fabricação, validade e lote — até 3 linhas de impressão",
  },
  {
    title: "Insumos e Peças de Reposição",
    icon: Wrench,
    spec: "Clichês, fitas hot stamping, sensores, inversores, eletroválvulas e mais",
  },
];

const faq = [
  {
    question: "A Potymak é uma fabricante parceira do Grupo ASCOR?",
    answer:
      "Sim. A Potymak é parceira comercial do Grupo ASCOR, com um diferencial raro: não trabalha com linha fixa de produtos, e sim desenvolve qualquer tipo de projeto industrial sob medida, sem engessar tecnologia ou dimensão. Isso facilita a adaptação da sua produção e até o desenvolvimento de produtos novos.",
  },
  {
    question: "As máquinas são construídas em qual material?",
    answer:
      "Estrutura em aço inox 304 na maioria dos equipamentos — durabilidade, resistência à corrosão e padrão sanitário exigido pelas indústrias de alimentos, bebidas, farmacêutica e química.",
  },
  {
    question: "É possível desenvolver um equipamento sob medida para o meu produto?",
    answer:
      "Sim, esse é o principal diferencial da parceria: a Potymak projeta a máquina em torno do seu produto — formato, viscosidade, peso e velocidade de produção desejada — em vez de adaptar o produto a uma máquina de catálogo.",
  },
  {
    question: "Vocês oferecem assistência técnica e manutenção?",
    answer:
      "Sim. Além da fabricação, a parceria cobre automação industrial, consultoria produtiva (identificação de gargalos) e manutenção industrial com técnicos e engenheiros qualificados.",
  },
];

export default function MaquinasEquipamentosPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ProductHero
        badge="PARCERIA POTYMAK · MÁQUINAS E EQUIPAMENTOS"
        title="Máquinas que fabricam o seu produto do jeito certo"
        subtitle="Envase, empacotamento e automação industrial sob medida — em aço inox 304, projetados em torno do seu produto, não o contrário."
        image="/assets/maquinas-equipamentos/hero_maquinas_equipamentos.jpg"
      />

      {/* Intro */}
      <section className="py-section-sm">
        <Reveal className="mx-auto max-w-4xl px-6">
          <p className="text-body-lg leading-relaxed text-on-surface-variant md:text-[22px] md:leading-relaxed">
            A Potymak é parceira comercial do Grupo ASCOR e tem um modelo de negócio raro no
            setor: em vez de vender máquinas de catálogo fechado, desenvolve qualquer tipo de
            projeto industrial sem engessar tecnologia ou dimensão. Isso facilita enormemente a
            adaptação da sua produção — e até o desenvolvimento de produtos novos que hoje não
            existem na sua linha.
          </p>
          <div className="mt-8">
            <GlassButton
              variant="ghost"
              href="/docs/catalogo-maquinas-potymak.pdf"
              external
            >
              <Download className="size-4" aria-hidden />
              Baixar catálogo completo (PDF)
            </GlassButton>
          </div>
        </Reveal>
      </section>

      {/* Vitrine principal — fotos e vídeos reais de fábrica */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="LINHA EM DESTAQUE"
            title="Direto do chão de fábrica"
            subtitle="Equipamentos reais em operação — não são renders."
          />

          <Reveal stagger={0.1} className="grid gap-bento-gap md:grid-cols-2">
            <SpotlightCard className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/assets/maquinas-equipamentos/empacotadora_vertical_frontal.jpg"
                  alt="Empacotadora vertical Potymak em aço inox, painel touchscreen IHM"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/85 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-headline-sm text-on-surface">
                  Empacotadora Vertical (EP-1500)
                </h3>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  Para produtos sólidos — farinhas, grãos, bolachas. Até 2.500 embalagens/hora,
                  CLP + IHM touchscreen, 6 receitas de dosagem, aço inox 304.
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/assets/maquinas-equipamentos/envasadora_garrafas_linha.jpg"
                  alt="Linha de envasadora de garrafas em operação, estrutura em aço inox"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/85 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-headline-sm text-on-surface">Linha de Envase de Garrafas</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  Enchimento, rotulagem e datação integrados numa linha só — para água, sucos,
                  bebidas e líquidos em geral.
                </p>
              </div>
            </SpotlightCard>

            <VideoShowcase
              src="/assets/videos/maquinas_lacre_selo_galao.mp4"
              poster="/assets/maquinas-equipamentos/poster_lacre_selo.jpg"
              alt="Aplicadora de lacres e selos em galão de água mineral, modelo DL-3000"
              className="aspect-[4/3]"
            />
            <div className="glass-ios-dark flex flex-col justify-center !rounded-lg p-6">
              <h3 className="text-headline-sm text-on-surface">
                Aplicadora de Lacres e Selos (DL-3000)
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Corte e aplicação automática de lacre + colagem de selo fiscal em galões de água
                mineral. Até 3.000 aplicações por hora, comando CLP + IHM.
              </p>
            </div>

            <div className="glass-ios-dark order-2 flex flex-col justify-center !rounded-lg p-6 md:order-1">
              <h3 className="text-headline-sm text-on-surface">
                Empacotamento Horizontal / Flow Pack (FP-2500)
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Embalagem individual ou coletiva para biscoitos, doces e salgados. Disparo
                automático pela presença do produto, até 2.500 embalagens/hora.
              </p>
            </div>
            <VideoShowcase
              src="/assets/videos/maquinas_flow_pack_2.mp4"
              poster="/assets/maquinas-equipamentos/poster_flow_pack.jpg"
              alt="Máquina de empacotamento horizontal Flow Pack em operação"
              className="order-1 aspect-video md:order-2"
            />

            <SpotlightCard className="overflow-hidden md:col-span-2">
              <div className="grid md:grid-cols-[1fr_1.4fr]">
                <div className="relative aspect-[4/3] md:aspect-auto">
                  <Image
                    src="/assets/maquinas-equipamentos/kit_envase_polpa_leite.jpg"
                    alt="Kit de envase para polpa de fruta, leite e líquidos pastosos com tanque em aço inox"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-headline-sm text-on-surface">
                    Kit de Envase — Polpa, Leite e Pastosos (PMAK 3000)
                  </h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">
                    Tanque + dosadora integrados para polpa de fruta, leite, açaí e produtos
                    pastosos. Limpeza CIP em circuito fechado, dosagem de 50g a 1.500g, até 3.000
                    embalagens/hora (100g).
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Linha completa Potymak (sem foto — specs compactas) */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="LINHA COMPLETA"
            title="E ainda mais: o catálogo Potymak não para por aí"
          />
          <Reveal stagger={0.08} className="grid gap-bento-gap sm:grid-cols-2 lg:grid-cols-3">
            {linhaCompleta.map(({ title, icon: Icon, spec }) => (
              <div key={title} className="glass-ios-dark flex gap-4 !rounded-lg p-6">
                <div className="glass-ios-blue flex size-11 shrink-0 items-center justify-center !rounded-xl">
                  <Icon className="size-5 text-tech-blue-soft" aria-hidden />
                </div>
                <div>
                  <h3 className="text-body-lg font-semibold text-on-surface">{title}</h3>
                  <p className="mt-1 text-sm text-on-surface-variant">{spec}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Aplicações */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="APLICAÇÕES"
            title="Para qualquer indústria que produz, envasa ou empacota"
            align="center"
          />
          <Reveal className="flex flex-wrap justify-center gap-3">
            {[
              "Água Mineral",
              "Bebidas",
              "Laticínios",
              "Alimentos",
              "Polpa de Fruta",
              "Farmacêutico",
              "Químico",
              "Agroindústria",
              "Suplementos",
            ].map((app) => (
              <span key={app} className="badge-glass px-5 py-2.5 font-mono text-sm">
                <PackageCheck className="mr-1.5 inline size-3.5" aria-hidden />
                {app}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeader tag="FAQ TÉCNICO" title="Perguntas frequentes" />
          <Accordion items={faq} />
        </div>
      </section>

      <CtaFinal
        title="Sua produção pode ser automatizada e otimizada agora."
        subtitle="Fale com um especialista do Grupo ASCOR e descubra qual máquina Potymak se encaixa no seu processo."
      />
    </>
  );
}
