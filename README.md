<div align="center">
  <img src="src/public/public/favicon.svg" alt="Monograma PEDRQCA" width="76" height="76" />
  <h1>PEDRQCA® // PORTFOLIO — 2026</h1>
  <p><strong>Personal portfolio · PT-BR / EN</strong></p>
  <p>Portfólio de <strong>Pedro Henrique Costa</strong> — Estudante de Engenharia de Computação (Inatel) e Análise e Desenvolvimento de Sistemas (FIAP), Bolsista/Monitor no <strong>Start_Engenharias</strong> e Desenvolvedor Full-Stack.</p>

  <p>
    <a href="https://www.pedrqca.dev/"><img alt="Live Demo" src="https://img.shields.io/badge/LIVE_DEMO-7E3BED?style=for-the-badge&logo=vercel&logoColor=F0F0F0" /></a>
    <a href="https://www.linkedin.com/in/pedrqca/"><img alt="LinkedIn" src="https://img.shields.io/badge/LINKEDIN-000000?style=for-the-badge&logo=linkedin&logoColor=CBFF34" /></a>
    <a href="https://github.com/pedrqca"><img alt="GitHub" src="https://img.shields.io/badge/GITHUB-000000?style=for-the-badge&logo=github&logoColor=F0F0F0" /></a>
    <a href="mailto:phcosta@gec.inatel.br"><img alt="E-mail" src="https://img.shields.io/badge/E--MAIL-CBFF34?style=for-the-badge&logo=minutemailer&logoColor=000000" /></a>
  </p>

  <p>
    <img alt="React" src="https://img.shields.io/badge/React-18-000000?style=for-the-badge&logo=react&logoColor=CBFF34" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-7E3BED?style=for-the-badge&logo=typescript&logoColor=F0F0F0" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-F0F0F0?style=for-the-badge&logo=tailwindcss&logoColor=000000" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-6-CBFF34?style=for-the-badge&logo=vite&logoColor=000000" />
    <img alt="Lucide React" src="https://img.shields.io/badge/Lucide_React-Icons-000000?style=for-the-badge&logo=lucide&logoColor=CBFF34" />
  </p>
</div>

---

## `DESIGN SYSTEM // FEATURES`

Uma experiência single-page que combina streetwear e editorial brutalism: composição modular, grid técnico, linhas marcadas, tipografia display e navegação direta.

| Token | Cor | Aplicação |
|---|---|---|
| Canvas | `#F0F0F0` | Fundo e áreas abertas |
| Ink & Grid | `#000000` | Tipografia principal, bordas e contraste |
| Brand Signature | `#7E3BED` | Títulos, links e CTAs |
| Acid Highlights | `#CBFF34` | Badges, seleção e sinalização |

**Type system:** Archivo Black para títulos, JetBrains Mono para metadados e Inter para textos corridos.

- Alternância **PT / EN** em tempo real, persistida em `localStorage` (`pedrqca_lang`).
- Layout responsivo com navegação por âncoras.
- Conteúdo estruturado em `src/data/data.tsx`, separado do dicionário de traduções em `src/i18n/translations.ts`.
- Seções de projetos, perfil/formação, experiência, stack e contato.
- Formulário EmailJS com estados de envio, sucesso e erro; cópia do e-mail com confirmação visual.
- Favicon em SVG, PNG, ICO e Apple Touch Icon.

> **Nota de implementação:** esta documentação registra a paleta indicada para a direção visual. Os tokens atualmente presentes em `tailwind.config.js` e `src/index.css` ainda correspondem ao tema dark (`#0A0A0A`, `#111111`, `#F5F5F5`, `#CCFF00`).

---

## `SELECTED DROPS`

| # | Projeto | Descrição | Stack | Links |
|---|---|---|---|---|
| **01** | **SynapQ** · Featured · Case fictício | Plataforma web corporativa para telecomunicações, redes e IoT industrial, com splash screen SVG animada, catálogo técnico filtrável, Quick-View, datasheets em PDF e simulador de cotação. | React · JavaScript · Vite · Tailwind CSS · Lucide React | [Demo](https://synapq-tel.vercel.app) |
| **02** | **Aura Photography** | Site responsivo para marca de fotografia, com portfólio por categorias, galeria ampliada e integração com WhatsApp. | React · JavaScript · Vite · Tailwind CSS · React Router | [Demo](https://aura-photography.vercel.app/) |
| **03** | **CLOTHESTORE** | E-commerce streetwear full-stack com arquitetura client-server, API REST em Fastify e PostgreSQL com Prisma ORM. | React · TypeScript · Tailwind CSS · Fastify · Prisma · PostgreSQL | [Demo](https://clothestore-phi.vercel.app/) · [Repo](https://github.com/pedrqca/CLOTHESTORE) |
| **04** | **ToDq List** | Gerenciador responsivo com Dark Mode, categorias customizáveis, prioridades, calendário interativo e LocalStorage. | React · TypeScript · Vite · CSS3 | [Demo](https://todq-list.vercel.app/) |
| **05** | **Sistema de Controle e Ranking para Competições Educacionais** | Aplicação web em tempo real para desafios acadêmicos, com desempate automático por tempo/pontuação e exportação de relatórios. | React · JavaScript · Vite · CSS | [Demo](https://modulo-start-painel.vercel.app/) |

---

## `PROJECT TREE`

```text
portfolio-pedrqca/
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── vite-env.d.ts
    ├── components/
    │   ├── AboutSection.tsx
    │   ├── Contact.tsx
    │   ├── ExperienceSection.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── ProjectCard.tsx
    │   ├── ProjectsSection.tsx
    │   └── StackSection.tsx
    ├── context/
    │   └── LanguageContext.tsx
    ├── data/
    │   └── data.tsx
    ├── i18n/
    │   └── translations.ts
    ├── images/
    │   └── projects/
    │       ├── aura-fotografia.png
    │       ├── clothestore.png
    │       ├── competicoes.png
    │       ├── synapq-tel.png
    │       └── todq-list.png
    └── public/
        └── public/
            ├── apple-touch-icon.png
            ├── favicon-32x32.png
            ├── favicon.ico
            └── favicon.svg
```

`src/public/public` está configurado como `publicDir` no Vite; os ícones são servidos na raiz do site (`/favicon.svg`, `/favicon-32x32.png`, `/favicon.ico` e `/apple-touch-icon.png`). Os tipos do domínio ficam em `src/types.ts`.

---

## `LOCAL SETUP`

Requer Node.js e npm.

```bash
git clone https://github.com/pedrqca/portfolio-pedrqca.git
cd portfolio-pedrqca
npm install
npm run dev
```

Build de produção e preview local:

```bash
npm run build
npm run preview
```

### EmailJS

O formulário oferece o e-mail direto como alternativa quando o envio não está configurado. Para ativar o envio, crie `.env.local` na raiz e informe:

```dotenv
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

Reinicie o Vite após alterar as variáveis. Valores `VITE_*` são expostos no bundle do navegador; use somente a public key do EmailJS, nunca credenciais privadas de servidor.

---

<div align="center">
  <sub>Feito por <strong>Pedro Henrique Costa</strong> · Santa Rita do Sapucaí, MG</sub>
</div>
