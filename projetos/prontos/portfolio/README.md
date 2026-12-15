# Caderno de estudos & portfólio

Metade portfólio, metade caderno: um feed com tudo o que foi escrito no
repositório `formacao`, os módulos com o progresso de leitura e os projetos
que já estão no ar.

React 19 + TypeScript + Vite + Tailwind 4 — a mesma pilha do
[vscode-portfolio](https://github.com/madilima/vscode-portfolio), de onde veio
também o gato que persegue o cursor.

## Rodando

```bash
npm install
```

```bash
npm run dev
```

O `dev` (e o `build`) roda o gerador antes de subir o servidor, então o site
sempre abre com o conteúdo atual do repositório.

| Comando | O que faz |
|---|---|
| `npm run dados` | Lê o repositório e gera o índice, os textos e os trechos de código |
| `npm run dev` | Gera os dados e sobe o servidor de desenvolvimento |
| `npm run build` | Gera os dados, checa os tipos e monta o site em `dist/` |
| `npm run preview` | Serve o `dist/` para conferir o build |

## As páginas

| Rota | O que mostra |
|---|---|
| `#/` | Abertura, números do repositório, o feed e o caderno com o progresso |
| `#/topico/analytics` | Um módulo: leituras, exemplos e os trechos de código recortados |
| `#/leitura/analytics-valor-p` | Um texto inteiro, com sumário lateral e navegação entre textos |
| `#/projetos` | Projetos publicados, exemplos do repositório e outros repositórios |

O roteamento é por hash porque o site é estático: qualquer endereço abre
direto, sem precisar configurar redirecionamento no servidor.

## De onde vem o conteúdo

Nada é escrito à mão dentro de `src/dados/` nem de `public/textos/`. Tudo sai
de `scripts/gerar-dados.mjs`, que:

1. **Varre o repositório atrás de todo `.md` e todo `.ipynb`** e distribui cada
   arquivo entre os módulos pelas regras de pasta (`REGRAS`, no meio do
   arquivo). De cada texto ele tira título, chamada, número de palavras, tempo
   de leitura e a data do último commit que o alterou — é essa data que ordena
   o feed.
2. **Converte os notebooks em markdown**: célula de texto vira texto, célula de
   código vira bloco de código e a saída da execução aparece logo abaixo. Os
   gráficos são gravados como `.png` em `public/conteudo/imagens/`.
3. **Converte o markdown em HTML** com o `marked`, já realçando o código com o
   `shiki`. O realce acontece aqui, na geração — o site não carrega nenhum
   destacador de sintaxe.
4. **Recorta os trechos de código** descritos no manifesto (a lista `topicos`),
   de duas formas: `linhas: [10, 45]` pega esse intervalo de um arquivo `.js`,
   `.java` ou `.py`; `bloco: 2` pega o terceiro bloco ``` de um `.md`.
5. **Grava tudo**: `src/dados/indice.json` (o que a página inicial precisa),
   um `public/textos/<apelido>.json` por leitura e um
   `public/topicos/<id>.json` com os trechos de código de cada módulo. Os dois
   últimos são buscados só quando aquela página abre.

Se um arquivo for renomeado ou um intervalo de linhas deixar de existir, o
gerador falha alto — de propósito, para não publicar conteúdo desatualizado
sem ninguém notar.

Nada disso é versionado (veja o `.gitignore`): um `npm run dados` reconstrói
os 15 MB em alguns segundos.

## Como mexer

- **Adicionar um texto**: crie o `.md` na pasta do módulo e rode o gerador. Ele
  entra no feed e na lista sozinho.
- **Adicionar um módulo**: acrescente um objeto na lista `topicos` e uma linha
  em `REGRAS` apontando a pasta.
- **Adicionar um trecho de código**: acrescente um item em `trechos` do módulo.
- **Adicionar um projeto publicado**: acrescente um item em `publicados`, com
  `repositorio` e, se estiver no ar, `site`.
- **Adicionar um print de projeto**: salve a imagem em `public/prints/` com o
  apelido do projeto (`hairday.png`, `convert.jpg`…).

## Detalhes de interface

- **Fundo animado**: três manchas de luz sobre uma grade fina, tudo em CSS
  (`src/index.css`). Sem canvas e sem JavaScript.
- **Progresso de leitura**: marcar um texto como lido guarda o apelido no
  `localStorage` do navegador de quem lê. Não existe conta nem servidor.
- **Oneko**: o gato de [oneko.js](https://github.com/adryd325/oneko.js),
  trazido do `vscode-portfolio`. Ele fica parado para quem pediu menos
  movimento no sistema (`prefers-reduced-motion`).
- **Movimento e cor**: o site é escuro, com uma cor de destaque só. Toda
  animação respeita `prefers-reduced-motion`.

## Estrutura

```
portfolio/
├── index.html
├── scripts/gerar-dados.mjs   lê o repositório e gera tudo o que o site consome
├── public/
│   ├── oneko-classic.gif
│   ├── prints/               imagens dos projetos publicados (opcional)
│   ├── textos/               GERADO — um .json por leitura
│   ├── topicos/              GERADO — os trechos de código de cada módulo
│   └── conteudo/             GERADO — imagens dos notebooks e dos resumos
└── src/
    ├── app.tsx               junta fundo, cabeçalho, rota e rodapé
    ├── index.css             tokens, fundo animado e o estilo dos textos
    ├── tipos.ts              o formato dos dados gerados
    ├── dados/indice.json     GERADO
    ├── lib/                  rota, dados, progresso, formatação e o oneko
    ├── componentes/          feed, módulos, cabeçalho, rodapé e peças pequenas
    └── paginas/              início, tópico, leitura e projetos
```
