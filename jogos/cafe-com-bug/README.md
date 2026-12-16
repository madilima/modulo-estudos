# Café com Bug

Jogo de Java com 20 desafios de dois tipos:

- **Qual é a saída?** Leia o programa e escolha exatamente o que ele imprime.
- **Caça ao bug.** O programa não compila, para no meio ou imprime a coisa errada. Clique na linha do problema e depois diga o motivo.

Cada resposta vem com a explicação e, nos bugs, com o código corrigido.

| # | Desafio | Tipo | Conceito |
|---|---|---|---|
| 1 | Pizza para dois | saída | Divisão de inteiros |
| 2 | Gritando o nome | saída | String é imutável |
| 3 | Somando de 1 a 3 | bug de compilação | Variável local sem valor |
| 4 | A letra seguinte | saída | `char` também é número |
| 5 | Antes ou depois? | saída | `x++` e `++x` |
| 6 | Maioridade | bug de compilação | `=` não é `==` |
| 7 | Média das notas | bug de execução | Índice fora do array |
| 8 | Três cafés iguais? | saída | `==` e `equals` em String |
| 9 | A média que não quebra | bug de lógica | Divisão inteira escondida |
| 10 | Fim de semana? | bug de lógica | `switch` sem `break` |
| 11 | Um a mais que o máximo | saída | Estouro de `int` |
| 12 | Dez centavos mais vinte | saída | `double` × `BigDecimal` |
| 13 | O apelido | bug de execução | `NullPointerException` |
| 14 | O som do bicho | saída | Polimorfismo |
| 15 | Quem fala? | saída | Sobrecarga |
| 16 | Abrindo uma conta | bug de compilação | Classe abstrata |
| 17 | Números iguais, objetos diferentes | saída | `Integer` e `==` |
| 18 | Tirando o 1 | saída | `remove(int)` × `remove(Object)` |
| 19 | Limpando a lista | bug de execução | Remover durante o for-each |
| 20 | Dois pontos iguais | saída | `equals` sem `hashCode` |

Os temas conversam com a trilha de Java e Orientação a Objetos e com os projetos do caderno (o Meu Caixa usa `BigDecimal` e classe abstrata; o Lê+, enum e regras de domínio).

## Como jogar

- Nos desafios de saída, uma alternativa errada fica marcada e você tenta de novo.
- Na caça ao bug, clicar na linha onde o erro **aparece**, mas que não é a **causa**, dá uma dica em vez de contar como erro: é a diferença entre sintoma e causa.
- A xícara no topo enche conforme você resolve os desafios. O jogo também conta quantos você acertou de primeira.
- O progresso fica salvo no navegador (chave `cafe-com-bug:v1`).

## Por que dá para confiar nas respostas

Cada programa do jogo foi **compilado e executado no Java 17** pelo script `verificar.js`:

```bash
node jogos/cafe-com-bug/verificar.js
```

| Tipo | O que o script confere |
|---|---|
| Qual é a saída? | A saída real é exatamente a alternativa marcada como certa, e nenhuma outra alternativa é igual a ela |
| Bug de compilação | O `javac` recusa o programa apontando a linha do bug |
| Bug de execução | O programa para com a exceção indicada, passando pela linha do sintoma |
| Bug de lógica | O programa roda, mas imprime outra coisa (e o jogo mostra essa saída real) |
| Todos os bugs | A versão corrigida compila, roda e imprime o esperado |

A linha do bug é marcada por um pedaço do texto dela (`bug: 'i <= notas.length'`), e não por número: se o programa mudar, o script avisa em vez de apontar a linha errada.

## Arquivos

| Arquivo | Papel |
|---|---|
| `desafios.js` | Os 20 desafios: código, alternativas, motivos, explicação e correção |
| `jogo.js` | A tela, o realce de sintaxe de Java e o progresso |
| `verificar.js` | Compila e roda todos os desafios |
