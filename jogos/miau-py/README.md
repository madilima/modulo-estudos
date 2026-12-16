# Miau.py

Jogo para aprender Python escrevendo **código de verdade**: em cada fase, o seu programa leva o gato até os peixes. São 13 fases que seguem a trilha de Python do Caderno Tech.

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
| 9. Contando peixes | Variáveis e f-strings |
| 10. O mapa do tesouro | Listas |
| 11. O bilhete | Strings |
| 12. Sem if nenhum | Dicionários (e funções como valores) |
| 13. O labirinto | Desafio final: a regra da mão direita |

## Como jogar

- Escreva o código no editor e aperte **Rodar** (ou Ctrl + Enter). O gato faz exatamente o que o código manda.
- O gato sabe `andar(passos)`, `virar_direita()`, `virar_esquerda()`, `pegar()` e `miar(texto)`, e tem dois sensores: `tem_peixe()` e `parede_a_frente()`.
- Algumas fases têm **regras** (usar um `for`, criar uma função, não usar `if`) e **vários mapas**: o mesmo código precisa funcionar em todos, então não adianta decorar o caminho.
- Depois de 3 tentativas aparece o botão **Ver uma solução**.
- O progresso e o código de cada fase ficam salvos no navegador (chave `miau-py:v1`).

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
| `niveis.js` | As 13 fases: texto, código inicial, mapas, regras e uma solução |
| `verificar.py` | Testa todas as fases com o mesmo motor |

Algumas decisões:

- **O código roda num Web Worker.** Um `while True: pass` travaria a página inteira; no worker, ele trava só o worker, que é descartado depois de 6 segundos.
- **Primeiro roda, depois anima.** O código executa de uma vez num mundo simulado e devolve a lista de ações; a tela só reproduz essa lista. Assim a animação nunca atrasa o Python, e erros (bater na parede, pegar onde não há peixe) aparecem no ponto exato.
- **Limites contra laços infinitos que mexem no gato:** 800 ações e 5.000 consultas aos sensores por mapa.
- **As regras da fase são conferidas na árvore do código** (`ast.walk`), e não procurando texto: um `for` escrito num comentário não conta.
- **Erros em português, com a linha:** a linha vem do *traceback*, filtrada para o arquivo do jogador.

O Pyodide vem do CDN jsDelivr (versão 0.29.5): na primeira vez são cerca de 10 MB, e depois o navegador guarda em cache.

## Para testar as fases

```bash
python3 jogos/miau-py/verificar.py
```

O script roda a solução de cada fase (precisa resolver todos os mapas e regras) e confere que o código inicial **não** resolve a fase sozinho. Precisa do Node só para ler o `niveis.js`.
