import type { Metadata } from "next";
import { SegmentsGrid } from "@/components/sections/segments-grid";
import { CtaFinal } from "@/components/sections/cta-final";
import { Representation } from "@/components/sections/representation";

export const metadata: Metadata = {
  title: "Segmentos Atendidos — Embalagens para cada Mercado",
  description:
    "Alimentos, bebidas, laticínios, cosméticos, limpeza, suplementos, pet food, agroindústria, frigoríficos e mais. Soluções de embalagem específicas para cada segmento no Nordeste.",
  alternates: { canonical: "/segmentos" },
};

export default function SegmentosPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-4 pt-40">
        <div className="aurora-layer" aria-hidden />
        <div className="technical-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-container px-6">
          <span className="badge-glass inline-block px-4 py-1.5 font-mono text-technical-label">
            {"// SEGMENTOS ATENDIDOS"}
          </span>
          <h1 className="mt-6 max-w-4xl text-display-hero-mobile text-on-surface md:text-[64px] md:font-extrabold md:leading-[1.05] md:tracking-[-0.03em]">
            Doze mercados, <span className="gradient-text-blue-silver">um especialista</span>
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-on-surface-variant">
            Cada segmento tem exigências técnicas, sanitárias e de mercado próprias. Conhecemos
            as normas, os materiais e os fornecedores certos para cada um.
          </p>
          <div className="blue-line mt-8 w-32" />
        </div>
      </section>

      <SegmentsGrid />
      <Representation />
      <CtaFinal
        title="Seu segmento tem uma embalagem ideal. Vamos encontrá-la?"
        subtitle="Conte o que você produz e receba orientação técnica de quem conhece o seu mercado."
      />
    </>
  );
}
