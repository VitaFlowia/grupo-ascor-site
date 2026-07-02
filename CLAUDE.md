# CLAUDE.md — Grupo ASCOR Site

## Identidade do Projeto
Site institucional e comercial premium para o Grupo ASCOR — Consultoria e Representações.
Empresa fundada em 2004, atuação no Nordeste do Brasil.
Segmento: representação de rótulos, embalagens e consultoria para indústrias.

## Conceito Central
"Eu quero essa empresa!" — esse é o efeito que o site deve causar em menos de 3 segundos.

## Stack
Next.js 15 · React 19 · TypeScript · Tailwind CSS 3.4 · GSAP · Framer Motion · Lenis

## Design System
Consultar: `.claude/design-systems/premium-industrial.md`
Paleta principal: Carbon Steel (#121212) + Tech Blue (#0356FF) + Silver (#C8C6C5)
CRÍTICO: Imagens de produto sempre sobre fundo escuro para máximo contraste.
CRÍTICO: iOS Liquid Glass em todos os botões CTA e navbar.

## Skills Disponíveis
Ver: `.claude/skills/` — usar /nome-da-skill para invocar.

Skills prioritárias para este projeto:
- /antigravity-design-expert → UI/UX premium e glassmorphism
- /react-best-practices → código React/Next.js
- /web-design-guidelines → revisão de UI
- /deploy-to-vercel → deploy

## Arquitetura de Agentes
Ver: `.claude/AGENTS.md` para lista completa de agentes e responsabilidades.
Agentes invocáveis em `.claude/agents/`: arquiteto, design-guru, hero-artisan, glass-smith, motion-wizard, products-weaver, content-builder, conversion-master, seo-guardian, deploy-commander, qa-sentinel.

## Regras de Trabalho
1. SEMPRE usar design tokens do tailwind.config.ts (nunca cores hardcoded)
2. NUNCA animar width/height/top/left (apenas transform e opacity)
3. SEMPRE testar mobile antes de marcar como concluído
4. Glass effects OBRIGATÓRIOS em: navbar ao scroll, botões CTA, formulário
5. Imagens de produto: sempre sobre fundo dark, sem filtros que apaguem cor
6. Cada PR deve passar no Lighthouse ≥ 90
7. Assets em `public/assets/` (94 imagens prontas + 1 vídeo). Vídeos adicionais chegarão depois em `public/assets/videos/` — componentes de vídeo devem ter fallback de imagem.

## Estrutura de Conteúdo
- PRD completo: `C:\Grupo_ASCOR\PRD_MEGA_ROBUSTO_Grupo_ASCOR.md`
- Guia de mídia: `C:\Grupo_ASCOR\GUIA_CONTEUDO_MIDIA_Grupo_ASCOR.md`
- Protótipos HTML de referência: `C:\Grupo_ASCOR\HTML\`

## Contato de Conversão
WhatsApp: definido em NEXT_PUBLIC_WHATSAPP_NUMBER (.env.local — preencher)
Email: definido em CONTACT_EMAIL (.env.local — preencher)

## Comandos
- `npm run dev` — dev server (porta 3000)
- `npm run build` — build de produção (deve passar sem erros antes de qualquer entrega)
- `npm run lint` — ESLint
