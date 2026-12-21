# Ateliê R

Jogo para aprender **gráficos em R** escrevendo código de verdade: na parede fica o quadro-modelo, e o seu código pinta o quadro ao lado. São 15 fases, que acompanham o [capítulo 12 da trilha de R](../../ciencia-de-dados/linguagem-r/capitulos/12-graficos-basicos-r-base.md) e o [resumo de visualização](../../ciencia-de-dados/fundamentos/visualizacao-graficos-dashboards.md), e um modo livre para testar qualquer gráfico.

| Fase | Conceito |
|---|---|
| 1. O primeiro quadro | Histograma com `hist()` |
| 2. A plaquinha do quadro | `main`, `xlab`, `ylab` e `col` |
| 3. De perto, mais detalhes | Número de faixas (`breaks`) |
| 4. Sem os degraus | Curva de densidade |
| 5. A curva que sumiu | Densidade sobre o histograma (fase de consertar código) |
| 6. Cada ponto, uma árvore | Dispersão com `plot()` |
| 7. A plaquinha errada | Rótulos trocados (fase de consertar código) |
| 8. O pincel certo | Símbolo do ponto (`pch`) |
| 9. Ligue os pontos | Linha e o argumento `type` |
| 10. Os carros escondidos | Sobreposição e `jitter()` |
| 11. Duas tintas | Cor por categoria |
| 12. O que é cada cor? | `legend()` |
| 13. Três caixas | Boxplot por grupo |
| 14. Adeus, pizza | Barras ordenadas no lugar da pizza |
| 15. A exposição | Desafio final: um painel com `par(mfrow)` |

## Como jogar

- Escreva o código e aperte **Rodar** (ou Ctrl + Enter). O seu gráfico aparece no quadro de baixo, e o que o R imprime, no console.
- O gráfico **não precisa ser idêntico** ao modelo: títulos, textos e cores são escolha sua. O que conta é o que a fase pede.
- Quando ainda não deu, a mensagem diz o que falta. Os erros mais comuns do R aparecem em português, com a linha.
- Depois de 3 tentativas aparece o botão **Ver uma solução**.
- A **Tela em branco**, no menu de fases, é o modo livre: qualquer código, sem conferência.
- **Baixar imagem** salva o seu gráfico em PNG.
- O progresso e o código de cada fase ficam salvos no navegador (chave `atelie-r:v1`).

## Como funciona por dentro

| Arquivo | Papel |
|---|---|
| `motor.R` | Roda o código, traduz os erros e confere o gráfico |
| `jogo.js` | A tela: editor, quadros, mensagens e progresso |
| `fases.js` | As 15 fases: texto, código inicial, solução e a conferência, escrita em R |
| `verificar.js` | Testa todas as fases com o R da máquina |

Algumas decisões:

- **R de verdade no navegador.** O [WebR](https://docs.r-wasm.org/webr/latest/) (versão 0.6.1) é o R compilado para WebAssembly. Ele vem da internet na primeira vez, e depois o navegador guarda em cache. Só o R base está disponível, sem `ggplot2`.
- **A conferência não compara imagens.** O motor embrulha funções como `hist()` e `plot()` para anotar com que argumentos foram chamadas, e cada fase examina essas anotações. Assim `plot(trees$Girth, trees$Volume)` e `plot(Volume ~ Girth, data = trees)` valem o mesmo.
- **O modelo é pintado na hora,** rodando a solução da fase no mesmo R.
- **Laço infinito não trava a página.** O R roda num Web Worker; depois de 10 segundos ele é descartado, e outro começa.

## Para testar as fases

```bash
node jogos/atelie-r/verificar.js
```

Precisa do Node e do R instalados. O script confere que a solução de cada fase passa, que o código inicial não passa, e que outras respostas válidas e erros comuns recebem a mensagem certa.
