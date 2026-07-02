export const site = {
  name: "Grupo ASCOR",
  fullName: "Grupo ASCOR — Consultoria e Representações",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://grupoascor.com.br",
  description:
    "Representação de rótulos, embalagens rígidas e flexíveis, filmes técnicos e consultoria industrial no Nordeste desde 2004.",
  foundingYear: 2004,
  tagline:
    "O Grupo Ascor usa a experiência de grandes indústrias para encurtar o caminho de crescimento das micro, pequenas e médias empresas.",
} as const;

export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5500000000000";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Olá! Visitei o site do Grupo ASCOR e gostaria de falar com um especialista.";

export type NavChild = { label: string; href: string; description?: string };

export const navigation: {
  label: string;
  href: string;
  children?: NavChild[];
}[] = [
  {
    label: "Soluções",
    href: "/solucoes",
    children: [
      { label: "Rótulos e Etiquetas", href: "/solucoes/rotulos-etiquetas", description: "BOPP, térmico, lacres e acabamentos" },
      { label: "Rótulos BOPP", href: "/solucoes/rotulos-bopp", description: "Branco, transparente, metalizado, fosco" },
      { label: "Rótulos Sleeve", href: "/solucoes/rotulos-sleeve", description: "Termoencolhíveis 360°" },
      { label: "Embalagens Rígidas", href: "/solucoes/embalagens-rigidas", description: "PET, PEAD, potes e bombonas" },
      { label: "Garrafas PET", href: "/solucoes/garrafas-pet", description: "Formatos e gramaturas sob medida" },
      { label: "Frascos PEAD", href: "/solucoes/frascos-pead", description: "Limpeza, cosméticos e químicos" },
      { label: "Embalagens Flexíveis", href: "/solucoes/embalagens-flexiveis", description: "Pouches, sachês e flow pack" },
      { label: "Filmes Técnicos", href: "/solucoes/filmes-tecnicos", description: "Laminados, coextrusados, metalizados" },
      { label: "Sacos e Sacolas", href: "/solucoes/sacos-sacolas", description: "PP, PEBD e linha industrial" },
      { label: "Acabamentos", href: "/solucoes/acabamentos", description: "Hot stamping, verniz, cold foil" },
    ],
  },
  {
    label: "Consultoria",
    href: "/consultoria",
    children: [
      { label: "Gestão de Produção", href: "/consultoria/gestao-producao", description: "Eficiência e OEE do chão de fábrica" },
      { label: "Gestão Operacional", href: "/consultoria/gestao-operacional", description: "Rotinas, indicadores e liderança" },
      { label: "Análise de Processos", href: "/consultoria/analise-processos", description: "Mapeamento e eliminação de gargalos" },
      { label: "Aquisição de Recursos", href: "/consultoria/aquisicao-recursos", description: "Crédito e fomento industrial" },
    ],
  },
  { label: "Segmentos", href: "/segmentos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Casos", href: "/casos" },
  { label: "Contato", href: "/contato" },
];

export const nordesteStates = [
  "Alagoas",
  "Bahia",
  "Ceará",
  "Maranhão",
  "Paraíba",
  "Pernambuco",
  "Piauí",
  "Rio Grande do Norte",
  "Sergipe",
] as const;
