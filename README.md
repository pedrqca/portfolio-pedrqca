<div align="center">
  <img src="src/public/public/favicon.svg" alt="Monograma PEDRQCA" width="72" height="72" />
  <h1>PEDRQCA® — Portfolio</h1>
  <p><strong>Engenharia de Computação · Desenvolvimento de Software · Sistemas Embarcados</strong></p>
  <p>Portfólio pessoal de Pedro Henrique Costa, criado para apresentar projetos, experiência, formação e stack.</p>

  <p>
    <img alt="React" src="https://img.shields.io/badge/React-18-111111?style=flat-square&logo=react&logoColor=61DAFB" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-111111?style=flat-square&logo=typescript&logoColor=3178C6" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-6-111111?style=flat-square&logo=vite&logoColor=CCFF00" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-111111?style=flat-square&logo=tailwindcss&logoColor=38BDF8" />
  </p>
</div>

---

## Sobre

Uma experiência single-page com direção visual streetwear/editorial: fundo escuro, grid técnico, tipografia expressiva e detalhes em acid lime. O conteúdo é organizado em projetos selecionados, perfil e formação, experiência, stack e contato.

A interface oferece alternância instantânea entre português e inglês. A preferência fica salva no navegador (`localStorage`, chave `pedrqca_lang`). Os dados-base dos projetos e do perfil ficam separados do dicionário de localização.

## Recursos

- Layout responsivo com navegação por âncoras.
- Idiomas PT/EN, com persistência entre visitas.
- Projetos com imagem, tecnologias, demonstração e link de código quando disponível.
- Seções de perfil, educação, experiência e categorias técnicas alimentadas pelos dados do projeto.
- Formulário de contato via EmailJS, com estados de envio, sucesso e erro.
- Cópia do e-mail para a área de transferência.
- Favicon SVG, PNG, ICO e Apple Touch Icon.

## Tecnologias

React · TypeScript · Vite · Tailwind CSS · lucide-react · EmailJS Browser SDK

## Começar

Requer Node.js e npm.

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Configurar o formulário

O site continua utilizável sem as credenciais do EmailJS: nesse caso, o formulário informa que o envio direto não está configurado e apresenta o endereço de contato. Para habilitar o envio, crie `.env.local` na raiz do projeto e configure as variáveis abaixo com os valores da sua conta e template EmailJS:

```dotenv
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

Reinicie o servidor Vite após alterar variáveis de ambiente. Não coloque chaves privadas ou credenciais de servidor em variáveis `VITE_*`, pois elas são incluídas no bundle do navegador.

## Estrutura

```text
src/
├── components/       # Seções e componentes da interface
├── context/          # Contexto global de idioma
├── data/             # Conteúdo-base do portfólio
├── i18n/             # Dicionário PT/EN
├── images/projects/  # Imagens dos projetos
├── public/public/    # Favicons servidos pelo Vite
├── App.tsx
├── index.css
├── main.tsx
└── types.ts
```

A pasta `src/public/public` está configurada como diretório público no `vite.config.ts`; os ícones são publicados na raiz do site (`/favicon.svg`, `/favicon-32x32.png`, `/favicon.ico` e `/apple-touch-icon.png`).

## Atualizar conteúdo e traduções

- Edite os dados do perfil, projetos, experiência, formação, idiomas e tecnologias em `src/data/data.tsx`.
- Edite os textos de interface e as versões em inglês/português em `src/i18n/translations.ts`.
- Para adicionar uma nova seção, crie o componente em `src/components/` e conecte-o em `src/App.tsx`.
