import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, Handshake, MapPinned, ShieldCheck, Users } from "lucide-react";
import { ProductHero } from "@/components/products/product-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StatCard } from "@/components/ui/stat-card";
import { Reveal } from "@/components/animations/reveal";
import { NordesteMap } from "@/components/sections/nordeste-map";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Sobre o Grupo ASCOR — Tradição e Autoridade desde 2004",
  description:
    "Fundado em 2004, o Grupo ASCOR soma mais de 70 anos de experiência industrial dos fundadores para conectar empresas do Nordeste a embalagens, processos e crescimento.",
  alternates: { canonical: "/sobre" },
};

const timeline = [
  {
    year: "Décadas de 80–90",
    title: "A escola das grandes indústrias",
    description:
      "Os fundadores constroem carreira em operações industriais de grande porte — produção, comercial e gestão em empresas líderes de embalagens.",
    image: "/assets/sobre/chao_fabrica_consultoria.jpg",
  },
  {
    year: "2004",
    title: "Nasce o Grupo ASCOR",
    description:
      "A experiência acumulada vira ponte: representação técnica de materiais impressos para as indústrias do Nordeste.",
    image: "/assets/sobre/industrial_externo.jpg",
  },
  {
    year: "2010s",
    title: "Cobertura de todo o Nordeste",
    description:
      "O portfólio cresce para embalagens rígidas, flexíveis e filmes técnicos, com presença de campo nos nove estados.",
    image: "/assets/sobre/reuniao_cliente.jpg",
  },
  {
    year: "Hoje",
    title: "Representação + Consultoria",
    description:
      "Além de conectar fábricas a fornecedores, o Grupo ASCOR aplica sua vivência de gestão para acelerar o crescimento das MPMEs.",
    image: "/assets/sobre/equipe_grupoascor.jpg",
  },
];

const diferenciais = [
  { icon: Award, title: "70+ anos combinados", desc: "Experiência real de chão de fábrica e diretoria industrial." },
  { icon: MapPinned, title: "Nordeste inteiro", desc: "Presença técnica nos 9 estados, com visitas recorrentes." },
  { icon: Handshake, title: "Relacionamento de décadas", desc: "Acesso direto a decisores de grandes fabricantes." },
  { icon: ShieldCheck, title: "Orientação isenta", desc: "Indicamos a solução certa, não a mais cara." },
  { icon: Compass, title: "Visão de ponta a ponta", desc: "Da especificação do material à gestão da produção." },
  { icon: Users, title: "Parceiro de crescimento", desc: "Sucesso medido pelo crescimento de quem atendemos." },
];

export default function SobrePage() {
  return (
    <>
      <ProductHero
        badge="// SOBRE O GRUPO ASCOR"
        title="Tradição e autoridade desde 2004"
        subtitle="O Grupo Ascor usa a experiência de grandes indústrias para encurtar o caminho de crescimento das micro, pequenas e médias empresas."
        image="/assets/sobre/hero_sobre.jpg"
      />

      {/* Números */}
      <section className="border-b border-silver-subtle py-14">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-10 px-6 sm:grid-cols-3">
          <StatCard value={2004} label="Fundação" />
          <StatCard value={70} suffix="+" label="Anos de experiência combinada" />
          <StatCard value={12} suffix="+" label="Segmentos industriais atendidos" />
        </div>
      </section>

      {/* Timeline */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="NOSSA HISTÓRIA"
            title="Uma trajetória construída dentro da indústria"
          />
          <div className="relative space-y-16 before:absolute before:left-4 before:top-2 before:hidden before:h-full before:w-px before:bg-gradient-to-b before:from-tech-blue before:via-surface-highest before:to-transparent md:before:block">
            {timeline.map((item, i) => (
              <Reveal
                key={item.year}
                variant={i % 2 === 0 ? "slide-up" : "blur"}
                className="relative grid items-center gap-8 md:grid-cols-2 md:pl-16"
              >
                <div
                  className="absolute left-2.5 top-2 hidden size-3 rounded-full bg-tech-blue shadow-glow-blue-sm md:block"
                  aria-hidden
                />
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
                    {item.year}
                  </p>
                  <h3 className="mt-3 text-headline-md text-on-surface">{item.title}</h3>
                  <p className="mt-4 text-body-lg text-on-surface-variant">{item.description}</p>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <div className="product-card-glass relative aspect-[2/1] overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fundadores */}
      <section className="border-y border-silver-subtle bg-surface-dim py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader
            tag="OS FUNDADORES"
            title="Quem está por trás do Grupo ASCOR"
            align="center"
          />
          <Reveal stagger={0.15} className="mx-auto grid max-w-3xl gap-bento-gap sm:grid-cols-2">
            {[
              {
                name: "Luizinho Pires",
                role: "Sócio-fundador",
                bio: "Fundador de uma das mais conhecidas empresas de flexografia do país, Luizinho soma décadas de vivência no setor de rótulos e embalagens. Sempre à frente da área comercial e do contato direto com o cliente, construiu um conhecimento de mercado raro e uma rede de relacionamento respeitada em todos os setores industriais — capaz de transformar uma simples venda de rótulos em consultoria completa de desenvolvimento de empresas. Ao lado do filho no Grupo ASCOR, transformou essa bagagem na ponte que conecta grandes fabricantes às indústrias do Nordeste.",
                image: "/assets/sobre/fundador_1.jpg",
              },
              {
                name: "Júnior Pires",
                role: "Sócio-fundador",
                bio: "Conhecido como o “Rei das Montagens” — a engenharia de combinar múltiplas impressões conjugadas que viabiliza tiragens menores e mix grande de produtos com custo final reduzido —, ingressou na flexografia aos 11 anos na empresa da família e passou por todos os setores até se tornar um dos maiores especialistas do mercado. Administrador de empresas, consultor de negócios, designer gráfico e programador, une a gestão eficiente de grandes players industriais à engenharia de processos personalizada para cada cliente: redução de custos, aceleração de processos e melhoria contínua. Lidera a frente de consultoria que acelera o crescimento das MPMEs.",
                image: "/assets/sobre/fundador_2.jpg",
              },
            ].map((founder) => (
              <SpotlightCard key={founder.name} className="group">
                <div className="relative aspect-[6/7] overflow-hidden">
                  <Image
                    src={founder.image}
                    alt={`Foto de ${founder.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 350px"
                    className="img-zoom object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-headline-sm text-on-surface">{founder.name}</h3>
                    <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
                      {founder.role}
                    </p>
                  </div>
                </div>
                <p className="p-6 text-body-md text-on-surface-variant">{founder.bio}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-section-sm md:py-section-lg">
        <div className="mx-auto max-w-container px-6">
          <SectionHeader tag="DIFERENCIAIS" title="Por que as indústrias confiam na ASCOR" />
          <Reveal stagger={0.08} className="grid gap-bento-gap sm:grid-cols-2 lg:grid-cols-3">
            {diferenciais.map(({ icon: Icon, title, desc }) => (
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

      <NordesteMap />

      <CtaFinal
        title="Seja o nosso próximo caso de sucesso."
        subtitle="Vinte anos conectando indústrias do Nordeste ao que existe de melhor em embalagens e gestão."
      />
    </>
  );
}
