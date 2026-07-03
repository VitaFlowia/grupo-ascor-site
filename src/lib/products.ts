import type { AccordionItem } from "@/components/ui/accordion";

export type ProductMaterial = {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type ProductFeature = { title: string; description: string; image?: string };

export type Product = {
  slug: string;
  name: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  intro: string;
  /** Vídeo de processo/produto (opcional) — com poster de fallback. */
  video?: { src: string; poster: string; title: string; description: string };
  materials?: { title: string; items: ProductMaterial[] };
  features: { title: string; items: ProductFeature[] };
  applications: string[];
  faq: AccordionItem[];
  related: string[];
};

export const products: Product[] = [
  {
    slug: "rotulos-etiquetas",
    name: "Rótulos e Etiquetas",
    badge: "RÓTULOS E ETIQUETAS",
    heroTitle: "Rótulos que fazem o produto se vender",
    heroSubtitle:
      "Alta definição de impressão, resistência e acabamentos que elevam a percepção de valor na gôndola.",
    heroImage: "/assets/rotulos/bobina_rotulos_fabrica.jpg",
    intro:
      "O rótulo é o primeiro vendedor do seu produto. Representamos indústrias gráficas de ponta em rótulos autoadesivos, térmicos e lacres de segurança — com orientação técnica para escolher material, adesivo e acabamento ideais para cada aplicação.",
    video: {
      src: "/assets/videos/rotulos_processo.mp4",
      poster: "/assets/rotulos/hero_rotulos.jpg",
      title: "O processo por trás de cada bobina",
      description:
        "Da impressão flexográfica em alta definição ao rebobinamento final: veja como nascem os rótulos que representamos.",
    },
    materials: {
      title: "Materiais disponíveis",
      items: [
        {
          name: "BOPP Branco",
          description: "Opaco, versátil e resistente à umidade. O padrão para alimentos, limpeza e químicos.",
          image: "/assets/rotulos/rotulo_bopp_branco_produto.jpg",
          imageAlt: "Frasco de limpeza com rótulo BOPP branco de design azul",
        },
        {
          name: "BOPP Transparente",
          description: "Efeito no label look: o rótulo desaparece e o design vira parte da embalagem.",
          image: "/assets/rotulos/rotulo_bopp_transparente_produto.jpg",
          imageAlt: "Garrafa PET com rótulo transparente mostrando a bebida",
        },
        {
          name: "BOPP Metalizado",
          description: "Brilho espelhado para produtos premium — cosméticos, bebidas e presentes.",
          image: "/assets/rotulos/rotulo_bopp_metalizado_produto.jpg",
          imageAlt: "Cosmético premium com rótulo metalizado prateado brilhando",
        },
        {
          name: "BOPP Fosco",
          description: "Acabamento matte sofisticado para azeites, vinhos e linhas gourmet.",
          image: "/assets/rotulos/rotulo_bopp_fosco_produto.jpg",
          imageAlt: "Garrafa de azeite com rótulo fosco premium dourado",
        },
        {
          name: "BOPP Perolado",
          description: "Iridescência nacarada que diferencia cosméticos e higiene premium.",
          image: "/assets/rotulos/rotulo_bopp_perolado_produto.jpg",
          imageAlt: "Frasco de xampu com rótulo perolado iridescente",
        },
      ],
    },
    features: {
      title: "Linha completa",
      items: [
        {
          title: "Etiquetas térmicas",
          description: "Códigos de barras, QR codes e etiquetas logísticas com impressão nítida e adesivo confiável.",
          image: "/assets/rotulos/rotulo_termico_etiqueta.jpg",
        },
        {
          title: "Lacres de segurança",
          description: "Lacres termoencolhíveis que garantem inviolabilidade e confiança no ponto de venda.",
          image: "/assets/rotulos/rotulo_lacre_produto.jpg",
        },
        {
          title: "Produção em escala",
          description: "Bobinas impressas em flexografia e offset de alta definição, com controle de cor rigoroso.",
          image: "/assets/rotulos/bobina_rotulos_fabrica.jpg",
        },
      ],
    },
    applications: ["Alimentos", "Bebidas", "Cosméticos", "Limpeza", "Suplementos", "Laticínios"],
    faq: [
      {
        question: "Qual a quantidade mínima de pedido?",
        answer:
          "Depende do material e do fornecedor representado. Trabalhamos com tiragens acessíveis para MPMEs — fale com nosso especialista para um orçamento sob medida.",
      },
      {
        question: "BOPP ou papel: qual escolher?",
        answer:
          "BOPP resiste a umidade, gordura e atrito — ideal para bebidas, alimentos e produtos refrigerados. Papel é indicado para aplicações secas e rústicas. Orientamos tecnicamente a escolha em cada caso.",
      },
      {
        question: "Vocês ajudam no design do rótulo?",
        answer:
          "Orientamos os requisitos técnicos da arte (sangria, faca, cores especiais) e conectamos você a parceiros de design quando necessário.",
      },
      {
        question: "Qual o prazo médio de produção?",
        answer:
          "Varia por material e acabamento, tipicamente entre 10 e 20 dias úteis após aprovação da arte. Acompanhamos cada pedido junto à indústria.",
      },
    ],
    related: ["rotulos-bopp", "rotulos-sleeve", "acabamentos"],
  },
  {
    slug: "rotulos-bopp",
    name: "Rótulos BOPP",
    badge: "RÓTULOS E ETIQUETAS",
    heroTitle: "Rótulos BOPP — identificação que vende",
    heroSubtitle: "O filme mais versátil do mercado: branco, transparente, metalizado, fosco e perolado.",
    heroImage: "/assets/rotulos/hero_rotulos.jpg",
    intro:
      "O BOPP (polipropileno biorientado) combina resistência mecânica, estabilidade dimensional e impressão de alta definição. É o material número 1 em rótulos autoadesivos no Brasil — e representamos quem o produz com excelência.",
    materials: {
      title: "As cinco faces do BOPP",
      items: [
        {
          name: "BOPP Branco",
          description: "Base opaca que faz as cores da impressão saltarem. Uso geral em alimentos e limpeza.",
          image: "/assets/rotulos/rotulo_bopp_branco_produto.jpg",
          imageAlt: "Frasco PEAD branco com rótulo BOPP branco",
        },
        {
          name: "BOPP Transparente",
          description: "No label look para embalagens que mostram o produto.",
          image: "/assets/rotulos/rotulo_bopp_transparente_produto.jpg",
          imageAlt: "Garrafa isotônica com rótulo transparente",
        },
        {
          name: "BOPP Metalizado",
          description: "Reflexo metálico premium para destacar marcas na gôndola.",
          image: "/assets/rotulos/rotulo_bopp_metalizado_produto.jpg",
          imageAlt: "Sérum facial com rótulo metalizado",
        },
        {
          name: "BOPP Fosco",
          description: "Elegância matte para linhas gourmet e premium.",
          image: "/assets/rotulos/rotulo_bopp_fosco_produto.jpg",
          imageAlt: "Garrafa de azeite premium com rótulo fosco",
        },
        {
          name: "BOPP Perolado",
          description: "Brilho madrepérola para cosméticos diferenciados.",
          image: "/assets/rotulos/rotulo_bopp_perolado_produto.jpg",
          imageAlt: "Frasco de condicionador com rótulo perolado",
        },
      ],
    },
    features: {
      title: "Por que BOPP",
      items: [
        {
          title: "Resistência real",
          description: "Suporta umidade, gordura, atrito e refrigeração sem descolar nem desbotar.",
        },
        {
          title: "Impressão em alta definição",
          description: "Flexografia UV e offset com ganho de ponto controlado e cores vibrantes.",
        },
        {
          title: "Custo-benefício",
          description: "Material acessível em escala, com desperdício mínimo na aplicação automática.",
        },
      ],
    },
    applications: ["Bebidas", "Alimentos", "Limpeza", "Cosméticos", "Suplementos"],
    faq: [
      {
        question: "Qual gramatura de BOPP usar?",
        answer:
          "Rotulagem automática de alta velocidade normalmente usa filmes de 50 a 60 micra. Aplicação manual aceita faixas mais amplas. Indicamos a especificação certa para sua rotuladora.",
      },
      {
        question: "O BOPP aceita hot stamping e verniz?",
        answer:
          "Sim. BOPP aceita hot stamping, verniz UV total ou localizado, cold foil e laminação — os acabamentos que elevam a percepção de valor.",
      },
      {
        question: "Serve para produtos refrigerados?",
        answer:
          "Sim, com o adesivo correto. Existem adesivos específicos para superfícies úmidas e baixas temperaturas — validamos a combinação antes da produção.",
      },
    ],
    related: ["rotulos-etiquetas", "rotulos-sleeve", "acabamentos"],
  },
  {
    slug: "rotulos-sleeve",
    name: "Rótulos Sleeve",
    badge: "RÓTULOS TERMOENCOLHÍVEIS",
    heroTitle: "Sleeve 360° — sua marca por inteiro",
    heroSubtitle: "Rótulos termoencolhíveis que abraçam a embalagem do gargalo à base.",
    heroImage: "/assets/rotulos-sleeve/hero_sleeve.jpg",
    intro:
      "O sleeve transforma toda a superfície da embalagem em área de comunicação. Encolhe com calor e adere perfeitamente a qualquer formato — garrafas, potes, latas e frascos com curvas impossíveis para rótulos convencionais.",
    materials: {
      title: "Aplicações do sleeve",
      items: [
        {
          name: "Garrafas 360°",
          description: "Cobertura total com design de impacto para bebidas e energéticos.",
          image: "/assets/rotulos-sleeve/sleeve_garrafa_360.jpg",
          imageAlt: "Garrafa de energético com sleeve azul neon cobrindo 100% da superfície",
        },
        {
          name: "Linhas multissabor",
          description: "Variação de cor por sabor mantendo a identidade da linha.",
          image: "/assets/rotulos-sleeve/sleeve_garrafa_multiflavors.jpg",
          imageAlt: "Quatro garrafas com sleeves de sabores em cores vibrantes",
        },
        {
          name: "Cosméticos",
          description: "Acabamento premium contínuo em frascos com curvas.",
          image: "/assets/rotulos-sleeve/sleeve_frasco_cosmetico.jpg",
          imageAlt: "Frasco de xampu com sleeve dourado e branco",
        },
        {
          name: "Latas",
          description: "Personalização de latas sem impressão direta, em tiragens flexíveis.",
          image: "/assets/rotulos-sleeve/sleeve_lata.jpg",
          imageAlt: "Lata de alumínio com sleeve vermelho vibrante",
        },
      ],
    },
    features: {
      title: "Vantagens técnicas",
      items: [
        {
          title: "Formato livre",
          description: "Adere a qualquer geometria — curvas, relevos e gargalos.",
        },
        {
          title: "Lacre integrado",
          description: "O próprio sleeve pode selar a tampa, unindo rótulo e inviolabilidade.",
          image: "/assets/rotulos-sleeve/sleeve_processo_aplicacao.jpg",
        },
        {
          title: "Impressão interna",
          description: "A tinta fica protegida entre o filme e a embalagem: zero desgaste no transporte.",
        },
      ],
    },
    applications: ["Bebidas", "Laticínios", "Cosméticos", "Suplementos", "Alimentos"],
    faq: [
      {
        question: "Sleeve funciona em qualquer embalagem?",
        answer:
          "Praticamente. PET, PEAD, vidro e alumínio aceitam sleeve. O filme (PVC, PETG ou OPS) é escolhido conforme o percentual de encolhimento que o formato exige.",
      },
      {
        question: "Preciso de máquina especial para aplicar?",
        answer:
          "A aplicação usa túnel de encolhimento (vapor ou ar quente). Para volumes menores existem soluções semiautomáticas — orientamos o setup ideal.",
      },
      {
        question: "Qual a diferença entre PVC e PETG?",
        answer:
          "PVC tem custo menor e encolhimento de até 60%. PETG alcança 75%+, tem brilho superior e é mais aceito em programas de reciclagem.",
      },
    ],
    related: ["rotulos-etiquetas", "rotulos-bopp", "garrafas-pet"],
  },
  {
    slug: "embalagens-rigidas",
    name: "Embalagens Rígidas",
    badge: "EMBALAGENS RÍGIDAS",
    heroTitle: "Presença e proteção em cada prateleira",
    heroSubtitle: "Garrafas PET, frascos PEAD, potes e bombonas para todos os segmentos.",
    heroImage: "/assets/embalagens-rigidas/hero_rigidas.jpg",
    intro:
      "A embalagem rígida define o formato do seu produto no mundo. Representamos sopradores e injetores com engenharia de qualidade — do frasco cosmético de parede fina à bombona química de 20 litros.",
    materials: {
      title: "Linha completa",
      items: [
        {
          name: "Garrafas PET",
          description: "Transparência, leveza e formatos sob medida para bebidas e alimentos.",
          image: "/assets/embalagens-rigidas/garrafa_pet_transparente_linha.jpg",
          imageAlt: "Garrafa PET transparente com retroiluminação",
        },
        {
          name: "Frascos PEAD",
          description: "Opacos e resistentes a químicos — limpeza, cosméticos e farma.",
          image: "/assets/embalagens-rigidas/frasco_pead_limpeza.jpg",
          imageAlt: "Frasco PEAD branco com spray trigger azul",
        },
        {
          name: "Potes",
          description: "Suplementos, alimentos e cosméticos com tampa rosca ou flip.",
          image: "/assets/embalagens-rigidas/pote_suplemento_rigido.jpg",
          imageAlt: "Pote branco de suplemento com tampa preta",
        },
        {
          name: "Bombonas e galões",
          description: "Linha industrial robusta para químicos e agroindústria.",
          image: "/assets/embalagens-rigidas/bombona_galao_industrial.jpg",
          imageAlt: "Bombona industrial azul de 20 litros",
        },
      ],
    },
    features: {
      title: "Engenharia de embalagem",
      items: [
        {
          title: "Desenvolvimento de molde",
          description: "Formato exclusivo para sua marca, com viabilidade técnica validada em conjunto.",
          image: "/assets/embalagens-rigidas/linha_envase_industrial.jpg",
        },
        {
          title: "Compatibilidade de envase",
          description: "Especificações alinhadas à sua linha: boca, rosca, peso e tolerâncias.",
          image: "/assets/embalagens-rigidas/garrafa_pet_suco_rotulada.jpg",
        },
        {
          title: "Cosmético e farma",
          description: "Acabamentos finos, paredes uniformes e fechos precisos.",
          image: "/assets/embalagens-rigidas/frasco_pead_cosmetico.jpg",
        },
      ],
    },
    applications: ["Bebidas", "Limpeza", "Cosméticos", "Suplementos", "Agroindústria", "Química"],
    faq: [
      {
        question: "PET ou PEAD: qual material escolher?",
        answer:
          "PET oferece transparência e brilho — ideal para mostrar o produto. PEAD é opaco, mais resistente a químicos e a impactos. A escolha depende do conteúdo, da estética e do custo-alvo.",
      },
      {
        question: "Vocês desenvolvem formato exclusivo?",
        answer:
          "Sim. Conectamos sua marca a fabricantes com ferramentaria própria para desenvolver moldes exclusivos, incluindo estudo de peso, ergonomia e paletização.",
      },
      {
        question: "Existe opção com resina reciclada?",
        answer:
          "Sim — PET reciclado (rPET) grau alimentício e PEAD PCR estão disponíveis em vários fornecedores representados.",
      },
    ],
    related: ["garrafas-pet", "frascos-pead", "rotulos-etiquetas"],
  },
  {
    slug: "garrafas-pet",
    name: "Garrafas PET",
    badge: "EMBALAGENS RÍGIDAS",
    heroTitle: "Garrafas PET sob medida para sua bebida",
    heroSubtitle: "Transparência que vende, leveza que economiza, formatos que diferenciam.",
    heroImage: "/assets/embalagens-rigidas/hero_rigidas.jpg",
    intro:
      "Do envase artesanal à linha automática de alta velocidade: garrafas PET em todos os volumes, bocais e gramaturas, com preformas de qualidade e consistência dimensional garantida.",
    materials: {
      title: "Opções da linha",
      items: [
        {
          name: "Linha bebidas",
          description: "200ml a 2L para água, sucos, refrigerantes e isotônicos.",
          image: "/assets/embalagens-rigidas/garrafa_pet_transparente_linha.jpg",
          imageAlt: "Garrafa PET transparente premium com nervuras visíveis",
        },
        {
          name: "Com produto final",
          description: "O PET valoriza a cor natural da bebida — o produto é o rótulo.",
          image: "/assets/embalagens-rigidas/garrafa_pet_suco_rotulada.jpg",
          imageAlt: "Garrafa PET com suco de laranja vibrante e rótulo colorido",
        },
        {
          name: "Linha envase",
          description: "Especificações compatíveis com enchedoras automáticas.",
          image: "/assets/embalagens-rigidas/linha_envase_industrial.jpg",
          imageAlt: "Linha de envase industrial com garrafas PET em esteira",
        },
      ],
    },
    features: {
      title: "Diferenciais",
      items: [
        {
          title: "Gramatura otimizada",
          description: "Peso mínimo com resistência máxima: economia real em resina e frete.",
        },
        {
          title: "Bocais padronizados",
          description: "PCO 1810/1881 e bocas especiais compatíveis com tampas do mercado.",
        },
        {
          title: "rPET disponível",
          description: "Conteúdo reciclado grau alimentício para metas de sustentabilidade.",
        },
      ],
    },
    applications: ["Bebidas", "Alimentos", "Limpeza", "Cosméticos"],
    faq: [
      {
        question: "Qual o volume mínimo de compra?",
        answer:
          "Varia por fornecedor e formato. Garrafas de linha (catálogo) têm mínimos menores; formatos exclusivos exigem escala para amortizar o molde.",
      },
      {
        question: "PET aguenta envase a quente?",
        answer:
          "O PET convencional não. Para hot fill existem garrafas heat set específicas — indicamos o fornecedor certo para sucos pasteurizados.",
      },
      {
        question: "Vocês fornecem as tampas também?",
        answer: "Sim, conectamos você a fabricantes de tampas compatíveis com o bocal escolhido.",
      },
    ],
    related: ["embalagens-rigidas", "rotulos-sleeve", "rotulos-bopp"],
  },
  {
    slug: "frascos-pead",
    name: "Frascos PEAD",
    badge: "EMBALAGENS RÍGIDAS",
    heroTitle: "Frascos PEAD — resistência com acabamento",
    heroSubtitle: "Limpeza, cosméticos e químicos em frascos opacos de alta qualidade.",
    heroImage: "/assets/embalagens-rigidas/hero_rigidas.jpg",
    intro:
      "O PEAD é o cavalo de batalha das embalagens: resiste a químicos agressivos, impactos e empilhamento. Representamos sopradores com paredes uniformes, ombros firmes e roscas precisas.",
    materials: {
      title: "Linhas disponíveis",
      items: [
        {
          name: "Linha limpeza",
          description: "Frascos com válvulas spray, push-pull e flip-top para o dia a dia.",
          image: "/assets/embalagens-rigidas/frasco_pead_limpeza.jpg",
          imageAlt: "Frasco PEAD branco com spray trigger",
        },
        {
          name: "Linha cosmética",
          description: "Superfícies suaves e cores personalizadas para o varejo premium.",
          image: "/assets/embalagens-rigidas/frasco_pead_cosmetico.jpg",
          imageAlt: "Frasco PEAD bege de loção com tampa flip-top",
        },
        {
          name: "Linha industrial",
          description: "Bombonas e galões com certificação para transporte de químicos.",
          image: "/assets/embalagens-rigidas/bombona_galao_industrial.jpg",
          imageAlt: "Bombona PEAD azul industrial com alça",
        },
      ],
    },
    features: {
      title: "Por que PEAD",
      items: [
        {
          title: "Barreira química",
          description: "Compatível com alvejantes, solventes suaves, ácidos e álcalis do dia a dia.",
        },
        {
          title: "Cor no corpo",
          description: "Pigmentação na resina: cor uniforme que não desbota nem descasca.",
        },
        {
          title: "Parede calibrada",
          description: "Espessura uniforme que evita deformação no empilhamento e no aperto.",
        },
      ],
    },
    applications: ["Limpeza", "Cosméticos", "Química", "Agroindústria", "Farma"],
    faq: [
      {
        question: "PEAD aceita rótulo autoadesivo?",
        answer:
          "Sim. Para melhor ancoragem, o frasco pode receber tratamento corona na área de rotulagem — especificação que alinhamos com o fabricante.",
      },
      {
        question: "Existem frascos com trava de segurança infantil?",
        answer: "Sim, linhas com tampa child-proof para químicos domésticos e farmacêuticos.",
      },
      {
        question: "Qual capacidade máxima?",
        answer: "De 30ml a bombonas de 50 litros, conforme a linha do fabricante representado.",
      },
    ],
    related: ["embalagens-rigidas", "garrafas-pet", "rotulos-bopp"],
  },
  {
    slug: "embalagens-flexiveis",
    name: "Embalagens Flexíveis",
    badge: "EMBALAGENS FLEXÍVEIS",
    heroTitle: "Flexíveis que conquistam a gôndola",
    heroSubtitle: "Stand up pouches, sachês e flow pack com impressão vibrante e barreira técnica.",
    heroImage: "/assets/embalagens-flexiveis/hero_flexiveis.jpg",
    intro:
      "A embalagem flexível une menor custo logístico, shelf appeal e conveniência: zíper, válvula, janela e bico dosador. Representamos convertedores com laminação de alta barreira e impressão flexográfica HD.",
    materials: {
      title: "Formatos disponíveis",
      items: [
        {
          name: "Stand up pouch café",
          description: "Com válvula desgaseificadora e zíper — padrão do café especial.",
          image: "/assets/embalagens-flexiveis/pouch_cafe_premium.jpg",
          imageAlt: "Pouch de café premium preto e dourado com válvula",
        },
        {
          name: "Pouch pet food",
          description: "Laminados resistentes com impressão vibrante e zíper reforçado.",
          image: "/assets/embalagens-flexiveis/pouch_petfood.jpg",
          imageAlt: "Pouch de ração premium colorido",
        },
        {
          name: "Pouch com janela",
          description: "O consumidor vê o produto: confiança que converte em venda.",
          image: "/assets/embalagens-flexiveis/pouch_snack_transparente.jpg",
          imageAlt: "Pouch de snack com janela transparente mostrando castanhas",
        },
        {
          name: "Sachês",
          description: "Doses individuais para condimentos, cosméticos e amostras.",
          image: "/assets/embalagens-flexiveis/sache_molho_linha.jpg",
          imageAlt: "Quatro sachês de condimentos coloridos",
        },
        {
          name: "Flow pack",
          description: "Velocidade de empacotamento para biscoitos, barras e padaria.",
          image: "/assets/embalagens-flexiveis/flow_pack_biscoito.jpg",
          imageAlt: "Embalagem flow pack de cookies",
        },
        {
          name: "Refis e bico dosador",
          description: "Menos plástico por dose: a opção sustentável que reduz custo.",
          image: "/assets/embalagens-flexiveis/refil_detergente.jpg",
          imageAlt: "Refil pouch de detergente com bico dosador",
        },
      ],
    },
    features: {
      title: "Tecnologia de conversão",
      items: [
        {
          title: "Laminação de alta barreira",
          description: "Estruturas PET/AL/PE e BOPP metalizado que protegem aroma, gordura e umidade.",
          image: "/assets/embalagens-flexiveis/bobina_laminada_macro.jpg",
        },
        {
          title: "Impressão 6-8 cores",
          description:
            "Flexografia HD com cores vivas e detalhes finos — de 6 a 8 cores, conforme o material.",
          image: "/assets/embalagens-flexiveis/impressao_flexo_hd.jpg",
        },
        {
          title: "Acessórios funcionais",
          description: "Zíper, válvula, bico, alça e laser score de abertura fácil.",
          image: "/assets/embalagens-flexiveis/acessorios_funcionais.jpg",
        },
      ],
    },
    applications: ["Alimentos", "Pet Food", "Cosméticos", "Limpeza", "Suplementos", "Agroindústria"],
    faq: [
      {
        question: "Qual estrutura de laminado meu produto precisa?",
        answer:
          "Depende da sensibilidade: café exige barreira a oxigênio e válvula; snacks pedem barreira a umidade; produtos gordurosos, resistência química. Especificamos a estrutura exata com o convertedor.",
      },
      {
        question: "Pouch fica em pé sozinho?",
        answer:
          "Sim — o fundo sanfonado (doypack) sustenta a embalagem cheia, transformando qualquer prateleira em vitrine.",
      },
      {
        question: "Qual a tiragem mínima de impressão?",
        answer:
          "A flexografia atende bem tiragens médias e grandes; a impressão digital cobre tiragens menores. Encontramos o processo certo para o seu volume.",
      },
    ],
    related: ["filmes-tecnicos", "sacos-sacolas", "acabamentos"],
  },
  {
    slug: "filmes-tecnicos",
    name: "Filmes Técnicos",
    badge: "FILMES TÉCNICOS",
    heroTitle: "Filmes técnicos de alta performance",
    heroSubtitle: "Laminados, coextrusados e metalizados que protegem o que sua indústria produz.",
    heroImage: "/assets/filmes-tecnicos/hero_filmes.jpg",
    intro:
      "Cada produto exige uma barreira específica contra oxigênio, umidade, luz e gordura. Representamos fabricantes de filmes com engenharia de camadas — do PEBD para leite ao laminado trilaminado de café.",
    video: {
      src: "/assets/videos/filmes_tecnicos_camadas.mp4",
      poster: "/assets/filmes-tecnicos/camadas_filme_diagrama.jpg",
      title: "A engenharia de camadas em movimento",
      description:
        "Impressão, barreira e selagem: veja como as camadas de um filme técnico trabalham juntas para proteger o seu produto.",
    },
    materials: {
      title: "Aplicações críticas",
      items: [
        {
          name: "Laticínios",
          description: "Filmes PEBD para leite e derivados com selagem confiável.",
          image: "/assets/filmes-tecnicos/filme_leite_polietileno.jpg",
          imageAlt: "Embalagem de leite em filme polietileno branco",
        },
        {
          name: "Queijos a vácuo",
          description: "Filmes PET/PE de alta transparência e aderência total.",
          image: "/assets/filmes-tecnicos/filme_queijo_vacuo.jpg",
          imageAlt: "Queijo mussarela embalado a vácuo",
        },
        {
          name: "Frigoríficos",
          description: "Stretch e termoencolhíveis para carnes com apresentação impecável.",
          image: "/assets/filmes-tecnicos/filme_carne_frigorifico.jpg",
          imageAlt: "Bandeja de carne com filme stretch transparente",
        },
        {
          name: "Café e alta barreira",
          description: "Estruturas metalizadas que preservam aroma por meses.",
          image: "/assets/filmes-tecnicos/filme_cafe_barreira.jpg",
          imageAlt: "Embalagem de café mostrando laminado metálico interno",
        },
      ],
    },
    features: {
      title: "Engenharia de camadas",
      items: [
        {
          title: "Estrutura sob medida",
          description: "Impressão + barreira + selagem: cada camada com função definida.",
          image: "/assets/filmes-tecnicos/camadas_filme_diagrama.jpg",
        },
        {
          title: "Escala industrial",
          description: "Bobinas de grande porte com rastreabilidade e laudos técnicos.",
          image: "/assets/filmes-tecnicos/bobina_grande_metalizada.jpg",
        },
        {
          title: "Compatibilidade de máquina",
          description: "COF, espessura e tratamento ajustados à sua empacotadora.",
          image: "/assets/filmes-tecnicos/compatibilidade_maquina.jpg",
        },
      ],
    },
    applications: ["Laticínios", "Frigoríficos", "Alimentos", "Café", "Agroindústria"],
    faq: [
      {
        question: "O que é um filme coextrusado?",
        answer:
          "É um filme produzido com múltiplas camadas de resinas diferentes numa única extrusão — combinando selagem, resistência mecânica e barreira num material só.",
      },
      {
        question: "Como especificar a barreira certa?",
        answer:
          "Analisamos o produto (sensibilidade a oxigênio, umidade, luz e gordura) e a vida de prateleira desejada, e traduzimos isso em OTR/WVTR — as taxas de permeação da estrutura.",
      },
      {
        question: "Fornecem filmes impressos?",
        answer: "Sim, impressos em flexografia HD, prontos para sua linha de envase.",
      },
    ],
    related: ["embalagens-flexiveis", "sacos-sacolas", "rotulos-etiquetas"],
  },
  {
    slug: "sacos-sacolas",
    name: "Sacos e Sacolas",
    badge: "SACOS E SACOLAS",
    heroTitle: "Sacos e sacolas para varejo e indústria",
    heroSubtitle: "PP cristal, PEBD e linha industrial pesada — lisos ou personalizados.",
    heroImage: "/assets/sacos-sacolas/hero_sacos.jpg",
    intro:
      "Do saco PP cristal que valoriza o pão da padaria à sacaria de 25kg da agroindústria: representamos extrusores e convertedores com qualidade de solda, transparência e impressão personalizada.",
    materials: {
      title: "Linha completa",
      items: [
        {
          name: "PP para padaria",
          description: "Cristal transparente que mostra o produto fresquinho.",
          image: "/assets/sacos-sacolas/saco_pp_padaria.jpg",
          imageAlt: "Saco PP transparente com pão francês",
        },
        {
          name: "PP para vestuário",
          description: "Com aba adesiva e furo para cabide — padrão do e-commerce de moda.",
          image: "/assets/sacos-sacolas/saco_pp_vestuario.jpg",
          imageAlt: "Saco PP com aba adesiva contendo camiseta dobrada",
        },
        {
          name: "Sacolas personalizadas",
          description: "Sua marca circulando pela cidade em sacolas de PDV.",
          image: "/assets/sacos-sacolas/sacola_personalizada_varejo.jpg",
          imageAlt: "Sacola branca de varejo com impressão colorida",
        },
        {
          name: "Sacaria industrial",
          description: "PP tecido de 25kg+ para ração, grãos e insumos.",
          image: "/assets/sacos-sacolas/saco_industrial_pp_tiss.jpg",
          imageAlt: "Saco de polipropileno tecido para produto agrícola",
        },
      ],
    },
    features: {
      title: "Diferenciais",
      items: [
        {
          title: "Solda confiável",
          description: "Fundo e laterais que não abrem no uso — testados em carga real.",
        },
        {
          title: "Impressão até 6 cores",
          description: "Flexografia com sua marca, código de barras e informações legais.",
        },
        {
          title: "Medidas sob encomenda",
          description: "Largura, altura, sanfona e espessura exatas para seu produto.",
        },
      ],
    },
    applications: ["Padarias", "Vestuário", "Varejo", "Agroindústria", "Indústria Geral"],
    faq: [
      {
        question: "PP ou PEBD: qual escolher?",
        answer:
          "PP é mais cristalino e rígido — perfeito para presentear e exibir. PEBD é mais macio e resistente ao rasgo — ideal para peso e uso geral.",
      },
      {
        question: "Fazem sacolas biodegradáveis?",
        answer:
          "Trabalhamos com opções oxi-biodegradáveis e de conteúdo reciclado, conforme a legislação do seu município.",
      },
      {
        question: "Qual o mínimo para sacola personalizada?",
        answer: "Depende do número de cores e tamanho. Consulte-nos com sua arte para orçamento rápido.",
      },
    ],
    related: ["embalagens-flexiveis", "filmes-tecnicos", "rotulos-etiquetas"],
  },
  {
    slug: "acabamentos",
    name: "Acabamentos Especiais",
    badge: "ACABAMENTOS ESPECIAIS",
    heroTitle: "Acabamentos que elevam a percepção de valor",
    heroSubtitle: "Hot stamping, verniz localizado, cold foil, soft touch e relevo.",
    heroImage: "/assets/acabamentos/hero_acabamentos.jpg",
    intro:
      "O acabamento é o que separa um rótulo comum de um rótulo que o consumidor quer tocar. Metais, texturas e contrastes de brilho que transformam a embalagem em experiência premium.",
    materials: {
      title: "Técnicas disponíveis",
      items: [
        {
          name: "Hot Stamping",
          description: "Folha metálica dourada ou prateada aplicada com pressão e calor.",
          image: "/assets/rotulos/hot_stamping_detalhe.jpg",
          imageAlt: "Detalhe macro de hot stamping dourado em rótulo",
        },
        {
          name: "Verniz Localizado",
          description: "Contraste brilho/fosco que cria profundidade tátil no design.",
          image: "/assets/rotulos/verniz_localizado_detalhe.jpg",
          imageAlt: "Rótulo com verniz UV localizado criando relevo",
        },
        {
          name: "Cold Foil",
          description: "Metalização iridescente que muda de cor conforme o ângulo da luz.",
          image: "/assets/rotulos/cold_foil_detalhe.jpg",
          imageAlt: "Elemento gráfico em cold foil holográfico",
        },
        {
          name: "Soft Touch",
          description: "Laminação aveludada que convida ao toque.",
          image: "/assets/acabamentos/soft_touch_textura.jpg",
          imageAlt: "Textura soft touch aveludada em embalagem",
        },
        {
          name: "Relevo (Embossing)",
          description: "Elementos em alto relevo que dão dimensão física à marca.",
          image: "/assets/acabamentos/embossing_relevo.jpg",
          imageAlt: "Detalhe de relevo seco em rótulo premium",
        },
      ],
    },
    features: {
      title: "O efeito combinado",
      items: [
        {
          title: "Técnicas combinadas",
          description: "Hot stamping + verniz + relevo + soft touch no mesmo rótulo: o padrão dos vinhos e gins premium.",
          image: "/assets/acabamentos/rotulo_premium_final.jpg",
        },
        {
          title: "ROI do acabamento",
          description: "Percepção de valor maior sustenta preço maior — o acabamento se paga.",
          image: "/assets/acabamentos/roi_acabamento.jpg",
        },
        {
          title: "Orientação técnica",
          description: "Nem toda arte aproveita bem cada técnica; orientamos onde investir.",
          image: "/assets/acabamentos/orientacao_tecnica.jpg",
        },
      ],
    },
    applications: ["Bebidas", "Cosméticos", "Alimentos", "Suplementos"],
    faq: [
      {
        question: "Acabamento encarece muito o rótulo?",
        answer:
          "O custo adicional varia por técnica e área aplicada. Em produtos premium, o aumento de percepção de valor supera o custo — ajudamos a calcular o equilíbrio.",
      },
      {
        question: "Posso combinar várias técnicas?",
        answer:
          "Sim — a combinação é o que cria o efeito de luxo. A ordem de aplicação importa e é definida tecnicamente na pré-impressão.",
      },
      {
        question: "Funciona em BOPP e papel?",
        answer: "Sim, com ajustes de processo para cada substrato. Validamos amostras antes da tiragem.",
      },
    ],
    related: ["rotulos-etiquetas", "rotulos-bopp", "embalagens-flexiveis"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
