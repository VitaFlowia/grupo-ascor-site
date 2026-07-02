import Image from "next/image";
import { GlassButton } from "@/components/ui/glass-button";
import { Reveal } from "@/components/animations/reveal";

type CtaFinalProps = {
  title?: string;
  subtitle?: string;
};

/** CTA final com aurora — fecha todas as páginas do site. */
export function CtaFinal({
  title = "Sua empresa pode estar mais perto do próximo nível do que imagina.",
  subtitle = "Fale com quem conhece o caminho: materiais certos, fornecedores certos e gestão que sustenta o crescimento.",
}: CtaFinalProps) {
  return (
    <section className="relative overflow-hidden py-section-sm md:py-section-lg">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/assets/home/cta_final_bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="aurora-layer" />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon-steel via-transparent to-carbon-steel" />
      </div>
      <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-headline-md font-bold text-on-surface md:text-headline-lg">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-body-lg text-on-surface-variant">{subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <GlassButton variant="cta" size="lg" magnetic href="/contato">
            Falar com especialista
          </GlassButton>
          <GlassButton variant="ghost" size="lg" href="/solucoes">
            Ver soluções
          </GlassButton>
        </div>
      </Reveal>
    </section>
  );
}
