# Caderno Tech — o site do caderno

Site em **Angular** (componentes standalone, signals, sem zone.js) que
apresenta tudo o que existe neste repositório: os textos de estudo, os trechos
de código, os projetos e as demos que rodam no navegador — inclusive o jogo
**Flexbox Miau**, jogável dentro do próprio site.

O visual segue o protótipo "Lumina Learn" feito no Stitch: moldura lilás com
menu lateral, mesa branca arredondada e cartões em tons pastel, com Plus Jakarta
Sans nos títulos, Instrument Sans no texto e Source Code Pro no código. Há tema
claro e escuro; sem escolha salva, o site acompanha o sistema.

## Como rodar

Tudo a partir da **raiz do repositório** (é lá que ficam o `package.json` e o
`angular.json`):

```bash
npm install
```

```bash
npm start
```

Depois acesse <http://localhost:4210/>. A configuração `caderno-tech` do
`.claude/launch.json` faz a mesma coisa.

Para gerar a versão publicável (em `dist/caderno-tech/browser/`):

```bash
npm run build
```

O site usa rotas de verdade (`/trilha/java`, `/leitura/...`). Num servidor
estático, configure o fallback para `index.html` — no GitHub Pages, basta
copiar o `index.html` do build para `404.html`.

## As páginas

| Rota | O que faz |
|------|-----------|
| `/` | **Tópicos de Estudo**: onde continuar, números do acervo, trilhas com progresso, trecho e animações do dia, post-its, quiz, atividade da semana |
| `/linguagens` | **Linguagens**: a mesma coleção de trechos vista por linguagem, com uma amostra de código real em cada cartão |
| `/snippets` | **Snippets & Exemplos**: todos os trechos, com filtros por linguagem, trilha, tipo e texto (o filtro fica na URL) |
| `/playground` | **Playground Interativo**: o jogo em destaque, o laboratório e a galeria de demos |
| `/jogar/flexbox-miau` | O palco: abre uma demo em uma moldura, com reinício, tela cheia e progresso do jogo |
| `/laboratorio` | Editor + console para rodar JavaScript (em um Web Worker, com limite de 3 s) |
| `/trilha/javascript` | Uma trilha: material de estudo agrupado, projetos e trechos |
| `/leitura/<apelido>` | Um texto inteiro, com sumário, modo foco, notas do texto e "marcar como lido" |

A busca (`Ctrl K` ou `/`) funciona em todas as páginas e procura em trilhas,
textos, trechos e demos.

## Estrutura

```
site/
├── ferramentas/
│   ├── manifesto.js       O QUE entra no site (trilhas, linguagens, demos) — edite aqui
│   └── gerar-dados.js     COMO o repositório vira dados — lê os arquivos e gera o JSON
├── public/
│   ├── favicon.svg
│   └── dados/             GERADO — indice.json, codigos.json e conteudo/<apelido>.json
└── src/
    ├── index.html · main.ts · styles.css
    ├── styles/            base.css (tokens dos dois temas), componentes.css, paginas.css, leitura.css
    └── app/
        ├── app.ts · app.html          a moldura: trilho, topo, rodapé, busca, salvos, aviso
        ├── app.routes.ts · app.config.ts
        ├── nucleo/                    serviços e utilitários sem tela
        │   ├── dados.service.ts       carrega o índice e os textos (fetch em dados/)
        │   ├── estudo.service.ts      progresso, salvos, histórico e post-its (localStorage)
        │   ├── tema.service.ts · interface.service.ts
        │   ├── realce.ts              destacador de sintaxe caseiro (mais de uma dúzia de linguagens)
        │   ├── markdown.ts            conversor de markdown caseiro
        │   └── tipos.ts               o formato dos JSON gerados
        ├── componentes/               peças reutilizadas (janela de código, cartões, progresso, post-its, ícones)
        ├── layout/                    busca, painel de salvos e as seções do menu
        └── paginas/                   uma pasta de componente por rota
```

Os componentes usam seletores de atributo (`<figure [janela]>`,
`<article [cartaoTopico]>`…) para o HTML final ficar igual ao que o CSS do
protótipo espera, sem elementos a mais no caminho.

## De onde vem o conteúdo

Nada é escrito à mão dentro de `public/dados/`. Tudo é gerado por:

```bash
npm run dados
```

O script (`site/ferramentas/gerar-dados.js`):

1. **Varre o repositório atrás de todo `.md` e `.ipynb`** e distribui cada um
   entre as trilhas pelas regras de pasta (`regras`, no manifesto). De cada
   texto tira título, resumo, número de palavras e tempo de leitura.
2. **Converte os notebooks em markdown**: célula de código vira bloco de
   código, a saída aparece logo abaixo e os gráficos são gravados como `.png`.
3. **Recorta os trechos de código** declarados no manifesto, por intervalo de
   linhas, por bloco de um `.md` ou pelo arquivo inteiro.
4. **Resolve os links entre textos**: `[capítulo 4](04-signals.md)` passa a
   abrir a leitura correspondente; o que não é texto abre no GitHub.
5. **Monta o quiz** com as perguntas de múltipla escolha que já existem nos
   resumos e **o laboratório** com os blocos de JavaScript que rodam sozinhos.

Se um arquivo citado no manifesto sumir, ou um recorte sair do lugar (a trava
`contem`), o script **falha alto** — de propósito, para o site nunca mostrar
conteúdo errado sem ninguém notar.

As demos e as imagens dos textos não são copiadas: o `angular.json` publica as
pastas `jogos/`, `animacoes/`, os mini-apps e as imagens do repositório debaixo
de `repo/`, e o site aponta para lá.

## Como mexer

- **Novo texto de estudo**: crie o `.md` na pasta da trilha e rode `npm run dados`.
- **Nova trilha**: acrescente um objeto em `topicos` e uma linha em `regras`.
  Um quarto item opcional na regra fixa a posição do grupo na trilha
  (`["projetos/prontos/x/", "trilha", "Grupo", 10]`).
- **Guia de um projeto**: um `ESTUDO.md` na pasta do projeto vira o texto que o
  cartão do projeto abre (sem ele, abre o `README.md`) e o primeiro do grupo.
- **Novo trecho de código**: acrescente um item em `trechos` da trilha.
- **Nova demo no playground**: acrescente um item em `demos` apontando para o
  `.html` dela (e, se a pasta for nova, um item em `assets` no `angular.json`).
- **Cores e tipografia**: tudo está em variáveis no topo de `src/styles/base.css`;
  o tema escuro redefine as mesmas variáveis logo abaixo.

## O que fica no navegador

O progresso de leitura, os itens salvos, os post-its, o histórico e o tema ficam
só no `localStorage` de quem está usando (chaves `estudos:*`). Não há servidor
nem conta. O Flexbox Miau guarda o próprio progresso em `flexbox-miau:v1`, e o
site apenas lê esse valor para mostrar quantos níveis já foram resolvidos.

A versão anterior, em JavaScript puro, está guardada em `arquivo/site-js-puro/`.
