# Favorite Things

Página com os meus filmes, animações, séries, jogos e livros favoritos, feita com **React 19**, **styled-components** e **Vite**.

- Rotas por hash (`#/movies`, `#/games`...) sem biblioteca de rotas.
- Tema claro e escuro que acompanha o sistema.
- Animações de entrada nos cartões, desligadas para quem pede menos movimento.
- Um gato em pixel art que passeia pelos cartões da página inicial.

O que cada parte ensina está no [guia de estudo](ESTUDO.md).

## Como rodar

O projeto usa o [Bun](https://bun.sh) (há um `bun.lock`), mas o npm também funciona.

```bash
bun install
```

```bash
bun run dev
```

Outros scripts: `bun run build` (versão de produção em `dist/`), `bun run preview` e `bun run lint` (Oxlint).

## Estrutura

```
src/
├── main.jsx               monta o <App> no #root
├── App.jsx                tema, menu, rota atual e página inicial
├── router.js              as páginas e o hook useRoute (hash + useSyncExternalStore)
├── components/
│   ├── MovieList.jsx ...  uma lista por categoria
│   └── ui/                componentes de estilo: Card, Nav, Layout, CategoryGrid, Oneko (o gato)
├── styles/
│   ├── theme.js           tema claro e escuro
│   ├── motion.js          animações e o bloco "calm" (prefers-reduced-motion)
│   └── GlobalStyle.js
└── assets/                pôsteres, capas e o sprite do gato
```

Cópia do repositório [madilima/favorite-things](https://github.com/madilima/favorite-things).
