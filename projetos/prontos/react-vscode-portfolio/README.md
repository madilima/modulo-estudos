# VSCode Portfolio

Portfólio pessoal com a interface inspirada no VS Code: barra lateral, explorador de arquivos, abas e os meus dados mostrados como arquivos (`me.md`, `contacts.json`, `projects.json`, `education.json`) com realce de sintaxe. Em português e inglês.

<p align="center">
  <img alt="Prévia do portfólio" src=".github/preview.png">
</p>

No ar em [madu.dev](https://madu.dev). O que cada parte ensina está no [guia de estudo](ESTUDO.md).

## Tecnologias

- React 19 + TypeScript, com o React Compiler
- Vite
- Tailwind CSS 4
- TanStack Store (estado global)
- i18next (dois idiomas)
- Shiki (realce de sintaxe)
- Biome (lint e formatação)

## Como rodar

```bash
bun install
```

```bash
bun run dev
```

O deploy no GitHub Pages é feito pelo workflow `.github/workflows/deploy.yml` a cada push na `main`.

## Créditos

O gato `oneko` que segue o mouse vem do [oneko.js](https://github.com/adryd325/oneko.js), com modificações de NeonGamerBot-QK.

Cópia do repositório [madilima/vscode-portfolio](https://github.com/madilima/vscode-portfolio).
