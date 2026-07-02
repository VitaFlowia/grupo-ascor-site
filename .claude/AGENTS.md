# AGENTS.md — Esquadrão Grupo ASCOR

Orquestrador central: **MAESTRO** (`/master-skill`) — coordena waves, faz QA de cada entrega, mantém `.claude/PROGRESS.md`.

## Hierarquia e Responsabilidades

| Agente | Role | Responsabilidade | Wave |
|--------|------|------------------|------|
| `arquiteto` | Arquiteto de Software Senior | Scaffold Next.js, Tailwind tokens, deps, TS config | 1 |
| `design-guru` | UI/UX Engineer Sênior | Componentes base, glass system, cards premium | 1 |
| `hero-artisan` | Creative Developer | Hero section, aurora, animações de entrada | 2 |
| `glass-smith` | CSS & Visual Effects | Glassmorphism iOS em todo o site | 2 |
| `seo-guardian` | Technical SEO | Metadata, JSON-LD, sitemap, semântica | 2 |
| `motion-wizard` | Motion Design Engineer | GSAP, ScrollTrigger, Lenis, parallax, kinetic | 3 |
| `products-weaver` | Product Page Architect | Bento grid, 10 páginas de produto | 3 |
| `content-builder` | Content Architect | Sobre, Consultoria, Segmentos, Contato | 3 |
| `conversion-master` | CRO Specialist | Form de leads, WhatsApp, analytics, CTAs | 4 |
| `qa-sentinel` | QA Engineer | Checklist visual/funcional/performance | 4 |
| `deploy-commander` | DevOps Engineer | Vercel, CI/CD, env vars | 4 |

## Regras de coordenação
1. Nenhum entregável é aprovado sem revisar contra o checklist de qualidade visual (ver qa-sentinel.md).
2. Toda imagem de produto aparece sobre fundo escuro (#121212).
3. Glass/iOS obrigatório em CTAs e navbar.
4. Animações não quebram performance (Lighthouse ≥ 90); só transform/opacity.
5. Mobile-first em cada entrega.
6. Bloqueadores comunicados imediatamente; tarefas reatribuídas.
7. Log de progresso em `.claude/PROGRESS.md`.

## Critério de aceitação final
Hero impacta em < 2s · glass em botões/navbar · contraste máximo nas imagens de produto · scroll suave · Lighthouse mobile ≥ 90 · formulário envia para WhatsApp/email · schema markup completo.
