# JavaScript no navegador

As aulas e o [resumo de JavaScript](../resumo.md) ensinam a **linguagem** (variáveis, funções, arrays, objetos, promises), quase sempre rodando no Node. Este módulo ensina a parte que falta para construir uma página de verdade: **mexer na tela, reagir ao usuário, guardar dados e conversar com APIs**, direto no navegador, sem framework.

É a base para entender o que React, Angular e Next fazem por você: todos eles, no fim, chamam as mesmas APIs mostradas aqui.

## Índice

| # | Tema | Arquivo |
|---|------|---------|
| 1 | **DOM**: selecionar, ler e alterar elementos, classes, atributos, criar e remover, `<template>`, `textContent` × `innerHTML` | [01-dom.md](01-dom.md) |
| 2 | **Eventos e formulários**: `addEventListener`, o objeto evento, propagação, delegação, `submit`, `FormData`, validação | [02-eventos-e-formularios.md](02-eventos-e-formularios.md) |
| 3 | **Armazenamento, `fetch` e módulos**: `localStorage`, consumir APIs com `async`/`await`, estados de carregando e erro, `AbortController`, `debounce`, `type="module"` | [03-armazenamento-fetch-e-modulos.md](03-armazenamento-fetch-e-modulos.md) |
| 🛠️ | **Projeto: Lista de leitura**, juntando os três capítulos | [projeto-lista-de-leitura/](projeto-lista-de-leitura/README.md) |

Pré-requisitos: o básico de HTML e CSS ([trilha de HTML & CSS](../../html-css/curso-html/resumo.md)) e de JavaScript (aulas 1 a 4).

## Como rodar os exemplos

Os trechos dos capítulos podem ser colados no **console do navegador** (F12 → Console) em qualquer página.

O projeto usa módulos ES (`import`/`export`), e o navegador só carrega módulos por `http://`, não abrindo o arquivo direto (`file://`). Suba um servidor local na pasta do projeto:

```bash
cd front-end/javascript/navegador/projeto-lista-de-leitura
python3 -m http.server 5507
```

Depois abra <http://localhost:5507>. No VS Code, a extensão **Live Server** faz o mesmo com um clique.

## O modelo mental que organiza tudo

```
   estado (dados)  ──desenhar()──▶  DOM (tela)
        ▲                               │
        └──────── eventos ◀─────────────┘
```

1. Os dados ficam em **um lugar só** (o estado).
2. Uma função **desenha** a tela a partir do estado.
3. Os **eventos** do usuário mudam o estado e mandam desenhar de novo.

Mexer na tela "aos pedaços", em cada clique, funciona em páginas pequenas e vira bagunça rápido. O projeto segue o modelo acima, que é exatamente a ideia do React (`estado → render`) e do Angular (signals → template).
