import { Factory, MapPinned, ShieldCheck } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";
import { Reveal } from "@/components/animations/reveal";

/** Seção para fabricantes que buscam representação no Nordeste. */
export function Representation() {
  return (
    <section className="border-y border-silver-subtle bg-surface-dim py-section-sm">
      <div className="mx-auto max-w-container px-6">
        <Reveal className="glass-ios-dark !rounded-2xl p-8 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
                {"// PARA FABRICANTES"}
              </p>
              <h2 className="mt-4 text-headline-md text-on-surface md:text-headline-lg">
                Quer sua marca representada no Nordeste com credibilidade técnica?
              </h2>
              <p className="mt-4 text-body-lg text-on-surface-variant">
                Levamos seu portfólio às indústrias certas, com relacionamento construído
                desde 2004 e conhecimento profundo do mercado regional.
              </p>
              <div className="mt-8">
                <GlassButton variant="cta" size="lg" magnetic href="/representacao-nordeste">
                  Quero ser representado
                </GlassButton>
              </div>
            </div>
            <ul className="space-y-5">
              {[
                { icon: MapPinned, title: "Cobertura total", desc: "9 estados com visitas técnicas recorrentes e presença de campo." },
                { icon: Factory, title: "Acesso à indústria", desc: "Relacionamento direto com decisores de compras e engenharia." },
                { icon: ShieldCheck, title: "Representação séria", desc: "Acordos claros, metas acompanhadas e reporte transparente." },
              ].map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <div className="glass-ios-blue flex size-12 shrink-0 items-center justify-center !rounded-xl">
                    <Icon className="size-5 text-tech-blue-soft" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-body-lg font-semibold text-on-surface">{title}</h3>
                    <p className="mt-1 text-body-md text-on-surface-variant">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
