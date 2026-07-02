import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { AuthorityStrip } from "@/components/sections/authority-strip";
import { Manifesto } from "@/components/sections/manifesto";
import { SolutionsBento } from "@/components/sections/solutions-bento";
import { ClientJourney } from "@/components/sections/client-journey";
import { SegmentsGrid } from "@/components/sections/segments-grid";
import { NordesteMap } from "@/components/sections/nordeste-map";
import { Representation } from "@/components/sections/representation";
import { CtaFinal } from "@/components/sections/cta-final";

export const metadata: Metadata = {
  title: "Grupo ASCOR — Embalagens, Rótulos e Consultoria no Nordeste desde 2004",
  description:
    "Representação de rótulos, embalagens rígidas e flexíveis, filmes técnicos e consultoria de gestão para indústrias do Nordeste. O elo entre grandes fabricantes e empresas em crescimento.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AuthorityStrip />
      <Manifesto />
      <SolutionsBento />
      <ClientJourney />
      <SegmentsGrid compact />
      <NordesteMap />
      <Representation />
      <CtaFinal />
    </>
  );
}
