import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StatCard } from "@/components/ui/stat-card";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Casos de Sucesso — Resultados Reais no Nordeste",
  description:
    "Histórias de indústrias do Nordeste que cresceram com a representação e a consultoria do Grupo ASCOR: eficiência de produção, embalagens que vendem mais e capital acessado.",
  alternates: { canonical: "/casos" },
};

const cases = [
  {
    segment: "ALIMENTOS · PE",
    title: "Rótulo novo, presença nova na gôndola",
    result: "Linha de molhos reposicionada com BOPP metalizado e verniz localizado — percepção premium com custo controlado.",
    metric: "+ vendas no varejo regional",
  },
  {
    segment: "BEBIDAS · CE",
    title: "Sleeve 360° para linha multissabor",
    result: "Migração de rótulo frontal para sleeve termoencolhível: identidade forte de linha e lacre integrado na tampa.",
    metric: "Linha completa lançada em 60 dias",
  },
  {
    segment: "LATICÍNIOS · BA",
    title: "Eficiência que pagou a consultoria no 1º trimestre",
    result: "Diagnóstico de OEE, ataque às paradas de envase e rotina diária de produção implantada com a equipe local.",
    metric: "+20 pontos de OEE",
  },
  {
    segment: "AGROINDÚSTRIA · MA",
    title: "Capital de fomento para dobrar a capacidade",
    result: "Projeto de viabilidade estruturado e pleito conduzido em linha de fomento regional para expansão da planta.",
    metric: "Financiamento aprovado",
  },
  {
    segment: "COSMÉTICOS · RN",
    title: "Do frasco genérico ao frasco de marca",
    result: "Desenvolvimento de frasco PEAD exclusivo com rótulo perolado — produto pronto para brigar no varejo nacional.",
    metric: "Identidade própria de embalagem",
  },
  {
    segment: "PET FOOD · PB",
    title: "Pouch com zíper que virou argumento de venda",
    result: "Substituição de saco simples por stand up pouch laminado com zíper — conveniência real para o consumidor final.",
    metric: "Reposicionamento de preço",
  },
];

export default function CasosPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40">
        <div className="aurora-layer" aria-hidden />
        <div className="technical-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-container px-6">
          <span className="badge-glass inline-block px-4 py-1.5 font-mono text-technical-label">
            {"// CASOS DE SUCESSO"}
          </span>
          <h1 className="mt-6 max-w-4xl text-display-hero-mobile text-on-surface md:text-[64px] md:font-extrabold md:leading-[1.05] md:tracking-[-0.03em]">
            Resultado se conta com{" "}
            <span className="gradient-text-blue-silver">história e número</span>
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-on-surface-variant">
            Uma amostra do que acontece quando a embalagem certa encontra a gestão certa.
          </p>
          <div className="blue-line mt-8 w-32" />
        </div>
      </section>

      <section className="pb-section-sm md:pb-section-lg">
        <div className="mx-auto max-w-container px-6">
          <Reveal stagger={0.08} className="grid gap-bento-gap md:grid-cols-2 lg:grid-cols-3">
            {cases.map((c) => (
              <SpotlightCard key={c.title} className="flex flex-col p-7">
                <Quote className="size-6 text-tech-blue opacity-60" aria-hidden />
                <p className="mt-4 font-mono text-technical-label uppercase text-tech-blue-soft">
                  {c.segment}
                </p>
                <h2 className="mt-2 text-headline-sm text-on-surface">{c.title}</h2>
                <p className="mt-3 flex-1 text-body-md text-on-surface-variant">{c.result}</p>
                <p className="mt-5 border-t border-silver-subtle pt-4 font-mono text-sm font-semibold text-tech-blue-soft">
                  {c.metric}
                </p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-silver-subtle bg-surface-dim py-14">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-10 px-6 sm:grid-cols-3">
          <StatCard value={20} suffix="+" label="Anos de mercado" />
          <StatCard value={12} suffix="+" label="Segmentos atendidos" />
          <StatCard value={9} label="Estados com clientes ativos" />
        </div>
      </section>

      <CtaFinal
        title="O próximo caso de sucesso pode ser o seu."
        subtitle="Conte seu desafio — de embalagem, de produção ou de crescimento — e vamos desenhar o caminho."
      />
    </>
  );
}
