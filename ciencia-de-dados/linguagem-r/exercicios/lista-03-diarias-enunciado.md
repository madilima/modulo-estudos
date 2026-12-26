# Lista 03: análise exploratória de diárias e PIB (enunciado)

> Roteiro em R: [lista-03-diarias.R](lista-03-diarias.R) · Teoria: [capítulo 7](../capitulos/07-estatistica.md), [capítulo 12](../capitulos/12-graficos-basicos-r-base.md) e [capítulo 13](../capitulos/13-graficos-lattice.md)

O arquivo `dados.csv` traz o valor empenhado em diárias por municípios gaúchos e o PIB de cada um:

| Coluna | O que guarda |
|--------|--------------|
| `CODIGO` | código do município |
| `MUNICIPIO` | nome do município |
| `PIB` | PIB do município |
| `VALOREMPENHO` | valor empenhado em diárias |

**Execute um processo de análise exploratória para conhecer e entender estes dados**, em R ou em Python.

> 📌 *Empenho* é a reserva que o governo faz no orçamento antes de pagar uma despesa. *Diária* é o valor pago ao servidor que viaja a trabalho.

## Perguntas para guiar a análise

1. Quantas linhas e colunas há? Os tipos estão certos? Há `NA` ou municípios repetidos?
2. Como o PIB e o empenho se distribuem? A média e a mediana são parecidas?
3. Quais municípios são *outliers*? São erros ou só cidades grandes?
4. Quem mais empenha em diárias, em valor absoluto?
5. PIB e empenho andam juntos? A correlação muda sem os *outliers*?
6. Quem mais empenha **em relação ao PIB**? A lista é a mesma da pergunta 4?

> 💡 `CODIGO` é um número, mas funciona como nome: não faz sentido tirar a média dele.

## Como rodar

O `dados.csv` é material do curso e **não está neste repositório**. Copie o arquivo para `dados/dados.csv` e rode o roteiro a partir da pasta `linguagem-r`. Se o R ler tudo em uma coluna só, troque o `sep` no início do script.

> 📌 Exercício "Faça você mesmo" (R/Python) da Formação Cientista de Dados.
