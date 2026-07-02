import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Reveal } from "@/components/animations/reveal";

export const segments = [
  { name: "Alimentos", image: "segmento_alimentos.jpg", materials: "Rótulos BOPP, flow pack, filmes laminados" },
  { name: "Bebidas", image: "segmento_bebidas.jpg", materials: "Sleeves, rótulos, garrafas PET, lacres" },
  { name: "Laticínios", image: "segmento_laticinios.jpg", materials: "Filmes PEBD, rótulos térmicos, potes" },
  { name: "Cosméticos", image: "segmento_cosmeticos.jpg", materials: "Frascos PEAD, rótulos metalizados, pouches" },
  { name: "Limpeza", image: "segmento_limpeza.jpg", materials: "Frascos, refis pouch, rótulos BOPP branco" },
  { name: "Suplementos", image: "segmento_suplementos.jpg", materials: "Potes, filmes metalizados, lacres" },
  { name: "Pet Food", image: "segmento_petfood.jpg", materials: "Pouches com zíper, sacos laminados" },
  { name: "Agroindústria", image: "segmento_agroindustria.jpg", materials: "Sacos PP tecido, bombonas, filmes técnicos" },
  { name: "Frigoríficos", image: "segmento_frigorifico.jpg", materials: "Filmes a vácuo, stretch, alta barreira" },
  { name: "Vestuário", image: "segmento_vestuario.jpg", materials: "Sacos PP com aba adesiva, sacolas" },
  { name: "Padarias", image: "segmento_padaria.jpg", materials: "Sacos PP, embalagens personalizadas" },
  { name: "Indústria Geral", image: "segmento_industria_geral.jpg", materials: "Soluções sob medida para cada linha" },
] as const;

/** Grid de 12 segmentos — hover revela os materiais mais usados no segmento. */
export function SegmentsGrid({ compact = false }: { compact?: boolean }) {
  const items = compact ? segments.slice(0, 8) : segments;
  return (
    <section className="py-section-sm md:py-section-lg">
      <div className="mx-auto max-w-container px-6">
        <SectionHeader
          tag="SEGMENTOS ATENDIDOS"
          title="Conhecemos a embalagem que o seu mercado exige"
          subtitle="De alimentos a agroindústria: cada segmento tem requisitos técnicos próprios — e nós dominamos todos."
          align="center"
        />
        <Reveal stagger={0.06} className="grid grid-cols-2 gap-bento-gap md:grid-cols-3 lg:grid-cols-4">
          {items.map((seg) => (
            <SpotlightCard key={seg.name} className="group">
              <div className="relative aspect-[4/3]">
                <Image
                  src={`/assets/segmentos/${seg.image}`}
                  alt={`Segmento ${seg.name} — embalagens sobre fundo escuro`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="img-zoom object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-carbon-steel/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="text-headline-sm text-on-surface">{seg.name}</h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm text-on-surface-variant opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100">
                    {seg.materials}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
