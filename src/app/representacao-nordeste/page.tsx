import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Briefcase, LineChart, Network } from "lucide-react";
import { ProductHero } from "@/components/products/product-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animations/reveal";
import { NordesteMap } from "@/components/sections/nordeste-map";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Representação Comercial no Nordeste para Fabricantes",
  description:
    "Fabricante de embalagens, rótulos ou filmes? O Grupo ASCOR representa sua marca no Nordeste com relacionamento técnico construído desde 2004 nos 9 estados.",
  alternates: { canonical: "/representacao-nordeste" },
};

export default function RepresentacaoPage() {
  return (
    <>
      <ProductHero
        badge="// PARA FABRICANTES"
        title="Sua marca no Nordeste, com quem conhece o Nordeste"
        subtitle="Representação comercial técnica para fabricantes de embalagens, rótulos, filmes e materiais impressos — desde 2004."
        image="/assets/consultoria/gestores_analise.jpg"
      />

      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="POR QUE A ASCOR"
            title="Mais que vendedor: um parceiro técnico regional"
            subtitle="O Nordeste é um mercado de relacionamento. Vinte anos de presença constante abrem portas que catálogo nenhum abre."
          />
          <Reveal stagger={0.1} className="grid gap-bento-gap sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Network, title: "Carteira ativa", desc: "Relacionamento direto com indústrias compradoras nos 9 estados." },
              { icon: Briefcase, title: "Venda consultiva", desc: "Argumentação técnica de material, processo e aplicação." },
              { icon: LineChart, title: "Metas e reporte", desc: "Pipeline transparente com relatórios periódicos de funil." },
              { icon: BadgeCheck, title: "Marca protegida", desc: "Sua reputação tratada com o mesmo rigor da nossa." },
            ].map(({ icon: Icon, title, desc }) => (
              <SpotlightCard key={title} className="p-6">
                <div className="glass-ios-blue flex size-12 items-center justify-center !rounded-xl">
                  <Icon className="size-5 text-tech-blue-soft" aria-hidden />
                </div>
                <h3 className="mt-4 text-body-lg font-semibold text-on-surface">{title}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
        <div className="mx-auto grid max-w-container items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <div className="product-card-glass relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/assets/sobre/reuniao_cliente.jpg"
                alt="Reunião comercial entre representante e cliente industrial"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeader
              tag="COMO TRABALHAMOS"
              title="Do primeiro contato ao pedido recorrente"
              subtitle="Prospecção qualificada, visita técnica, homologação de material e acompanhamento de cada pedido junto à sua fábrica. O cliente compra do fabricante — mas confia no representante."
              className="mb-0"
            />
          </div>
        </div>
      </section>

      <NordesteMap />

      <CtaFinal
        title="Vamos conversar sobre representar sua marca?"
        subtitle="Conte qual é o seu portfólio e onde você quer chegar no Nordeste."
      />
    </>
  );
}
