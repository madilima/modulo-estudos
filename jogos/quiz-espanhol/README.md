# ¡Olé! Quiz de espanhol

Quiz de múltipla escolha para praticar o que está nas aulas de [idiomas/espanhol](../../idiomas/espanhol/README.md). São 107 perguntas em 14 temas.

| Tema | Aula | Perguntas |
|---|---|---|
| Artigos | 01 e 02 | 8 |
| Demonstrativos e possessivos | 03 e 04 | 7 |
| Presente | 07 | 7 |
| Verbos reflexivos | 08 | 8 |
| Verbos como *gustar* | 09 | 8 |
| Pretérito indefinido | 10 | 10 |
| Pretérito perfecto | 11 | 8 |
| Pretérito imperfecto | 12 | 8 |
| Pluscuamperfecto | 13 | 6 |
| *Ir a* + infinitivo | 14 | 6 |
| Futuro simple | 15 | 7 |
| Condicional | 16 | 8 |
| *Tener que* / *hay que* | 17 | 6 |
| Falsos amigos e gênero | README | 10 |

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
| `jogo.js` | A lógica das telas, da pontuação e do progresso salvo. |
| `estilo.css` | O visual, com tema claro e escuro automáticos. |

Para acrescentar uma pergunta, copie uma linha de `perguntas.js`, dê um `id` novo e escreva a explicação. Não renumere os `id` antigos: o progresso salvo usa esses nomes.
