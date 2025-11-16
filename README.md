# Projeto Rumo Certo - Plataforma Digital

<div align="center">
  <img src="https://i.imgur.com/eK4Qe9J.png" alt="Logo do Projeto Rumo Certo" width="400"/>
</div>

<p align="center">
  <strong>Uma plataforma de vanguarda para ampliar o impacto social da Associação Alberto de Souza, conectando oportunidades a quem mais precisa.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/framework-Next.js_14-black?style=for-the-badge&logo=nextdotjs" alt="Next.js">
  <img src="https://img.shields.io/badge/styling-Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/database-Supabase-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma" alt="Prisma">
  <img src="https://img.shields.io/badge/status-Em_Desenvolvimento-blue?style=for-the-badge" alt="Status">
</p>

---

## Tabela de Conteúdos

1.  [Visão Geral](#1-visão-geral)
2.  [Manifesto Digital](#2-manifesto-digital)
3.  [Features Principais](#3-features-principais)
4.  [Stack Tecnológico](#4-stack-tecnológico)
5.  [Arquitetura do Projeto](#5-arquitetura-do-projeto)
6.  [Primeiros Passos (Setup Local)](#6-primeiros-passos-setup-local)
7.  [Scripts Disponíveis](#7-scripts-disponíveis)

## 1. Visão Geral

O website do **Projeto Rumo Certo** é o ecossistema digital da **Associação Alberto de Souza**, concebido para ser muito mais do que uma simples presença online. Esta plataforma servirá como um hub central para:

-   **Apresentar o Impacto:** Comunicar de forma clara e profissional a missão, metodologia e os resultados do projeto.
-   **Engajar a Comunidade:** Atrair voluntários, parceiros e doadores através de uma narrativa poderosa (storytelling) e transparente.
-   **Oferecer um Ponto de Acesso:** Fornecer informações cruciais para os beneficiários, incluindo migrantes e pessoas em situação de vulnerabilidade.
-   **Construir Confiança:** Demonstrar transparência radical através de seções dedicadas à prestação de contas e projeções futuras.

A plataforma está sendo construída com uma arquitetura moderna, escalável e de alta performance, preparada para evoluir e incorporar funcionalidades complexas, como um portal de doações e um sistema de gerenciamento de beneficiários.

## 2. Manifesto Digital

O desenvolvimento deste projeto é guiado por princípios sólidos:

1.  **Humanidade em Primeiro Lugar:** A tecnologia deve servir às pessoas. Priorizamos acessibilidade, usabilidade e uma linguagem empática.
2.  **Design para a Dignidade:** Nossa estética é profissional, esperançosa e respeitosa, contando histórias de resiliência e potencial.
3.  **Transparência Radical:** A confiança é construída com honestidade. Usamos dados e visualizações para mostrar o impacto real do nosso trabalho.
4.  **Inspirar a Ação, não a Piedade:** Focamos na transformação e no sucesso, com chamados à ação claros para que todos possam se envolver.

## 3. Features Principais

A plataforma será desenvolvida em fases, com um conjunto robusto de funcionalidades:

### Features Atuais e Planejadas

-   [x] **Branding e Identidade Visual:** Paleta de cores e tipografia profissionais baseadas no material existente.
-   [ ] **Componentes Profissionais:** Header com NavCards, Footer multifuncional, botões e cards reutilizáveis.
-   [ ] **Hero Section com Storytelling:** Um carrossel imersivo para contar a história do projeto.
-   [ ] **Internacionalização (i18n):** Suporte para Português, Espanhol e Inglês com um seletor de idiomas.
-   [ ] **Tema Claro e Escuro:** Acessibilidade e preferência do usuário com um seletor de tema.
-   [ ] **Seções Institucionais:** Quem Somos, Missão, Visão, Equipe, Parceiros.
-   [ ] **Seção de Notícias e Blog:** Conteúdo dinâmico gerenciado via Supabase.
-   [ ] **Renderização de Reels do Instagram:** Integração para exibir conteúdo de vídeo relevante e atualizado.
-   [ ] **Galeria de Imagens:** Exibição de momentos e eventos do projeto.
-   [ ] **Design Totalmente Responsivo:** Experiência otimizada para desktop, tablets e dispositivos móveis.

### Visão de Futuro (Backend)

-   [ ] **Portal de Doações:** Integração com gateways de pagamento para receber doações de forma segura.
-   [ ] **Área de Gerenciamento:**
    -   Cadastro e acompanhamento de usuários da Passarela.
    -   Inscrição e gestão de alunos nos cursos de capacitação.
    -   Cadastro e coordenação de voluntários.

## 4. Stack Tecnológico

Selecionamos um conjunto de tecnologias de ponta para garantir uma plataforma robusta, escalável e com uma experiência de desenvolvimento excepcional.

| Categoria | Tecnologia | Justificativa |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14+** | Performance, SEO e renderização híbrida (SSR/SSG) com o moderno App Router. |
| **Linguagem** | **TypeScript** | Código robusto, escalável e com menos bugs graças à tipagem estática. |
| **Estilização** | **Tailwind CSS 4** | Desenvolvimento rápido de UI com um sistema de design consistente e altamente customizável. |
| **Backend & DB** | **Supabase (Remoto)** | Backend-as-a-Service com banco de dados PostgreSQL, autenticação e storage, tudo via API Keys. |
| **ORM** | **Prisma** | Acesso seguro e tipado ao banco de dados, simplificando queries e migrações. |
| **Iconografia** | **Lucide React & React-Icons** | Conjunto de ícones minimalistas, consistentes e otimizados para React. |
| **i18n** | **next-intl** | Solução robusta e integrada ao App Router para internacionalização. |
| **Deployment** | **Vercel** | Plataforma otimizada para Next.js, com CI/CD integrado, escalabilidade e performance global. |

## 5. Arquitetura do Projeto

O projeto segue a estrutura de monorepo recomendada por Nx, promovendo a organização e o compartilhamento de código.
rumo-certo-site/
├── apps/
│ └── rumo-certo-site/ # Nossa aplicação Next.js
│ ├── app/ # Rotas, páginas e layouts (App Router)
│ ├── components/ # Componentes React (UI, Layout, Seções)
│ └── ...
├── libs/ # Código compartilhado (lógica de negócios, hooks)
├── prisma/
│ └── schema.prisma # Esquema da nossa base de dados
├── public/ # Arquivos estáticos (imagens, fontes, logo)
├── .env.local # Arquivo de variáveis de entorno (NÃO versionado)
├── nx.json # Configuração do workspace Nx
└── package.json # Dependências e scripts do projeto
code
Code
## 6. Primeiros Passos (Setup Local)

Siga estas instruções para configurar e executar o projeto em seu ambiente de desenvolvimento.

### Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 20.x ou superior)
-   [pnpm](https://pnpm.io/) (instalado globalmente: `npm install -g pnpm`)

### Instalação

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd rumo-certo-site
    ```

2.  **Instale as dependências:**
    ```bash
    pnpm install
    ```

3.  **Configure as variáveis de entorno:**
    Crie uma cópia do arquivo de exemplo `.env.example` (se houver) ou crie um novo arquivo `.env.local` na raiz do projeto e preencha com suas chaves da Supabase.
    ```bash
    # .env.local

    # Claves públicas para o cliente
    NEXT_PUBLIC_SUPABASE_URL="https://SUA_URL.supabase.co"
    NEXT_PUBLIC_SUPABASE_ANON_KEY="SUA_CHAVE_ANON"

    # URL de conexão para o servidor (Prisma)
    DATABASE_URL="postgresql://postgres:SUA_SENHA@db.SUA_URL.supabase.co:5432/postgres"
    ```

4.  **Sincronize o banco de dados:**
    Este comando irá aplicar o schema do Prisma à sua base de dados Supabase.
    ```bash
    nx exec -- prisma db push
    ```

5.  **Execute o servidor de desenvolvimento:**
    ```bash
    nx serve rumo-certo-site
    ```

    A aplicação estará disponível em `http://localhost:4200`.

## 7. Scripts Disponíveis

-   `pnpm dev` ou `nx serve rumo-certo-site`: Inicia o servidor de desenvolvimento.
-   `pnpm build` ou `nx build rumo-certo-site`: Compila a aplicação para produção.
-   `pnpm start` ou `nx start rumo-certo-site`: Inicia um servidor de produção após o build.
-   `pnpm exec -- prisma <comando>`: Executa comandos do Prisma CLI.

---
_Este README é um documento vivo e será atualizado conforme o projeto evolui._
