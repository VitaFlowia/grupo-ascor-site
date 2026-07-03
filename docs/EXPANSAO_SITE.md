# EXPANSÃO DO SITE GRUPO ASCOR — Estágio 2

> Roteiro de evolução pós-lançamento. Atualizado em 2026-07-02.

---

## ✅ Já entregue no lançamento (referência)

- Site completo (28 rotas) com design system industrial premium, glass iOS, GSAP/Lenis
- Formulário de 4 etapas → WhatsApp com mensagem pré-formatada + e-mail (Resend) + gravação de lead (Supabase)
- Painel de leads em `/admin` (senha via `ADMIN_PASSWORD`): listagem + status novo → em contato → proposta → ganho/perdido
- Notificação instantânea de lead no WhatsApp da equipe via **UAZAPI** (ativa ao preencher `UAZAPI_URL`, `UAZAPI_TOKEN`, `UAZAPI_NOTIFY_NUMBER`)
- 6 vídeos integrados (hero da home, jornada do cliente, rótulos, filmes técnicos, consultoria, representação NE)
- GA4 + Meta Pixel prontos (ativam ao preencher os IDs no `.env.local`)

---

## 🟦 CURTO PRAZO (0–30 dias)

| # | Item | O que é | Requisitos |
|---|------|---------|------------|
| 1 | **Ativar chaves de produção** | Preencher `.env.local`: WhatsApp, Resend, Supabase (rodar `supabase/leads.sql`), `ADMIN_PASSWORD`, UAZAPI, GA4/Pixel | Contas criadas pelo Júnior |
| 2 | **Deploy Vercel + domínio** | `vercel` na pasta do projeto, apontar grupoascor.com.br, SSL automático | Conta Vercel + acesso ao DNS |
| 3 | **Imagens pendentes** (nomes exatos abaixo) | 5 imagens de features que faltam nas páginas de produto | Geração IA (prompts na seção Anexo) |
| 4 | **Google Search Console + sitemap** | Cadastrar propriedade, enviar `/sitemap.xml`, monitorar indexação | Conta Google |
| 5 | **Google Business Profile** | Perfil da empresa no Google Maps/busca local | Dados da empresa + verificação |
| 6 | **Casos de sucesso reais** | Substituir os 6 casos ilustrativos de `/casos` por casos reais autorizados | Autorização dos clientes |
| 7 | **Teste de conversão ponta a ponta** | Lead real: form → WhatsApp → e-mail → Supabase → `/admin` → UAZAPI | Chaves do item 1 |

### Imagens pendentes (salvar com estes nomes exatos)
| Onde aparece | Arquivo |
|---|---|
| Embalagens Flexíveis → "Impressão 6-8 cores" | `public/assets/embalagens-flexiveis/impressao_flexo_hd.jpg` |
| Embalagens Flexíveis → "Acessórios funcionais" | `public/assets/embalagens-flexiveis/acessorios_funcionais.jpg` |
| Filmes Técnicos → "Compatibilidade de máquina" | `public/assets/filmes-tecnicos/compatibilidade_maquina.jpg` |
| Acabamentos → "ROI do acabamento" | `public/assets/acabamentos/roi_acabamento.jpg` |
| Acabamentos → "Orientação técnica" | `public/assets/acabamentos/orientacao_tecnica.jpg` |

Formato: JPG 90%, 1200×900px (4:3), fundo escuro (#121212) com produto/tema vibrante.
O site ignora a imagem se o arquivo não existir (sem imagem quebrada) e a exibe automaticamente ao salvar (basta rebuild em produção).

---

## 🟩 LONGO PRAZO

5. **Blog técnico (`/blog`)** — artigos tipo "BOPP fosco ou brilho?" para dominar o SEO de cauda longa no Nordeste. Estrutura sugerida: MDX no repositório (sem CMS no início), categoria por linha de produto, CTA de WhatsApp em cada artigo. *Esforço: médio.*

6. **Orçamento inteligente** — calculadora de estimativa por tipo de material/quantidade antes do formulário. Regras de faixas de preço mantidas em arquivo de dados editável; resultado vira lead qualificado no Supabase com o valor estimado. *Esforço: médio.*

7. **Depoimentos em vídeo** dos clientes nos casos de sucesso (quando tiver autorização). Usa o componente `VideoShowcase` já existente — basta gravar e soltar em `public/assets/videos/`. *Esforço: baixo (produção do vídeo à parte).*

8. **WhatsApp Business API com respostas automáticas** fora do horário comercial. Caminho recomendado: evoluir a integração UAZAPI já existente (chatbot de triagem: solução → segmento → transferir para humano). *Esforço: médio.*

9. **Página de fornecedores representados** — vitrine das marcas que o Grupo ASCOR representa (com logos autorizados). Grid glass com logos + linha de produtos de cada um + CTA "Quero esse material". *Esforço: baixo. Requisito: autorização de uso das marcas.*

---

## ⬜ PRIORIDADE BAIXA (polimento)

10. **Newsletter B2B mensal** — Resend Audiences (mesma conta do e-mail transacional); formulário de inscrição no footer. *Esforço: baixo.*

11. **Comparador de materiais lado a lado** — BOPP branco × transparente × metalizado com fotos, prós/contras e indicação por segmento. *Esforço: médio.*

12. **Versão em inglês/espanhol** — se houver plano de exportação; Next.js i18n com as mesmas rotas (`/en`, `/es`). *Esforço: alto (tradução de todo o conteúdo).*

13. **Migrar conteúdo para Sanity CMS** — quando quiser editar textos sem programador. Os arquivos `src/lib/products.ts` e `consulting.ts` já estão estruturados como schema, a migração é direta. *Esforço: médio.*

---

## Anexo — Prompts de geração das imagens pendentes

**`impressao_flexo_hd.jpg`** (Flexíveis → Impressão 6-8 cores):
> Close cinematográfico de impressora flexográfica industrial em operação, cilindros de impressão coloridos em rotação com filme plástico sendo impresso em cores vibrantes (laranja, azul, verde). Detalhe das estações de cor da máquina. Ambiente industrial escuro (#121212) com iluminação azul-fria lateral. Ultra realista, profundidade de campo rasa, estilo foto editorial industrial. Proporção 4:3, sem pessoas, sem texto.

**`compatibilidade_maquina.jpg`** (Filmes Técnicos → Compatibilidade de máquina):
> Close técnico de bobina de filme plástico transparente instalada em máquina empacotadora automática (flow pack/VFFS), com o filme deslizando pelos roletes de aço inox. Detalhe do alinhamento perfeito do filme na máquina. Fundo escuro industrial (#121212), luz azul elétrica (#0356FF) refletindo no aço e no filme. Macro fotografia industrial ultra nítida, proporção 4:3, sem pessoas, sem texto.

**`roi_acabamento.jpg`** (Acabamentos → ROI do acabamento):
> Duas embalagens premium lado a lado em comparação: à esquerda um rótulo simples sem acabamento, à direita o mesmo rótulo com hot stamping dourado brilhante e verniz localizado refletindo luz. A diferença de percepção de valor é visível. Fundo preto absoluto, iluminação spot dramática sobre a versão premium. Estilo foto editorial de luxo, proporção 4:3, sem texto.

**`orientacao_tecnica.jpg`** (Acabamentos → Orientação técnica):
> Close de mãos profissionais analisando amostras de rótulos com diferentes acabamentos (hot stamping, verniz, soft touch) sobre mesa escura, com lupa de linho/conta-fios de gráfica ao lado. Amostras coloridas e metalizadas em destaque contra a mesa escura. Luz de estúdio suave e fria. Sem rostos. Estilo foto documental técnica premium, proporção 4:3.

*(A imagem de "Acessórios funcionais" o cliente já gerou — salvar como `acessorios_funcionais.jpg` na pasta indicada.)*
