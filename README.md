# Vision Clinic — Site Institucional

Site one-page da **Vision Clinic** (Dr. Antônio Silas), oftalmologia em Pouso Alegre/MG.

## Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 8** — build e dev server
- **Tailwind CSS 4** — via `@tailwindcss/vite`
- **Lucide React** — ícones (tree-shaking)
- **Oxlint** — lint rápido
- **Vitest** — testes (configurado)

## Scripts

```bash
npm install        # instala dependências
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção (pasta dist/)
npm run preview    # preview do build local
npm run lint       # oxlint
npm run test       # vitest
```

## Estrutura

```
src/
├── App.tsx           # Componente principal (todas as sections)
├── main.tsx          # Entry point + inicialização de tema
├── index.css         # Tailwind v4 + design tokens + animações
└── lib/
    ├── conteudo.ts   # Fonte única de verdade (textos, contatos, fotos, indicadores)
    ├── theme.ts      # Sistema light/dark/system + localStorage
    └── dados.ts      # (legado CodeMago — não usado no standalone)
public/
├── img/              # Fotos (hero, recepção, equipamentos, consultório, médico)
├── anexos/           # Logo + foto real da fachada
├── sitemap.xml       # Apontar para domínio final no deploy
└── robots.txt        # Apontar para domínio final no deploy
```

## Conteúdo (editar em `src/lib/conteudo.ts`)

- `CONTATO` — telefones, WhatsApp, e-mail, endereço, links Maps/Instagram
- `FOTOS` — slots de imagem com `src`, `alt`, `width`, `height`, `situacao` (`real` | `ilustrativa`)
- `INDICADORES` — números institucionais (marcados `confirmar: true`)
- `CONVENIOS` — convênios e parcerias (texto, sem logos, `confirmar: true`)
- `AVALIACAO_GOOGLE` — nota, quantidade, depoimentos (`confirmar: true`)
- `PROFISSIONAL` — dados do Dr. Antônio Silas (`confirmar: true`)

> **Antes do deploy:** confirme todos os campos `confirmar: true` com o proprietário e substitua placeholders por fotos reais.

## Deploy

```bash
npm run build
# pasta dist/ pronta para Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.
```

- `vite.config.ts` usa `base: './'` — funciona em subpastas e domínio raiz.
- Atualize `public/sitemap.xml` e `public/robots.txt` com o domínio final.

## Tema

- Light / Dark / System (segue preferência do OS)
- Toggle no header persiste em `localStorage` (`app:theme`)
- Tokens de cor em `src/index.css` (`@theme`): `#1A9BD6` (azul), `#0B3B5B` (marinho), `#082C44` (deep)

## Acessibilidade

- `focus-visible` visível
- `prefers-reduced-motion` respeitado
- `aria-label`, `sr-only`, `alt` descritivos
- Semântica HTML5 (`header`, `main`, `section`, `footer`, `nav`, `figure`, `blockquote`)

## Performance

- Hero image: `fetchPriority="high"` + dimensões fixas (sem CLS)
- Demais imagens: `loading="lazy"` + `decoding="async"` + dimensões fixas
- WebP nas imagens originais
- Zero fontes externas (font stack nativa)
- CSS-only animations (IntersectionObserver para reveal)

## Licença

Uso interno — Vision Clinic / Dr. Antônio Silas.