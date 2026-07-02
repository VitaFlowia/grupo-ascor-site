# PROGRESS.md — Site Grupo ASCOR

> Log do MAESTRO (orquestrador). Última atualização: 2026-07-02 (manhã).

## Rodada 2 (madrugada/manhã) — ajustes solicitados pelo cliente
- ✅ Indicador do Next.js removido (`devIndicators: false` — **reinicie seu `npm run dev` para aplicar**) + ícone ASCOR como favicon (src/app/icon.png)
- ✅ Fundadores corrigidos: Luizinho Pires (pai, foto fundador_1) e Júnior Pires (filho, foto fundador_2), bios pai-e-filho
- ✅ Novo mapa real do Nordeste integrado (SVG do cliente → src/lib/nordeste-map-data.ts): estados sempre visíveis, hover pinta o estado de AZUL, rota azul "viva" com pulsos de luz percorrendo MA→BA em loop + pontos das capitais com glow
- ✅ Supabase preparado SÓ PARA LEADS (não vídeos): API grava em `public.leads` quando SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY existirem no .env.local; SQL da tabela em `supabase/leads.sql`
- ✅ GA4 + Meta Pixel prontos (componente Analytics) — ativam sozinhos quando os IDs entrarem no .env.local
- ✅ Componente VideoShowcase (vídeo com fallback de imagem + autoplay só quando visível) já integrado na página de Rótulos com rotulos_processo.mp4; os próximos vídeos é só dropar em public/assets/videos/ e referenciar no campo `video` de cada produto em src/lib/products.ts

## Status geral: ✅ SITE COMPLETO E FUNCIONAL (build de produção passando)

## Waves executadas

### ✅ Wave 0 — Esquadrão
- 23 skills instaladas em `.claude/skills/` (antigravity + agent-skills, conforme PRD)
- 11 agentes criados em `.claude/agents/` (arquiteto, design-guru, hero-artisan, glass-smith, motion-wizard, products-weaver, content-builder, conversion-master, seo-guardian, deploy-commander, qa-sentinel)
- CLAUDE.md, AGENTS.md e design system (`.claude/design-systems/premium-industrial.md`) criados

### ✅ Wave 1 — Fundação (ARQUITETO)
- Next.js 15.5 + React 19 + TypeScript strict + Tailwind 3.4 com todos os design tokens do DESIGN.md
- glass.css completo (iOS Liquid Glass: navbar, botões, mega menu, form, WhatsApp, badge, tooltip + fallback @supports)
- lib/gsap.ts (registro só no browser — correção de bug de prerender), Lenis integrado ao ScrollTrigger

### ✅ Wave 2 — Componentes + Home (DESIGN GURU / HERO ARTISAN / GLASS SMITH / MOTION WIZARD)
- Componentes: GlassButton (magnético GSAP), SpotlightCard (spotlight + tilt 3D 8°), BentoCard, StatCard (count-up), SectionHeader, Accordion glass, Reveal, KineticText (manifesto scrub)
- Navbar transparente→glass a 80px + mega menu + drawer mobile glass
- Home: Hero aurora em camadas + authority strip + manifesto cinético + bento grid + jornada do cliente (linha azul scrub) + segmentos + mapa NE animado (SVG inline, pontos acendem, rota se desenha) + seção fabricantes + CTA final

### ✅ Wave 3 — Páginas internas (PRODUCTS WEAVER / CONTENT BUILDER / CONVERSION MASTER)
- 28 rotas geradas: home, /solucoes + 10 produtos (dados em src/lib/products.ts), /consultoria + 4 áreas (src/lib/consulting.ts), /sobre (timeline + fundadores), /segmentos, /casos, /contato, /representacao-nordeste, 404
- Formulário 4 steps glass → POST /api/contact (Zod) → abre WhatsApp com mensagem pré-formatada + e-mail via Resend (quando RESEND_API_KEY existir)
- WhatsApp flutuante glass verde com pulse em todas as páginas

### ✅ Wave 4 — SEO + QA (SEO GUARDIAN / QA SENTINEL / DEPLOY COMMANDER)
- Metadata única por página, OG images, JSON-LD (Organization, LocalBusiness, Product, FAQPage), sitemap.ts, robots.ts
- `npm run build` ✅ 28/28 páginas · `tsc --noEmit` ✅ · `npm run lint` ✅ (zero warnings)
- QA visual no browser: hero, glass, mobile (375px), menu mobile, contadores, reveals, mapa — todos aprovados
- Bug corrigido pelo QA: com prefers-reduced-motion o conteúdo do hero ficava invisível → agora aparece sem animação
- API testada: POST /api/contact retorna whatsappURL correta
- CI: .github/workflows/ci.yml (lint + tsc + build)

## ⚠️ Pendências para o usuário (decisões que só ele pode tomar)
1. **`.env.local`** — copiar de `.env.example` e preencher `NEXT_PUBLIC_WHATSAPP_NUMBER` (crítico para conversão), `CONTACT_EMAIL`, e IDs de GA4/Meta Pixel quando tiver
2. **Nomes/bios dos fundadores** em `src/app/sobre/page.tsx` — usei "Luiz Pires" e "Júnior Pires" com bios genéricas baseadas nas pastas de fotos; validar/ajustar
3. **Vídeos** — quando prontos, colocar em `public/assets/videos/`. Já existe `rotulos_processo.mp4`. Sugestão: usar como background do hero de /solucoes/rotulos-etiquetas (componente de vídeo com fallback de imagem é fácil de adicionar)
4. **Casos de sucesso** — os 6 casos em `/casos` são ilustrativos/anonimizados; substituir por casos reais com autorização dos clientes
5. **Deploy Vercel** — requer `vercel login` (interativo). Rodar: `npm i -g vercel && vercel` na pasta do projeto. CI já pronto
6. **Analytics** — GA4/Meta Pixel: os IDs entram no .env; a integração dos scripts ainda não foi adicionada (aguardando IDs)
7. **Domínio** — confirmar grupoascor.com.br e atualizar NEXT_PUBLIC_SITE_URL

## Como rodar
```bash
cd C:\Grupo_ASCOR\grupo-ascor-site
npm run dev    # http://localhost:3000
npm run build  # build de produção
```

## Decisões técnicas do MAESTRO (liberdade concedida pelo usuário)
- Páginas de produto/consultoria como rotas dinâmicas orientadas a dados (`[slug]` + products.ts/consulting.ts) em vez de 14 arquivos de página — mesmas URLs do PRD, muito menos código duplicado
- Sanity CMS adiado: conteúdo estático tipado em TS (sem credenciais Sanity disponíveis; migração futura é direta a partir dos arquivos de dados)
- React Three Fiber não usado: o hero usa imagem + aurora (LCP melhor); o PRD marcava 3D como opcional
- SplitText substituído por split manual de palavras (evita dependência de plugin pago/versão)
- Exit-intent popup NÃO implementado: prática agressiva de UX, conflita com o posicionamento premium — reverter se o usuário quiser
