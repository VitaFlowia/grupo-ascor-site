import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Soluções em Embalagens e Rótulos no Nordeste",
  description:
    "Rótulos BOPP e sleeve, embalagens rígidas e flexíveis, filmes técnicos, sacos, sacolas e acabamentos especiais. Representação técnica no Nordeste desde 2004.",
  alternates: { canonical: "/solucoes" },
  openGraph: {
    images: [{ url: "/assets/og-social/og_produtos.jpg", width: 1200, height: 630 }],
  },
};

export default function SolucoesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40">
        <div className="aurora-layer" aria-hidden />
        <div className="technical-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-container px-6">
          <span className="badge-glass inline-block px-4 py-1.5 font-mono text-technical-label">
            {"// SOLUÇÕES ESTRATÉGICAS"}
          </span>
          <h1 className="mt-6 max-w-4xl text-display-hero-mobile text-on-surface md:text-[64px] md:font-extrabold md:leading-[1.05] md:tracking-[-0.03em]">
            Cada produto merece a{" "}
            <span className="gradient-text-blue-silver">embalagem que o valoriza</span>
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-on-surface-variant">
            Onze linhas de solução representadas com orientação técnica: escolha uma para
            explorar materiais, aplicações e diferenciais.
          </p>
          <div className="blue-line mt-8 w-32" />
        </div>
      </section>

      <section className="pb-section-sm md:pb-section-lg">
        <div className="mx-auto max-w-container px-6">
          <Reveal stagger={0.08} className="grid gap-bento-gap sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <SpotlightCard key={product.slug} tilt className="group">
                <Link href={`/solucoes/${product.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={product.heroImage}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="img-zoom object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-carbon-steel/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h2 className="text-headline-sm text-on-surface">{product.name}</h2>
                      <p className="mt-1 line-clamp-2 text-sm text-on-surface-variant">
                        {product.heroSubtitle}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-tech-blue-soft">
                        Ver detalhes
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
            <SpotlightCard tilt className="group">
              <Link href="/solucoes/maquinas-equipamentos" className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/assets/maquinas-equipamentos/hero_maquinas_equipamentos.jpg"
                    alt="Máquinas e Equipamentos Industriais"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="img-zoom object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-carbon-steel/25 to-transparent" />
                  <span className="badge-glass absolute right-4 top-4 px-3 py-1 font-mono text-xs">
                    NOVIDADE
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h2 className="text-headline-sm text-on-surface">
                      Máquinas e Equipamentos
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm text-on-surface-variant">
                      Envase, empacotamento e automação industrial — parceria Potymak.
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-tech-blue-soft">
                      Ver detalhes
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-silver-subtle py-section-sm">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="NÃO ENCONTROU?"
            title="Se sua indústria usa, nós encontramos quem produz"
            subtitle="Nosso trabalho é conectar sua necessidade ao fabricante certo — mesmo quando a solução não está no catálogo."
            align="center"
          />
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
