# Site de estudos & portfólio

Site estático em JavaScript puro (sem framework, sem build, sem dependências)
que apresenta o conteúdo da pasta `formacao` como um portfólio.

O layout segue a lógica de um portfólio de fotografia — fundo escuro, tipografia
editorial, galeria em grade e abertura em tela cheia — mas **no lugar das fotos
entram trechos de código** recortados dos arquivos reais do repositório.

## Como abrir

Basta abrir `index.html` no navegador. Nenhum servidor é necessário: todos os
scripts e estilos são locais e o conteúdo vem de arquivos `.js`, não de `fetch`.

Se preferir servir por HTTP:

```bash
python -m http.server 8123
```

## As três páginas

| Página | O que faz |
|--------|-----------|
| `index.html` | Hero, sobre e as seções na ordem material de estudo → exemplos → códigos, seguidas de projetos publicados, GitHub e contato |
| `topico.html?t=javascript` | Um tópico, na mesma ordem: material de estudo, exemplos e códigos |
| `leitura.html?a=modulo-javascript-resumo` | Um texto de estudo inteiro, com sumário lateral e navegação entre textos |

## Estrutura

```
site/
├── index.html            página inicial
├── topico.html           página de um tópico
├── leitura.html          página de leitura de um texto .md
├── gerar-dados.js        lê o repositório e gera tudo o que o site consome
├── assets/
│   ├── css/estilo.css    folha de estilo única
│   ├── prints/           imagens dos projetos publicados (veja o LEIA-ME de lá)
│   ├── conteudo/         GERADO — um .js por texto de estudo (233) + os gráficos dos notebooks
│   └── js/
│       ├── dados.js      GERADO — índice do site (tópicos, trechos, projetos, fichas)
│       ├── realce.js     destacador de sintaxe caseiro (js, java, cpp, python, sql, html)
│       ├── markdown.js   conversor de markdown para HTML, também caseiro
│       ├── comum.js      navegação, animação de entrada, lupa de código e cópia
│       ├── app.js        monta a página inicial
│       ├── topico.js     monta a página de tópico
│       └── leitura.js    monta a página de leitura
```

## De onde vem o conteúdo

Nada é escrito à mão dentro de `dados.js` nem de `assets/conteudo/`. Tudo é
gerado por:

```bash
node site/gerar-dados.js
```

O script faz três coisas:

1. **Recorta os trechos de código** descritos no manifesto (a lista `topicos`,
   dentro do próprio arquivo), de duas formas:
   - `linhas: [10, 45]` — esse intervalo de um arquivo `.js`, `.java` ou `.py`;
   - `bloco: 2` — o terceiro bloco ` ``` ` de um arquivo `.md`.
2. **Varre o repositório atrás de todo `.md` e todo `.ipynb`** e distribui
   cada um entre os tópicos pelas regras de pasta (`REGRAS`, no topo do
   arquivo). De cada texto ele tira título, resumo, número de palavras e tempo
   de leitura.
3. **Converte os notebooks em markdown**: célula de texto vira texto, célula de
   código vira bloco de código e a saída da execução aparece logo abaixo. Os
   gráficos são gravados como `.png` em `assets/conteudo/imagens/` — embutir o
   base64 no texto deixaria cada arquivo com vários MB.
4. **Extrai coleções de código** dos arquivos listados em `trechosDeArquivos`,
   como o do LeetCode: cada bloco vira um trecho, com o nome do problema tirado
   do título da seção.
5. **Grava cada texto em `assets/conteudo/<apelido>.js`**, carregado só quando
   alguém abre aquela leitura.

Se o código ou os resumos mudarem, rode o script de novo e o site acompanha.
Se um arquivo for renomeado ou um intervalo deixar de existir, o script falha
alto — de propósito, para não exibir conteúdo desatualizado sem ninguém notar.

A pasta `module/` é ignorada: ela é a versão antiga de `modulo/` (o commit
"Trocando pastas" moveu o conteúdo), e indexar as duas mostraria tudo em dobro.

## Tópicos

| # | Tópico | Origem no repositório |
|---|--------|-----------------------|
| 01 | Big Data | `big_data/` |
| 02 | Data Analytics | `analytics/` |
| 03 | Python | `analytics/python/` |
| 04 | Orientação a Objetos | `modulo/orientacao-objetos/` |
| 05 | Banco de Dados | `modulo/banco_dados/` |
| 06 | JavaScript | `modulo/javascript/` |
| 07 | HTML & CSS | `modulo/HTML/` |
| 08 | Algoritmos | `leetcode/` |
| 09 | Fundamentos da Web | `Claude/resumos/` |

## Como mexer

- **Adicionar um texto de estudo**: crie o `.md` na pasta do tópico e rode o
  gerador. Ele entra na lista sozinho.
- **Adicionar um tópico**: acrescente um objeto na lista `topicos` e uma linha
  em `REGRAS` apontando a pasta.
- **Adicionar um trecho de código**: acrescente um item em `trechos` do tópico.
- **Adicionar um print de projeto**: salve a imagem em `assets/prints/` com o
  apelido do projeto (veja `assets/prints/LEIA-ME.md`).
- **Adicionar um projeto publicado**: acrescente um item na lista `publicados`,
  com `repositorio` e, se estiver no ar, `site`.
