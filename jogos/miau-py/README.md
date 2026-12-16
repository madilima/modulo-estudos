# Miau.py

Jogo para aprender Python escrevendo **código de verdade**: em cada fase, o seu programa leva o gato até os peixes. São 24 fases que seguem a trilha de Python do Caderno Tech.

| Fase | Conceito |
|---|---|
| 1. Primeiros passos | Chamar funções |
| 2. Virando a esquina | Sequência de instruções |
| 3. Corredor de peixes | Laço `for` |
| 4. A escada | Criando funções com `def` |
| 5. A volta no tapete | Funções com parâmetro |
| 6. O módulo gato | Importação (`import`, `as`, `from ... import`) |
| 7. Até a parede | Laço `while` e sensores |
| 8. Peixe sim, peixe não | Condicional `if` |
| 9. Peixe à vista? | Operadores lógicos (`and`, `or`, `not`) |
| 10. Contando peixes | Variáveis e f-strings |
| 11. O gato confuso | Escopo de variáveis (fase de consertar código) |
| 12. Ida e volta | Funções que devolvem valor (`return`) |
| 13. O mapa do tesouro | Listas |
| 14. Dois bilhetes | Percorrendo duas listas com `zip` |
| 15. O tapete cheio | Laços aninhados |
| 16. O bilhete | Strings |
| 17. O caminho de volta | Listas como pilha (`append` e `pop`) |
| 18. Sem if nenhum | Dicionários (e funções como valores) |
| 19. Lista de pesca | `enumerate` e list comprehension |
| 20. O cardápio | Tuplas, `sorted` e `lambda` |
| 21. Sem medo de bater | `try` / `except` e `break` |
| 22. O pescador | Classes e objetos |
| 23. A escada sem fim | Recursão |
| 24. O labirinto | Desafio final: a regra da mão direita |

## Como jogar

- Escreva o código no editor e aperte **Rodar** (ou Ctrl + Enter). O gato faz exatamente o que o código manda.
- O gato sabe `andar(passos)`, `virar_direita()`, `virar_esquerda()`, `pegar()` e `miar(texto)`, e tem dois sensores: `tem_peixe()` e `parede_a_frente()`.
- Ao bater na parede, `andar()` lança a exceção `Parede`; ao pegar onde não há peixe, `pegar()` lança `SemPeixe`. As duas podem ser tratadas com `try`/`except`.
- Em algumas fases o gato precisa terminar na **caminha**.
- Em "O gato confuso" o código já vem pronto, com um bug para você consertar.
- Algumas fases têm **regras** (usar um `for`, criar uma função, não usar `if`) e **vários mapas**: o mesmo código precisa funcionar em todos, então não adianta decorar o caminho.
- Depois de 3 tentativas aparece o botão **Ver uma solução**.
- O progresso e o código de cada fase ficam salvos no navegador (chave `miau-py:v1`), pelo **id** da fase e não pela posição: fases novas podem entrar no meio sem bagunçar o que já foi feito. Um progresso no formato antigo (por posição) é convertido sozinho.

## Como funciona por dentro

```
jogo.js ── código + fase ──▶ trabalhador.js (Web Worker)
   ▲                              │  Pyodide: Python compilado para WebAssembly
   │                              ▼
   └──── lista de ações ◀──── motor.py: roda o código num mundo simulado
         (andar, virar, pegar...)
```

| Arquivo | Papel |
|---|---|
| `motor.py` | O mundo do jogo em Python: o tabuleiro, as funções do gato, os limites e os erros em português. Também confere as regras da fase lendo a **árvore do código** com o módulo `ast` |
| `trabalhador.js` | Carrega o Pyodide num Web Worker e roda o motor fora da página |
| `jogo.js` | A tela: editor, animação das ações, mensagens e progresso |
| `niveis.js` | As 24 fases: texto, código inicial, mapas, regras e uma solução |
| `verificar.py` | Testa todas as fases com o mesmo motor |

Algumas decisões:

- **O código roda num Web Worker.** Um `while True: pass` travaria a página inteira; no worker, ele trava só o worker, que é descartado depois de 6 segundos.
- **Primeiro roda, depois anima.** O código executa de uma vez num mundo simulado e devolve a lista de ações; a tela só reproduz essa lista. Assim a animação nunca atrasa o Python, e erros (bater na parede, pegar onde não há peixe) aparecem no ponto exato.
- **Limites contra laços infinitos que mexem no gato:** 800 ações e 5.000 consultas aos sensores por mapa. O erro do limite herda de `BaseException`, e não de `Exception`, para que um `except Exception` no código do jogador não consiga engoli-lo.
- **As regras da fase são conferidas na árvore do código** (`ast.walk`), e não procurando texto: um `for` escrito num comentário não conta.
- **Erros em português, com a linha:** a linha vem do *traceback*, filtrada para o arquivo do jogador.

O Pyodide vem do CDN jsDelivr (versão 0.29.5): na primeira vez são cerca de 10 MB, e depois o navegador guarda em cache.

## Para testar as fases

```bash
python3 jogos/miau-py/verificar.py
```

O script roda a solução de cada fase (precisa resolver todos os mapas e regras) e confere que o código inicial **não** resolve a fase sozinho. Precisa do Node só para ler o `niveis.js`. O motor e as soluções funcionam do Python 3.9 em diante; no navegador, o Pyodide 0.29 roda o Python 3.13.
