# Módulo Estudos — o site do caderno

Site estático em JavaScript puro (sem framework, sem build, sem dependências)
que apresenta tudo o que existe neste repositório: os textos de estudo, os
trechos de código, os projetos e as demos que rodam no navegador — inclusive o
jogo **Flexbox Miau**, jogável dentro do próprio site.

O visual segue o protótipo "Lumina Learn" feito no Stitch: moldura lilás com
menu lateral, mesa branca arredondada e cartões em tons pastel, com Plus Jakarta
Sans nos títulos, Instrument Sans no texto e Source Code Pro no código. Há tema
claro e escuro; sem escolha salva, o site acompanha o sistema.

## Como abrir

A partir da **raiz do repositório**:

```bash
python3 -m http.server 5510
```

Depois acesse <http://localhost:5510/> (a raiz redireciona para `modulo/site/`).
A configuração `site` do `.claude/launch.json` faz a mesma coisa.

O servidor precisa apontar para a raiz porque o playground carrega o jogo e as
demos das pastas originais (`flexbox-miau/`, `motion/`, `modulo/projetos-JS/`…),
sem copiar nada para dentro do site.

Também dá para abrir `index.html` direto do disco: o conteúdo vem de arquivos
`.js`, não de `fetch`.

## As páginas

| Página | O que faz |
|--------|-----------|
| `index.html` | **Tópicos de Estudo**: onde continuar, números do acervo, trilhas com progresso, trecho e animações do dia, post-its, quiz, atividade da semana |
| `linguagens.html` | **Linguagens**: a mesma coleção de trechos vista por linguagem, com uma amostra de código real em cada cartão |
| `snippets.html` | **Snippets & Exemplos**: todos os trechos, com filtros por linguagem, trilha, tipo e texto (o filtro fica na URL) |
| `playground.html` | **Playground Interativo**: o jogo em destaque, o laboratório e a galeria de demos |
| `jogar.html?d=flexbox-miau` | O palco: abre uma demo em uma moldura, com reinício, tela cheia e progresso do jogo |
| `laboratorio.html` | Editor + console para rodar JavaScript (em um Web Worker, com limite de 3 s) |
| `topico.html?t=javascript` | Uma trilha: material de estudo agrupado, projetos e trechos |
| `leitura.html?a=<apelido>` | Um texto inteiro, com sumário, modo foco, notas do texto e "marcar como lido" |

A busca (`Ctrl K` ou `/`) funciona em todas as páginas e procura em trilhas,
textos, trechos e demos.

## Estrutura

```
site/
├── index.html · linguagens.html · snippets.html · playground.html
├── jogar.html · laboratorio.html · topico.html · leitura.html
├── manifesto.js          O QUE entra no site (trilhas, linguagens, demos) — edite aqui
├── gerar-dados.js        COMO o repositório vira dados — lê os arquivos e gera tudo
└── assets/
    ├── css/
    │   ├── base.css          tokens dos dois temas, reset, moldura e layout
    │   ├── componentes.css   menu lateral, botões, cartões, código, post-its, busca, rodapé
    │   ├── paginas.css       o que é próprio de cada página
    │   └── leitura.css       tipografia do texto de estudo e modo foco
    ├── js/
    │   ├── dados.js          GERADO — índice (trilhas, fichas, linguagens, demos, quiz)
    │   ├── codigos.js        GERADO — código de cada trecho + exemplos do laboratório
    │   ├── tema.js           claro/escuro — roda no <head>, antes da primeira pintura
    │   ├── realce.js         destacador de sintaxe caseiro (12 linguagens)
    │   ├── markdown.js       conversor de markdown caseiro
    │   ├── nucleo.js         utilitários, ícones, progresso de estudo (localStorage)
    │   ├── componentes.js    peças reutilizadas (janela de código, cartões, progresso)
    │   ├── layout.js         menu lateral, topo, rodapé, busca e painel de salvos
    │   ├── postits.js        o mural de post-its
    │   └── paginas/          um script por página
    └── conteudo/             GERADO — um .js por texto + os gráficos dos notebooks
```

## De onde vem o conteúdo

Nada é escrito à mão dentro de `dados.js`, `codigos.js` ou `assets/conteudo/`.
Tudo é gerado, a partir da raiz do repositório, por:

```bash
node modulo/site/gerar-dados.js
```

O script:

1. **Varre o repositório atrás de todo `.md` e `.ipynb`** e distribui cada um
   entre as trilhas pelas regras de pasta (`regras`, no manifesto). De cada
   texto tira título, resumo, número de palavras e tempo de leitura.
2. **Converte os notebooks em markdown**: célula de código vira bloco de
   código, a saída aparece logo abaixo e os gráficos são gravados como `.png`.
3. **Recorta os trechos de código** declarados no manifesto, por intervalo de
   linhas, por bloco de um `.md` ou pelo arquivo inteiro. O título dos arquivos
   de exemplo vem do comentário que abre cada um.
4. **Resolve os links entre textos**: `[capítulo 4](04-signals.md)` passa a
   abrir a leitura correspondente; o que não é texto abre no GitHub.
5. **Monta o quiz** com as perguntas de múltipla escolha que já existem nos
   resumos (`- [ ]` / `- [x]`).
6. **Monta o laboratório**: testa cada bloco de JavaScript dos resumos e guarda
   os que rodam sozinhos e imprimem alguma coisa.

Se um arquivo citado no manifesto sumir, ou um recorte sair do lugar (a trava
`contem`), o script **falha alto** — de propósito, para o site nunca mostrar
conteúdo errado sem ninguém notar. Com `--conferir` ele imprime a primeira e a
última linha de cada recorte feito à mão.

## Como mexer

- **Novo texto de estudo**: crie o `.md` na pasta da trilha e rode o gerador.
- **Nova trilha**: acrescente um objeto em `topicos` e uma linha em `regras`.
- **Novo trecho de código**: acrescente um item em `trechos` da trilha.
- **Nova demo no playground**: acrescente um item em `demos` apontando para o
  `.html` dela. Jogos ganham a seção "Como jogar" com o campo `comoUsar`.
- **Cores e tipografia**: tudo está em variáveis no topo de `assets/css/base.css`;
  o tema escuro redefine as mesmas variáveis logo abaixo.

## O que fica no navegador

O progresso de leitura, os itens salvos, os post-its, o histórico e o tema ficam
só no `localStorage` de quem está usando (chaves `estudos:*`): limpar os dados do
navegador apaga tudo, inclusive as notas. Não há servidor nem
conta. O Flexbox Miau guarda o próprio progresso em `flexbox-miau:v1`, e o site
apenas lê esse valor para mostrar quantos níveis já foram resolvidos.
