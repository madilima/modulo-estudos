# Hello, World! Quiz de inglês

Quiz de múltipla escolha para praticar o que está nas aulas de [idiomas/ingles](../../idiomas/ingles/README.md), do verbo *to be* ao inglês técnico. São 164 perguntas em 22 temas.

| Tema | Aula | Perguntas |
|---|---|---|
| Verbo *to be* | 01 | 7 |
| Artigos | 02 | 8 |
| Plural e demonstrativos | 03 | 7 |
| Possessivos | 04 | 7 |
| Números, horas e datas | 05 | 7 |
| Presente simples | 06 | 8 |
| *There is* e preposições | 07 | 7 |
| Presente contínuo | 08 | 7 |
| Passado simples | 09 | 9 |
| Futuro: *will* e *going to* | 10 | 7 |
| Comparativos e superlativos | 11 | 7 |
| Modais | 12 | 8 |
| *Some, any, much, many* | 13 | 7 |
| Present perfect | 14 | 8 |
| Condicionais | 15 | 8 |
| Voz passiva | 16 | 7 |
| Phrasal verbs | 17 | 8 |
| Vocabulário de programação | 18 | 8 |
| Documentação e erros | 19 | 7 |
| Commits, PRs e code review | 20 | 7 |
| Reuniões e entrevistas | 21 | 7 |
| Falsos cognatos | README | 8 |

## Como jogar

1. Marque os temas e escolha o tamanho da rodada (10, 20 ou todas).
2. Responda clicando na alternativa ou com as teclas **1** a **4**. **Enter** passa para a próxima.
3. Depois de cada resposta aparece a explicação da regra.
4. No fim, a tela mostra os erros com a resposta certa, e o botão **Refazer os erros** monta uma rodada só com eles.

As perguntas que você ainda não acertou entram primeiro nas rodadas. O progresso (perguntas dominadas e recorde) fica salvo no navegador.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `perguntas.js` | Os temas e o banco de perguntas. A primeira alternativa é sempre a certa; o jogo embaralha. |
| `jogo.js` | A lógica das telas, da pontuação e do progresso salvo (mesma base do quiz de espanhol). |
| `estilo.css` | O visual, com tema claro e escuro automáticos. |

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo e escreva a explicação. Não renumere os `id` antigos: o progresso salvo usa esses nomes.
