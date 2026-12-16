# Flexbox Miau

Jogo para treinar CSS flexbox, inspirado no [Flexbox Froggy](https://flexboxfroggy.com/). Em cada nível você escreve CSS para levar cada gato até o novelo de lã da mesma cor. São 33 níveis, do `justify-content` até um desafio final que junta tudo.

## Como jogar

Abra o `index.html` direto no navegador (dois cliques no arquivo) ou suba um servidor local na raiz do repositório:

```bash
python3 -m http.server 5502 -d jogos/flexbox-miau
```

Depois acesse http://localhost:5502. A configuração `flexbox-miau` do `.claude/launch.json` faz a mesma coisa.

- Clique no nome de uma propriedade nas instruções para ver os valores que ela aceita.
- Quando todos os gatos chegam aos novelos, eles pulam e o botão **Próximo** acende. Apertar Enter também avança.
- O menu "Nível X de 33" mostra os níveis resolvidos e permite pular para qualquer um.
- O progresso e as respostas ficam salvos no `localStorage` do navegador. Os níveis 25 a 32 entraram depois, antes do desafio final; um progresso salvo antes disso é convertido sozinho (o desafio final, que era o 25, passa a ser o 33).

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Estrutura da página: painel de instruções, editor e o tapete |
| `estilo.css` | Visual do jogo, desenhos dos gatos e dos novelos, animações e versão de celular |
| `niveis.js` | Os 33 níveis e a lista de valores de cada propriedade |
| `jogo.js` | Lógica: lê o CSS digitado, aplica nos gatos e confere se cada um chegou ao novelo |

## Como funciona por dentro

O tapete tem duas camadas do mesmo tamanho, uma em cima da outra:

- `#novelos` recebe o CSS da **solução** do nível;
- `#tapete` (os gatos) recebe o CSS que **você** digita.

A cada tecla, o `jogo.js`:

1. separa o texto em declarações (`propriedade: valor`) e valida cada uma com `CSS.supports()`. Só propriedades de flexbox são aceitas, e erros como um `;` esquecido viram avisos embaixo do editor;
2. aplica as declarações válidas nos gatos com `element.style.setProperty()`;
3. mede cada gato e cada novelo com `getBoundingClientRect()`. Se todo gato estiver na mesma posição e no mesmo tamanho de um novelo da mesma cor, o nível está resolvido;
4. anima os gatos da posição antiga até a nova (técnica FLIP: mede antes, aplica o CSS, mede depois e anima a diferença com `element.animate()`).

## Criando um nível novo

Adicione um objeto no array `NIVEIS` do `niveis.js`:

```js
{
  titulo: 'justify-content',
  instrucoes: `<p>Use [[justify-content]] para levar o gato até o novelo.</p>`,
  gatos: [L, C],                       // laranja, cinza (ou P para preto)
  blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
  solucao: 'justify-content: flex-end;',
}
```

`[[nome]]` vira um botão com os valores da propriedade, e trechos entre crases viram `<code>`. Para um nível em que o CSS vai em um item, use dois blocos: o `#tapete` sem `editavel` e um bloco como `{ seletor: '.cinza', editavel: true }`.

## Gabarito

<details>
<summary>Mostrar as respostas (tente antes!)</summary>

Muitos níveis aceitam mais de uma resposta. Estas são as respostas usadas para posicionar os novelos.

| Nível | Resposta |
| --- | --- |
| 1 | `justify-content: flex-end;` |
| 2 | `justify-content: center;` |
| 3 | `justify-content: space-around;` |
| 4 | `justify-content: space-between;` |
| 5 | `align-items: flex-end;` |
| 6 | `justify-content: center;` `align-items: center;` |
| 7 | `justify-content: space-around;` `align-items: flex-end;` |
| 8 | `flex-direction: row-reverse;` |
| 9 | `flex-direction: column;` |
| 10 | `flex-direction: row-reverse;` `justify-content: flex-end;` |
| 11 | `flex-direction: column;` `justify-content: flex-end;` |
| 12 | `flex-direction: column-reverse;` `justify-content: space-between;` |
| 13 | `flex-direction: row-reverse;` `justify-content: center;` `align-items: flex-end;` |
| 14 | `.cinza { order: 1; }` |
| 15 | `.laranja { order: -1; }` |
| 16 | `.preto { align-self: flex-end; }` |
| 17 | `.cinza { order: 1; align-self: flex-end; }` |
| 18 | `flex-wrap: wrap;` |
| 19 | `flex-direction: column;` `flex-wrap: wrap;` |
| 20 | `flex-flow: column wrap;` |
| 21 | `align-content: flex-start;` |
| 22 | `align-content: flex-end;` |
| 23 | `align-content: center;` |
| 24 | `gap: 40px;` |
| 25 | `justify-content: space-evenly;` |
| 26 | `justify-content: flex-end;` `align-items: flex-end;` |
| 27 | `.cinza { align-self: center; }` |
| 28 | `.preto { order: -1; }` |
| 29 | `flex-wrap: wrap-reverse;` |
| 30 | `row-gap: 10px;` `column-gap: 40px;` |
| 31 | `justify-content: center;` `align-content: space-evenly;` |
| 32 | `flex-flow: column wrap;` `justify-content: center;` `align-content: space-between;` |
| 33 | `flex-flow: row-reverse wrap-reverse;` `justify-content: center;` `align-content: space-between;` |

</details>
