import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { consultingAreas, getConsultingArea } from "@/lib/consulting";
import { ProductHero } from "@/components/products/product-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return consultingAreas.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const area = getConsultingArea(slug);
  if (!area) return {};
  return {
    title: `${area.name} — Consultoria Industrial`,
    description: `${area.heroSubtitle} Grupo ASCOR — consultoria para MPMEs do Nordeste desde 2004.`,
    alternates: { canonical: `/consultoria/${area.slug}` },
    openGraph: {
      images: [{ url: "/assets/og-social/og_consultoria.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ConsultingAreaPage({ params }: Params) {
  const { slug } = await params;
  const area = getConsultingArea(slug);
  if (!area) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faq.map((f) => ({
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
        badge={area.badge}
        title={area.heroTitle}
        subtitle={area.heroSubtitle}
        image={area.image}
      />

      <section className="py-section-sm">
        <Reveal className="mx-auto max-w-4xl px-6">
          <p className="text-body-lg leading-relaxed text-on-surface-variant md:text-[22px] md:leading-relaxed">
            {area.intro}
          </p>
        </Reveal>
      </section>

      {/* Sintomas */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader tag="VOCÊ RECONHECE ISSO?" title="Sintomas de que é hora de agir" />
          <Reveal stagger={0.1} className="grid gap-bento-gap sm:grid-cols-2">
            {area.problems.map((problem) => (
              <div key={problem} className="glass-ios-dark flex items-start gap-4 !rounded-lg p-5">
                <XCircle className="mt-0.5 size-5 shrink-0 text-vivid-orange" aria-hidden />
                <p className="text-body-md text-on-surface-variant">{problem}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Metodologia em 6 etapas */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="METODOLOGIA"
            title="O processo em seis etapas"
            subtitle="Cada etapa tem entrega definida — você sabe exatamente o que está comprando."
          />
          <Reveal stagger={0.1} className="grid gap-bento-gap sm:grid-cols-2 lg:grid-cols-3">
            {area.method.map((m, i) => (
              <SpotlightCard key={m.step} className="p-6">
                <p className="font-mono text-headline-sm font-bold text-tech-blue">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-body-lg font-semibold text-on-surface">{m.step}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{m.description}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Resultados */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader tag="RESULTADOS TÍPICOS" title="O que muda na prática" />
          <Reveal stagger={0.12} className="grid gap-bento-gap md:grid-cols-3">
            {area.results.map((result) => (
              <div key={result} className="glass-ios-blue flex items-start gap-4 !rounded-lg p-6">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-tech-blue-soft" aria-hidden />
                <p className="text-body-md font-medium text-on-surface">{result}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeader tag="FAQ" title="Perguntas frequentes" />
          <Accordion items={area.faq} />
        </div>
      </section>

      <CtaFinal
        title={`Pronto para transformar a ${area.name.toLowerCase()} da sua empresa?`}
        subtitle="O primeiro diagnóstico é uma conversa franca sobre onde sua operação está — e onde pode chegar."
      />
    </>
  );
}
