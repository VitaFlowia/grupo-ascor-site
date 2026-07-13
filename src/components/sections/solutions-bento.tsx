import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animations/reveal";
import Link from "next/link";
import { ArrowRight, LineChart } from "lucide-react";

/** Bento grid de soluções da home — o card grande de rótulos domina o grid. */
export function SolutionsBento() {
  return (
    <section className="py-section-sm md:py-section-lg">
      <div className="mx-auto max-w-container px-6">
        <SectionHeader
          tag="SOLUÇÕES ESTRATÉGICAS"
          title="A embalagem certa muda o destino de um produto"
          subtitle="Representamos indústrias de ponta em rótulos, embalagens e filmes — com consultoria técnica para escolher a solução exata."
        />

        <Reveal stagger={0.12} className="grid grid-cols-1 gap-bento-gap md:grid-cols-12 md:auto-rows-[300px]">
          <BentoCard
            large
            className="md:col-span-8 md:row-span-2"
            badge="REPRESENTAÇÃO PREMIUM"
            title="Rótulos que fazem o produto se vender"
            description="BOPP, PET, térmico, lacres e acabamentos especiais que elevam a percepção de valor na gôndola."
            href="/solucoes/rotulos-etiquetas"
            image="/assets/home/bento_rotulos_main.jpg"
            imageAlt="Bobinas de rótulos BOPP metalizado com impressão vibrante de sucos"
          />
          <BentoCard
            className="md:col-span-4"
            title="Embalagens Rígidas"
            description="Garrafas PET, frascos PEAD, potes e bombonas."
            href="/solucoes/embalagens-rigidas"
            image="/assets/home/bento_emb_rigidas.jpg"
            imageAlt="Garrafas PET transparentes com contorno de luz azul"
          />
          <BentoCard
            className="md:col-span-4"
            title="Embalagens Flexíveis"
            description="Stand up pouches, sachês e flow pack."
            href="/solucoes/embalagens-flexiveis"
            image="/assets/home/bento_emb_flexiveis.jpg"
            imageAlt="Stand up pouch premium de café em preto e dourado"
          />
          <BentoCard
            className="md:col-span-4"
            title="Filmes Técnicos"
            description="Laminados, coextrusados e metalizados de alta barreira."
            href="/solucoes/filmes-tecnicos"
            image="/assets/home/bento_filmes_tecnicos.jpg"
            imageAlt="Bobina de filme metalizado refletindo luz azul"
          />
          <BentoCard
            className="md:col-span-4"
            title="Sacos e Sacolas"
            description="PP, PEBD e linha industrial personalizada."
            href="/solucoes/sacos-sacolas"
            image="/assets/home/bento_sacos_sacolas.jpg"
            imageAlt="Sacola branca premium e saco PP transparente"
          />
          <SpotlightCard tilt className="group md:col-span-4">
            <Link
              href="/consultoria"
              className="relative flex h-full min-h-[300px] flex-col justify-end bg-gradient-to-br from-surface-container via-surface-dim to-[#02123d] p-6 md:p-8"
            >
              <LineChart className="absolute right-6 top-6 size-10 text-tech-blue opacity-70" aria-hidden />
              <span className="badge-glass inline-block self-start px-3 py-1 font-mono text-technical-label">
                CONSULTORIA
              </span>
              <h3 className="mt-3 text-headline-sm font-semibold text-on-surface">
                Gestão que destrava crescimento
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Produção, processos, operação e captação de recursos.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tech-blue-soft">
                Conhecer consultoria
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </Link>
          </SpotlightCard>
          <BentoCard
            large
            className="md:col-span-12"
            badge="NOVIDADE · PARCERIA POTYMAK"
            title="Máquinas e Equipamentos Industriais"
            description="Envase, empacotamento e automação sob medida, em aço inox 304 — direto do chão de fábrica."
            href="/solucoes/maquinas-equipamentos"
            image="/assets/maquinas-equipamentos/hero_maquinas_equipamentos.jpg"
            imageAlt="Linha de envasadora de garrafas industrial em aço inox"
          />
        </Reveal>
      </div>
    </section>
  );
}
