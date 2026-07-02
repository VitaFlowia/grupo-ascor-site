import type { AccordionItem } from "@/components/ui/accordion";

export type ConsultingArea = {
  slug: string;
  name: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  image: string;
  intro: string;
  problems: string[];
  method: { step: string; description: string }[];
  results: string[];
  faq: AccordionItem[];
};

export const consultingAreas: ConsultingArea[] = [
  {
    slug: "gestao-producao",
    name: "Gestão de Produção",
    badge: "CONSULTORIA · PRODUÇÃO",
    heroTitle: "Produza mais com o que você já tem",
    heroSubtitle: "Eficiência de linha, OEE e redução de perdas com método de grande indústria.",
    image: "/assets/consultoria/linha_producao_otimizada.jpg",
    intro:
      "Levamos para o chão de fábrica das MPMEs a disciplina de produção das grandes indústrias: medição real de eficiência, ataque sistemático às perdas e rotina de melhoria contínua que se sustenta sem consultor presente.",
    problems: [
      "Linha para toda hora e ninguém sabe exatamente por quê",
      "Refugo e retrabalho comendo a margem",
      "Capacidade esgotada no papel, mas máquinas ociosas na prática",
      "Dependência total de um ou dois operadores-chave",
    ],
    method: [
      { step: "Diagnóstico de eficiência", description: "Medimos OEE real por linha: disponibilidade, performance e qualidade." },
      { step: "Mapa de perdas", description: "Paradas, setup, velocidade e refugo classificados e priorizados por impacto." },
      { step: "Plano de ataque", description: "Ações de ganho rápido primeiro; projetos estruturantes na sequência." },
      { step: "Rotina de gestão", description: "Reunião diária de produção com indicadores visíveis no gemba." },
      { step: "Padronização", description: "Setup, operação e qualidade documentados e treinados." },
      { step: "Sustentação", description: "Acompanhamento mensal até a rotina rodar sem dependência externa." },
    ],
    results: [
      "OEE tipicamente 15 a 30 pontos acima do inicial",
      "Redução de refugo e retrabalho",
      "Aumento de capacidade sem investir em máquina nova",
    ],
    faq: [
      {
        question: "Minha fábrica é pequena. Consultoria não é coisa de empresa grande?",
        answer:
          "É justamente o contrário: na MPME cada ponto de eficiência vale mais, porque não há gordura para absorver perda. Nosso método é dimensionado para a realidade e o bolso da pequena indústria.",
      },
      {
        question: "Quanto tempo dura o projeto?",
        answer:
          "O diagnóstico leva de 2 a 4 semanas. Projetos completos variam de 3 a 12 meses conforme o escopo — sempre com entregas mensais mensuráveis.",
      },
      {
        question: "Vocês ficam presentes na fábrica?",
        answer:
          "Sim, o trabalho é presencial no chão de fábrica, com agenda combinada, complementado por acompanhamento remoto de indicadores.",
      },
    ],
  },
  {
    slug: "gestao-operacional",
    name: "Gestão Operacional",
    badge: "CONSULTORIA · OPERAÇÕES",
    heroTitle: "Uma operação que roda sem depender de heróis",
    heroSubtitle: "Rotinas, indicadores e liderança para a empresa funcionar de forma previsível.",
    image: "/assets/consultoria/reuniao_estrategica.jpg",
    intro:
      "Empresas que crescem rápido quebram por dentro: decisões centralizadas, retrabalho entre setores e apagão de informação. Estruturamos a operação — papéis, rotinas, indicadores e ritos de gestão — para o crescimento não destruir a margem.",
    problems: [
      "Tudo passa pelo dono; nada anda sem ele",
      "Cada setor culpa o outro e o cliente sente o atrito",
      "Sem indicadores: a gestão é feita por sensação",
      "Líderes promovidos por técnica, sem preparo de gestão",
    ],
    method: [
      { step: "Raio-X operacional", description: "Mapeamos fluxos, papéis e pontos de atrito entre áreas." },
      { step: "Desenho da estrutura", description: "Organograma funcional com responsabilidades e alçadas claras." },
      { step: "Painel de indicadores", description: "KPIs por área conectados ao resultado do negócio." },
      { step: "Ritos de gestão", description: "Reuniões semanais e mensais com pauta, dono e decisão registrada." },
      { step: "Desenvolvimento de líderes", description: "Treinamento prático dos gestores nas novas rotinas." },
      { step: "Ciclo de melhoria", description: "Revisão trimestral de metas e ajuste do sistema de gestão." },
    ],
    results: [
      "Dono liberado da operação para pensar o negócio",
      "Decisões descentralizadas com alçadas definidas",
      "Gestão por indicadores, não por urgência",
    ],
    faq: [
      {
        question: "Em quanto tempo vejo resultado?",
        answer:
          "Os ritos de gestão e o painel de indicadores entram em funcionamento nas primeiras 6 a 8 semanas — e a mudança de dinâmica é perceptível já no primeiro ciclo.",
      },
      {
        question: "Minha equipe vai resistir?",
        answer:
          "Alguma resistência é natural. Por isso o método envolve os líderes desde o diagnóstico: as rotinas são construídas com a equipe, não impostas a ela.",
      },
      {
        question: "Serve para empresa familiar?",
        answer:
          "Especialmente para ela. Separar papéis de família e de gestão é um dos pontos que mais destravam o crescimento em empresas familiares.",
      },
    ],
  },
  {
    slug: "analise-processos",
    name: "Análise de Processos",
    badge: "CONSULTORIA · PROCESSOS",
    heroTitle: "Enxergue onde sua margem está vazando",
    heroSubtitle: "Mapeamento de processos, eliminação de gargalos e padronização do jeito certo de fazer.",
    image: "/assets/consultoria/fluxograma_processo.jpg",
    intro:
      "Todo processo tem um caminho ideal — e o caminho real, cheio de desvios, esperas e retrabalho invisível. Mapeamos o fluxo real, medimos onde o valor se perde e redesenhamos o processo com quem o executa.",
    problems: [
      "Pedidos que atravessam a empresa em semanas quando deveriam levar dias",
      "Cada funcionário faz a mesma tarefa de um jeito",
      "Erros recorrentes que ninguém consegue explicar",
      "Sistemas e planilhas que não conversam entre si",
    ],
    method: [
      { step: "Mapeamento AS-IS", description: "O fluxo real, desenhado com quem faz — não o fluxo imaginado." },
      { step: "Medição de valor", description: "Tempo de ciclo, esperas, retrabalho e custo por etapa." },
      { step: "Identificação de gargalos", description: "Onde o fluxo trava e por quê — com dados, não opinião." },
      { step: "Redesenho TO-BE", description: "Processo futuro simplificado, com automações onde valem a pena." },
      { step: "Padronização", description: "Procedimentos claros, visuais e treinados." },
      { step: "Medição contínua", description: "Indicadores de processo para o ganho não regredir." },
    ],
    results: [
      "Lead time reduzido drasticamente",
      "Menos retrabalho e erro recorrente",
      "Processos que qualquer contratado aprende rápido",
    ],
    faq: [
      {
        question: "Análise de processos serve só para indústria?",
        answer:
          "Não. Comercial, logística, financeiro e atendimento têm processos — e costumam esconder os maiores vazamentos de margem.",
      },
      {
        question: "Vocês implantam sistemas/ERP?",
        answer:
          "Não vendemos software. Preparamos o processo para que qualquer sistema funcione — e apoiamos a especificação quando a automação faz sentido.",
      },
      {
        question: "Qual o tamanho mínimo de empresa?",
        answer:
          "Se existe equipe e fluxo de trabalho repetitivo, há o que ganhar. Já atendemos operações a partir de 10 colaboradores.",
      },
    ],
  },
  {
    slug: "aquisicao-recursos",
    name: "Aquisição de Recursos",
    badge: "CONSULTORIA · RECURSOS FINANCEIROS",
    heroTitle: "Capital certo para crescer com segurança",
    heroSubtitle: "Estruturação para acesso a crédito, fomento e linhas de investimento industrial.",
    image: "/assets/consultoria/captacao_recursos.jpg",
    intro:
      "Crescimento exige capital — e a maior parte das MPMEs paga caro por dinheiro errado ou desiste diante da burocracia. Preparamos sua empresa para acessar as linhas certas: fomento regional, crédito industrial e programas de incentivo do Nordeste.",
    problems: [
      "Banco só oferece linha cara de curto prazo",
      "Projetos de expansão parados por falta de funding",
      "Documentação e demonstrativos que não passam na análise",
      "Desconhecimento das linhas de fomento regionais (FNE, BNB, BNDES)",
    ],
    method: [
      { step: "Diagnóstico financeiro", description: "Leitura da capacidade real de endividamento e das garantias disponíveis." },
      { step: "Mapa de linhas", description: "Fomento regional, bancos de desenvolvimento e crédito privado comparados." },
      { step: "Preparação documental", description: "Demonstrativos, projetos e certidões no padrão que a análise exige." },
      { step: "Projeto de viabilidade", description: "O plano técnico-financeiro que sustenta a aprovação." },
      { step: "Condução do pleito", description: "Acompanhamento junto à instituição até a liberação." },
      { step: "Gestão do recurso", description: "Aplicação conforme o projeto e prestação de contas." },
    ],
    results: [
      "Acesso a linhas com custo e prazo compatíveis com indústria",
      "Projetos de expansão viabilizados",
      "Empresa preparada para análises de crédito futuras",
    ],
    faq: [
      {
        question: "Vocês garantem a aprovação do crédito?",
        answer:
          "Ninguém sério garante aprovação. O que fazemos é maximizar a chance: linha certa, documentação impecável e projeto tecnicamente bem fundamentado.",
      },
      {
        question: "Que linhas existem para indústria no Nordeste?",
        answer:
          "O FNE (via BNB) é a principal porta para a indústria nordestina, com carência e taxas diferenciadas. Há ainda linhas BNDES, Finep e programas estaduais — o mapa exato depende do seu projeto.",
      },
      {
        question: "Minha empresa tem restrição. Tem caminho?",
        answer:
          "Depende da natureza da restrição. Parte do trabalho é justamente organizar a casa — regularização e plano de saneamento antes do pleito.",
      },
    ],
  },
];

export function getConsultingArea(slug: string) {
  return consultingAreas.find((c) => c.slug === slug);
}
