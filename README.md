
# Yuri Cardoso — Portfólio Full Stack & AI

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-Gemini_3.5_Flash--Lite-4285F4?style=flat-square&logo=google&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-17%20tests-6E9F18?style=flat-square&logo=vitest&logoColor=white)

Portfólio pessoal e vitrine técnica de **Yuri Cardoso**, migrado de uma SPA em Vite para uma aplicação **Full Stack & AI** em produção com **Next.js 16 (App Router)**, **React 19**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **shadcn/ui**, **Zod + Server Actions + Resend** e **Vercel AI SDK**.

[**Acessar Portfólio**](https://yuricardososmd.github.io) · [**Baixar Currículo (PDF)**](./public/curriculo-yuri-cardoso.pdf) · [**LinkedIn**](https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/)

![Preview do Portfólio Yuri Cardoso](./public/og-image.png)

---

## Principais Funcionalidades

### Experiência & Interface
- **Command Palette (`Ctrl+K` / `Cmd+K`):** reconstruída com `shadcn/ui` (`cmdk` + Radix UI) para navegar por rotas e projetos, baixar o currículo, alternar tema/idioma/audiência e abrir o assistente de IA pelo teclado.
- **Internacionalização e Contexto de Audiência:** suporte completo a **`pt-BR` / `en-US`** e alternância de narrativa entre **Empresas** e **Freelance**.
- **Tema Claro/Escuro sem Flash:** tokens semânticos em CSS (Tailwind v4) combinados com script inline anti-flash no `layout.tsx` e leitura segura de estado via `useSyncExternalStore` (zero *hydration mismatch*).
- **Catálogo de Projetos + 10 Demos Legadas:** 18 projetos catalogados com filtros via URL (`searchParams`), páginas individuais de estudo de caso (`/projetos/[slug]`) e 10 mini-projetos estáticos preservados intactos em `public/demos/`.

### Camada Full Stack & IA Aplicada
- **Assistente de IA em Streaming (`/api/chat`):** integrado ao portfólio via `Sheet` (`shadcn/ui`) usando **Vercel AI SDK** (`@ai-sdk/google` com `gemini-3.5-flash-lite` e `@ai-sdk/react`), respondendo perguntas de recrutadores estritamente ancoradas nos dados reais do portfólio (`src/data/ai-context.ts`).
- **Formulário de Contato Ponta a Ponta:** implementado com **Next.js Server Actions**, **`useActionState` (React 19)**, validação tipada com **Zod**, envio real via **Resend**, proteção silenciosa contra bots (**honeypot**) e **rate limiting por IP**.
- **SEO & Performance Nativos:** tipografia otimizada via `next/font/google` (`Space Grotesk`, `IBM Plex Sans`, `IBM Plex Mono`), imagens com `next/image`, JSON-LD (`Person`) e Metadata API dinâmica (`robots.ts`, `sitemap.ts`, `manifest.ts`).

---

## Stack Tecnológica

| Camada | Tecnologias |
| :--- | :--- |
| **Core** | Next.js 16 (App Router / Turbopack), React 19, TypeScript (`strict: true`) |
| **Estilização** | Tailwind CSS v4 (CSS-first com `@import "tailwindcss"` e `@theme`, sem `tailwind.config.*`) |
| **UI & Animações** | shadcn/ui (Radix UI + `cmdk`), `lucide-react`, `motion` |
| **Backend & Validação** | Next.js Server Actions, Zod, Resend, Rate Limiter em memória, Honeypot |
| **IA Aplicada** | Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/react`) + Gemini 3.5 Flash-Lite |
| **Qualidade & Testes** | Vitest, Testing Library, ESLint (`eslint-config-next`), TypeScript `noEmit` |

---

## Decisões de Arquitetura

- **Server Components por padrão:** páginas e estruturas estáticas rodam no servidor, isolando `"use client"` apenas nas folhas interativas (`CommandPalette`, `ContactForm`, `PortfolioAssistant`, filtros e animações).
- **Hidratação segura no React 19:** os providers de tema, idioma e audiência utilizam `useSyncExternalStore` para sincronizar preferências do navegador sem divergência entre SSR e cliente.
- **Grounding factual na IA:** o prompt de sistema em `src/data/ai-context.ts` consolida automaticamente os dados tipados de `profile`, `projects`, `experiences`, `education`, `stack`, `services`, `certificates` e `events`, evitando alucinações sobre experiências inexistentes.
- **Degradação graciosa sem chaves:** o projeto sobe, compila e funciona localmente mesmo sem configurar `RESEND_API_KEY` ou `GOOGLE_GENERATIVE_AI_API_KEY`.

---

## Rotas e Endpoints

| Rota / Endpoint | Tipo | Descrição |
| :--- | :--- | :--- |
| `/` | SSG | Página inicial (Hero, destaques, resumo e navegação) |
| `/projetos` | SSG + Client Filter | Catálogo completo com filtros sincronizados na URL |
| `/projetos/[slug]` | SSG (`generateStaticParams`) | Página dedicada de estudo de caso e detalhes do projeto |
| `/servicos` | SSG | Ofertas de serviços e escopos de atuação |
| `/sobre` | SSG | Trajetória, formação, certificações, stack e eventos |
| `/contato` | SSG + Server Action | Formulário validado com Zod + envio via Resend |
| `/api/chat` | Route Handler (Streaming) | Endpoint do Assistente de IA com validação Zod e rate limit |
| `/demos/<projeto>/index.html` | Estático (`public/`) | 10 mini-projetos HTML/CSS/JS legados preservados |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Metadata API | Metadados de SEO e PWA gerados dinamicamente |

---

## Estrutura de Pastas

```text
src/
├── actions/            # Server Actions tipadas (contact.ts)
├── app/                # Rotas App Router, layout.tsx, globals.css, SEO e /api/chat
├── assets/             # Imagens otimizadas dos projetos e ícones da stack
├── components/
│   ├── ai/             # AssistantProvider e Sheet do Assistente de IA (useChat)
│   ├── layout/         # Header, Footer e AppShell
│   ├── sections/       # Home, Catálogo, Detalhe de Projeto, Serviços, Sobre e Contato
│   ├── ui/             # Componentes shadcn/ui (Radix UI + cmdk)
│   └── command-palette.tsx
├── data/               # Dados tipados (profile, projects, experiences, stack, ai-context)
├── features/           # Contextos de Tema e Audiência, ProjectCard e previews visuais
├── i18n/               # Dicionários tipados pt-BR / en-US
├── lib/                # utils.ts, rate-limit.ts e schemas/contact.ts
└── test/               # Suíte de testes unitários e de integridade (Vitest)
public/
├── demos/              # 10 mini-projetos estáticos preservados intactos
├── assets/             # Foto de perfil
├── og-image.png        # Imagem OpenGraph
└── curriculo-yuri-cardoso.pdf
```

---

## Variáveis de Ambiente

Crie um arquivo `.env.local` a partir do `.env.example` na raiz do projeto:

| Variável | Obrigatória | Descrição |
| :--- | :--- | :--- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Para o Assistente de IA | Chave da API Gemini (Google AI Studio) usada em `/api/chat` (`gemini-3.5-flash-lite`). |
| `RESEND_API_KEY` | Para envio real de e-mail | Chave da API Resend usada em `src/actions/contact.ts`. |
| `RESEND_FROM_EMAIL` | Opcional | Remetente verificado no Resend (padrão: `Portfolio <onboarding@resend.dev>`). |
| `CONTACT_TO_EMAIL` | Opcional | E-mail de destino das mensagens (padrão: `yu.cardoso10@gmail.com`). |
| `NEXT_PUBLIC_SITE_URL` | Recomendada em produção | URL pública usada em `metadataBase`, `sitemap.xml` e `robots.txt`. |

> **Modo local sem chaves:** em desenvolvimento, se `RESEND_API_KEY` estiver ausente, o formulário de contato valida os campos normalmente e retorna sucesso simulado com log no terminal. Em produção, a falta da chave retorna erro e orienta a usar o e-mail direto. Se `GOOGLE_GENERATIVE_AI_API_KEY` estiver ausente, `/api/chat` retorna HTTP `503` com aviso amigável na interface sem quebrar a aplicação.

---

## Como Rodar Localmente

**Pré-requisitos:** Node.js 20+ e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io.git
cd YuriCardosoSMD.github.io

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

---

## Scripts e Qualidade

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento Next.js |
| `npm run build` | Gera o build de produção (Turbopack) |
| `npm run start` | Executa o servidor de produção após o build |
| `npm run typecheck` | Verificação estrita de tipos (`tsc --noEmit`) |
| `npm run lint` | Análise estática com ESLint (`eslint-config-next`) |
| `npm test` | Executa a suíte de testes unitários com Vitest |

**Cobertura atual da suíte (`src/test/`):** 6 arquivos e 17 testes validando integridade de projetos/assets, dicionários i18n, tokens de tema, schema Zod do formulário, rate limiter por IP e consolidação do contexto da IA.

---

## Deploy na Vercel

1. Importe o repositório na [Vercel](https://vercel.com/new) (o framework **Next.js** é detectado automaticamente).
2. Em **Settings → Environment Variables**, cadastre `GOOGLE_GENERATIVE_AI_API_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `NEXT_PUBLIC_SITE_URL` com a URL final de produção.
3. Faça o deploy e valide `/sitemap.xml`, `/robots.txt`, `/curriculo-yuri-cardoso.pdf` e o streaming em `/api/chat`.

---

## Contato

**Yuri Cardoso** — Desenvolvedor Full Stack  
- E-mail: `yu.cardoso10@gmail.com`
- Currículo: [`curriculo-yuri-cardoso.pdf`](./public/curriculo-yuri-cardoso.pdf)
- LinkedIn: [linkedin.com/in/yuri-da-silva-cardoso-515886215](https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/)

