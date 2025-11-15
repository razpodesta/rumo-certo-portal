# Projeto Rumo Certo - Visão Geral do Website

**Versão:** 1.0
**Data:** 2025-11-15
**Status:** Etapa Preliminar de Planejamento

## 1. Visão Geral do Projeto

Este documento descreve a estrutura, o design e a arquitetura técnica para o website de apresentação profissional do projeto **Rumo Certo**. O objetivo é criar uma plataforma digital impactante, informativa e multilíngue que sirva como ponto central de comunicação, captação de recursos e engajamento com a comunidade, parceiros e beneficiários.

O site será construído com tecnologias modernas para garantir performance, escalabilidade e uma excelente experiência de usuário.

## 2. Stack Tecnológico

- **Framework:** Next.js 14+ (com App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS 4.0
- **Internacionalização (i18n):** `next-intl`
- **Gerenciamento de Tema (Claro/Escuro):** `next-themes`
- **Deployment:** Vercel (recomendado)

## 3. Branding e Identidade Visual

### 3.1. Paleta de Cores

- **Primário (Confiança e Esperança):** `#0057B8` (Azul Corporativo)
- **Secundário (CTA e Destaque):** `#FFC107` (Amarelo/Laranja Vibrante)
- **Fundo (Tema Claro):** `#F8F9FA`
- **Texto (Tema Claro):** `#212529`
- **Fundo (Tema Escuro):** `#121212`
- **Texto (Tema Escuro):** `#EAEAEA`

### 3.2. Tipografia

- **Títulos (Headings):** `Poppins` (Google Fonts)
- **Corpo do Texto (Body):** `Inter` (Google Fonts)

### 3.3. Logo

O logo oficial do "Rumo Certo" será utilizado em formato SVG para garantir alta qualidade em todos os dispositivos. Estará presente no Header e no Footer.

## 4. Estrutura de Arquivos (Proposta Inicial)
rumo-certo-site/
├── .docs/
│ └── PROJECT_OVERVIEW.md # Este arquivo
├── app/
│ ├── [locale]/ # Roteamento dinâmico para i18n
│ │ ├── layout.tsx
│ │ └── page.tsx # Página principal (Home)
│ └── globals.css
├── components/
│ ├── layout/
│ │ ├── Header.tsx
│ │ ├── Footer.tsx
│ │ └── ThemeProvider.tsx
│ ├── sections/
│ │ ├── Hero.tsx
│ │ ├── AboutUs.tsx
│ │ ├── OurTeam.tsx
│ │ ├── Projects.tsx
│ │ ├── Partnerships.tsx
│ │ └── ... (outras seções)
│ └── ui/
│ ├── Button.tsx
│ ├── NavCard.tsx
│ ├── LanguageSwitcher.tsx
│ └── ThemeSwitcher.tsx
├── public/
│ ├── assets/
│ │ ├── images/
│ │ └── logo.svg
├── messages/ # Arquivos de tradução para i18n
│ ├── pt.json
│ ├── es.json
│ └── en.json
├── tailwind.config.ts
└── next.config.mjs
code
Code
## 5. Detalhamento dos Componentes (Etapa 1)

### 5.1. Header (`components/layout/Header.tsx`)

- **Layout:** Fixo no topo (`sticky`), com fundo translúcido que se torna opaco ao rolar.
- **Elementos:**
    - **Logo:** Alinhado à esquerda.
    - **Navegação Principal:** Links centrais (Sobre, Projetos, Notícias, Contato). Itens com submenus usarão o componente `NavCard`.
    - **Controles:** Alinhados à direita.
        - `LanguageSwitcher`: Dropdown para seleção de idioma.
        - `ThemeSwitcher`: Ícone de sol/lua para alternar tema.
        - Botão CTA: "Apoie o Projeto".

### 5.2. Seção Hero (`components/sections/Hero.tsx`)

- **Layout:** Tela cheia (`100vh`) com um carrossel de 5 slides.
- **Funcionalidade:** Autoplay, com navegação manual (pontos/setas).
- **Conteúdo por Slide:**
    1.  **O Desafio:** Imagem de fundo impactante + Título sobre o início da jornada.
    2.  **O Acolhimento:** Foto da Passarela da Cidadania + Título sobre o porto seguro.
    3.  **A Oportunidade:** Imagem de capacitação + Título sobre o "Rumo Certo".
    4.  **O Sucesso:** Foto de um caso de sucesso + Título sobre novos horizontes.
    5.  **O Chamado:** Foto da equipe/voluntários + CTA para doação ou voluntariado.

### 5.3. Seções da Página Principal

Cada seção será um componente modular em `components/sections/`. A estrutura inicial incluirá:

- **Quem Somos:** Missão, Visão e Valores.
- **Nosso Time:** Grid com fotos e cargos dos coordenadores, monitores e educadores.
- **Projetos:** Cards descrevendo as iniciativas do "Rumo Certo".
- **Casos Reais:** Seção de storytelling com 2-3 histórias de sucesso.
- **Parcerias:** Logos de ONGs e fundações parceiras.
- **Rendição de Contas:** Gráficos simples e números sobre o impacto (transparência).
- **Notícias e Blog:** Grid com os 3 últimos posts do blog.
- **Newsletter:** Formulário de inscrição simples.

### 5.4. Footer (`components/layout/Footer.tsx`)

- **Layout:** 4 colunas.
- **Conteúdo:**
    - **Coluna 1:** Logo, breve descrição, ícones de redes sociais.
    - **Coluna 2:** Mapa do Site (links rápidos).
    - **Coluna 3:** Contato (endereço, e-mail, telefone).
    - **Coluna 4:** Inscrição na Newsletter.
- **Barra Inferior:** Copyright e links para políticas de privacidade.

## 6. Próximos Passos

1.  **Configuração do Ambiente:** Inicializar o projeto Next.js e instalar todas as dependências (`tailwindcss`, `next-intl`, `next-themes`).
2.  **Desenvolvimento dos Componentes Base:** Criar a estrutura de arquivos e desenvolver os componentes `Header`, `Footer`, e `ThemeProvider`.
3.  **Implementação da Seção Hero:** Integrar um carrossel e estilizar os slides.
4.  **Construção das Seções Estáticas:** Desenvolver o layout inicial para todas as seções da página principal com conteúdo de placeholder.
5.  **Configuração de i18n:** Implementar o `LanguageSwitcher` e os arquivos de tradução iniciais.

---

