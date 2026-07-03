import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { ProductHero } from "@/components/products/product-hero";
import { MaterialTabs } from "@/components/products/material-tabs";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Accordion } from "@/components/ui/accordion";
import { VideoShowcase } from "@/components/ui/video-showcase";
import { Reveal } from "@/components/animations/reveal";
import { CtaFinal } from "@/components/sections/cta-final";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

/** Evita <img> quebrada quando um asset ainda não foi gerado pelo cliente. */
function assetExists(publicPath?: string): publicPath is string {
  if (!publicPath) return false;
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} no Nordeste`,
    description: `${product.heroSubtitle} Grupo ASCOR — representação de materiais impressos e embalagens no Nordeste desde 2004.`,
    alternates: { canonical: `/solucoes/${product.slug}` },
    openGraph: {
      title: `${product.name} | Grupo ASCOR`,
      description: product.heroSubtitle,
      images: [{ url: "/assets/og-social/og_produtos.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.heroSubtitle,
    brand: { "@type": "Organization", name: site.name },
    image: `${site.url}${product.heroImage}`,
  };

  const related = product.related
    .map((slugRel) => getProduct(slugRel))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, productSchema]) }}
      />

      <ProductHero
        badge={product.badge}
        title={product.heroTitle}
        subtitle={product.heroSubtitle}
        image={product.heroImage}
      />

      {/* Intro */}
      <section className="py-section-sm">
        <Reveal className="mx-auto max-w-4xl px-6">
          <p className="text-body-lg leading-relaxed text-on-surface-variant md:text-[22px] md:leading-relaxed">
            {product.intro}
          </p>
        </Reveal>
      </section>

      {/* Tabs de materiais */}
      {product.materials && (
        <section className="border-y border-silver-subtle bg-surface-dim py-section-sm md:py-section-lg">
          <div className="mx-auto max-w-container px-6">
            <SectionHeader tag="MATERIAIS" title={product.materials.title} />
            <MaterialTabs items={product.materials.items} />
          </div>
        </section>
      )}

      {/* Vídeo de processo (quando disponível) */}
      {product.video && (
        <section className="py-section-sm md:py-section-lg">
          <div className="mx-auto grid max-w-container items-center gap-12 px-6 lg:grid-cols-[1fr_1.5fr]">
            <SectionHeader
              tag="POR DENTRO DO PROCESSO"
              title={product.video.title}
              subtitle={product.video.description}
              className="mb-0"
            />
            <Reveal variant="scale">
              <VideoShowcase
                src={product.video.src}
                poster={product.video.poster}
                alt={product.video.title}
                className="aspect-video"
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader tag="DIFERENCIAIS" title={product.features.title} />
          <Reveal stagger={0.12} className="grid gap-bento-gap md:grid-cols-3">
            {product.features.items.map((feature) => (
              <SpotlightCard key={feature.title} className="group flex flex-col">
                {assetExists(feature.image) && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={feature.image!}
                      alt={feature.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="img-zoom object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/60 to-transparent" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-headline-sm text-on-surface">{feature.title}</h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">
                    {feature.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Aplicações */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="APLICAÇÕES"
            title="Segmentos que usam esta solução"
            align="center"
          />
          <Reveal className="flex flex-wrap justify-center gap-3">
            {product.applications.map((app) => (
              <span key={app} className="badge-glass px-5 py-2.5 font-mono text-sm">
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
          <Accordion items={product.faq} />
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="border-t border-silver-subtle py-section-sm">
          <div className="mx-auto max-w-container px-6">
            <SectionHeader tag="EXPLORE TAMBÉM" title="Soluções relacionadas" />
            <Reveal stagger={0.1} className="grid gap-bento-gap md:grid-cols-3">
              {related.map((rel) => (
                <SpotlightCard key={rel.slug} className="group">
                  <Link href={`/solucoes/${rel.slug}`} className="block">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={rel.heroImage}
                        alt={rel.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="img-zoom object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/80 to-transparent" />
                    </div>
                    <div className="flex items-center justify-between p-5">
                      <h3 className="text-body-lg font-semibold text-on-surface">{rel.name}</h3>
                      <ArrowRight className="size-4 text-tech-blue-soft transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </Link>
                </SpotlightCard>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <CtaFinal
        title={`Precisa de ${product.name.toLowerCase()} para o seu produto?`}
        subtitle="Fale com um especialista e receba orientação técnica gratuita sobre a melhor solução para o seu caso."
      />
    </>
  );
}
