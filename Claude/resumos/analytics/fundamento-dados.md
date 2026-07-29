# Fundamentos de Python para Dados

> **Módulo:** Fundamentos de Python para Dados — 22 aulas • 03:29:24



## 1–2. Apresentação e Python para Dados

Python é uma linguagem **interpretada**, de **tipagem dinâmica** e **fortemente tipada**:

- **Interpretada** → o código é executado linha a linha, sem compilação prévia.
- **Tipagem dinâmica** → não se declara o tipo da variável; o Python descobre sozinho.
- **Fortemente tipada** → não mistura tipos incompatíveis silenciosamente (`"2" + 2` gera erro).

```python
x = 10        # o Python entende que é int
x = "texto"   # a mesma variável pode virar str
```

Por que Python em análise de dados: sintaxe simples, comunidade grande e um ecossistema pronto para dados — `pandas` (tabelas), `numpy` (cálculo numérico), `matplotlib`/`seaborn` (gráficos), `scikit-learn` (machine learning).

---

## 3. Introdução ao Colab

O **Google Colab** é um ambiente de notebooks Python que roda no navegador, sem instalação.

Conceitos principais:

| Conceito | O que é |
|---|---|
| Célula de código | Bloco onde se escreve e executa Python |
| Célula de texto | Bloco em Markdown, para anotações |
| Runtime (ambiente) | A máquina virtual que executa o código |
| Kernel/estado | As variáveis ficam na memória entre execuções |

Atalhos úteis:
- `Ctrl + Enter` → executa a célula
- `Shift + Enter` → executa e vai para a próxima
- `Ctrl + M B` → nova célula abaixo

```python
# Uma célula guarda o estado — a variável continua viva na célula seguinte
mensagem = "Olá, Colab!"
```

```python
print(mensagem)   # Olá, Colab!
```

Comandos especiais do notebook começam com `!` (shell) ou `%` (mágicos):

```python
!pip install pandas
%time soma = sum(range(1000000))
```

---

## 4. Comentários em Python

Comentários são ignorados pelo interpretador e servem para documentar o código.

```python
# Comentário de uma linha

x = 10  # comentário no fim da linha

"""
Comentário de múltiplas linhas
(na prática é uma string solta, muito usada como docstring)
"""
```

> Python **não** usa `//` nem `/* */` — isso é sintaxe de C, Java e JavaScript.

Docstring dentro de uma função:

```python
def dobro(x):
    """Retorna o dobro do número informado."""
    return x * 2
```

---

## 5. Variáveis e Tipos de Dados

### Criando variáveis

```python
nome = "Ana"        # str
idade = 28          # int
altura = 1.65       # float
ativo = True        # bool
nada = None         # NoneType
```

### Tipos primitivos

| Tipo | Exemplo | Descrição |
|---|---|---|
| `int` | `10`, `-3` | Número inteiro |
| `float` | `1.65`, `-0.5` | Número decimal |
| `str` | `"Ana"` | Texto |
| `bool` | `True`, `False` | Verdadeiro/falso |
| `NoneType` | `None` | Ausência de valor |

```python
type(idade)     # <class 'int'>
type(altura)    # <class 'float'>
type(nome)      # <class 'str'>
```

### Conversão de tipos (casting)

```python
int("10")       # 10
float("1.65")   # 1.65
str(28)         # "28"
int(3.9)        # 3    → trunca, não arredonda
bool(0)         # False
bool("")        # False
```

```python
"2" + 2         # TypeError: can only concatenate str to str
int("2") + 2    # 4
```

### Regras de nomes de variáveis

- Podem conter letras, números e `_`, mas **não podem começar com número**
- São **case sensitive**: `nome` ≠ `Nome`
- Não podem ser palavras reservadas (`if`, `for`, `class`, `def`…)

```python
nome_completo = "Ana"    # válido (snake_case, padrão em Python)
2nome = "Ana"            # SyntaxError
```

---

## 6. Saída de Dados

```python
print("Olá, mundo!")
print("Nome:", "Ana", "| Idade:", 28)   # vírgula insere espaço automático
```

### Parâmetros do `print()`

```python
print("a", "b", "c", sep="-")      # a-b-c      → separador
print("sem quebra", end=" ")       # não pula linha
print("continua aqui")             # sem quebra continua aqui
```

### Concatenação vs. vírgula

```python
idade = 28

print("Idade: " + str(idade))   # precisa converter para str
print("Idade:", idade)          # a vírgula aceita qualquer tipo
```

---

## 7. Entrada de Dados

A função `input()` lê o que o usuário digita e retorna **sempre uma string**.

```python
nome = input("Digite seu nome: ")
print("Olá,", nome)
```

### Convertendo a entrada

```python
idade = int(input("Digite sua idade: "))       # texto → inteiro
altura = float(input("Digite sua altura: "))   # texto → decimal

print(f"Você tem {idade} anos e mede {altura}m")
```

> Erro clássico: esquecer a conversão. `input()` retorna `"10"`, e `"10" + 5` gera `TypeError`.

```python
n = input("Número: ")
print(n * 3)         # se digitar 5 → "555" (repetiu a string!)
print(int(n) * 3)    # 15
```

---

## 8. Operadores Aritméticos

| Operador | Operação | Exemplo | Resultado |
|---|---|---|---|
| `+` | Soma | `7 + 2` | `9` |
| `-` | Subtração | `7 - 2` | `5` |
| `*` | Multiplicação | `7 * 2` | `14` |
| `/` | Divisão (sempre `float`) | `7 / 2` | `3.5` |
| `//` | Divisão inteira | `7 // 2` | `3` |
| `%` | Módulo (resto) | `7 % 2` | `1` |
| `**` | Potência | `7 ** 2` | `49` |

```python
print(10 / 3)    # 3.3333333333333335
print(10 // 3)   # 3
print(10 % 3)    # 1
print(2 ** 10)   # 1024
```

### Precedência
`()` → `**` → `*`, `/`, `//`, `%` → `+`, `-`

```python
2 + 3 * 4        # 14   → multiplicação primeiro
(2 + 3) * 4      # 20   → parênteses mudam a ordem
```

### Uso prático do `%`

```python
numero = 7
if numero % 2 == 0:
    print("Par")
else:
    print("Ímpar")     # Ímpar
```

---

## 9. Operadores Relacionais

Comparam dois valores e retornam sempre `True` ou `False`.

| Operador | Significado | Exemplo | Resultado |
|---|---|---|---|
| `==` | Igual a | `5 == 5` | `True` |
| `!=` | Diferente de | `5 != 3` | `True` |
| `>` | Maior que | `5 > 3` | `True` |
| `<` | Menor que | `5 < 3` | `False` |
| `>=` | Maior ou igual | `5 >= 5` | `True` |
| `<=` | Menor ou igual | `3 <= 5` | `True` |

```python
idade = 20
print(idade >= 18)      # True

print("ana" == "Ana")   # False → case sensitive
```

> `=` **atribui** um valor; `==` **compara**. Confundir os dois é o erro mais comum.

### Comparações encadeadas

```python
nota = 7.5
print(0 <= nota <= 10)   # True → forma pythônica
```

---

## 10. Operadores Lógicos

| Operador | O que faz | Exemplo |
|---|---|---|
| `and` | `True` se **ambas** as condições forem verdadeiras | `a and b` |
| `or` | `True` se **pelo menos uma** for verdadeira | `a or b` |
| `not` | Inverte o resultado | `not a` |

### Tabela verdade

| A | B | `A and B` | `A or B` | `not A` |
|---|---|---|---|---|
| True | True | True | True | False |
| True | False | False | True | False |
| False | True | False | True | True |
| False | False | False | False | True |

```python
idade = 25
tem_cnh = True

if idade >= 18 and tem_cnh:
    print("Pode dirigir")       # Pode dirigir

if idade < 18 or not tem_cnh:
    print("Não pode dirigir")
```

> Python usa `and`, `or`, `not` — **não** `&&`, `||`, `!` (esses são de C/Java/JavaScript).

### Valores "falsy"
São avaliados como `False`: `0`, `0.0`, `""`, `[]`, `{}`, `()`, `None`, `False`.

```python
nome = ""
if not nome:
    print("Nome vazio")   # Nome vazio
```

---

## 11. Operadores de Atribuição

| Operador | Equivale a | Exemplo (`x = 10`) | Resultado |
|---|---|---|---|
| `=` | — | `x = 10` | `10` |
| `+=` | `x = x + n` | `x += 5` | `15` |
| `-=` | `x = x - n` | `x -= 5` | `5` |
| `*=` | `x = x * n` | `x *= 2` | `20` |
| `/=` | `x = x / n` | `x /= 4` | `2.5` |
| `//=` | `x = x // n` | `x //= 3` | `3` |
| `%=` | `x = x % n` | `x %= 3` | `1` |
| `**=` | `x = x ** n` | `x **= 2` | `100` |

```python
contador = 0
contador += 1     # 1
contador += 1     # 2

texto = "Olá"
texto += " mundo"  # "Olá mundo" → funciona com strings também
```

### Atribuição múltipla

```python
a, b = 1, 2
a, b = b, a        # troca os valores: a=2, b=1

x = y = z = 0      # todos recebem 0
```

---

## 12. If e Else

Estrutura condicional: executa um bloco **se** a condição for verdadeira.

```python
idade = 20

if idade >= 18:
    print("Maior de idade")
else:
    print("Menor de idade")
```

Pontos essenciais:
- Os **dois pontos** `:` no fim da linha são obrigatórios.
- A **indentação** (4 espaços) define o bloco — não há chaves `{}` em Python.
- Indentação errada gera `IndentationError`.

```python
saldo = 100
valor = 150

if valor <= saldo:
    saldo -= valor
    print("Saque realizado")
else:
    print("Saldo insuficiente")   # Saldo insuficiente
```

### If em uma linha (operador ternário)

```python
idade = 20
status = "Maior" if idade >= 18 else "Menor"
print(status)   # Maior
```

---

## 13. If, Elif e Else

Quando há **mais de duas** possibilidades. O Python testa de cima para baixo e para no **primeiro** `True`.

```python
nota = 7.5

if nota >= 9:
    print("Excelente")
elif nota >= 7:
    print("Bom")           # Bom
elif nota >= 5:
    print("Regular")
else:
    print("Insuficiente")
```

> A ordem importa: se a primeira condição fosse `nota >= 5`, todos os aprovados cairiam em "Regular".

### Condicionais aninhados

```python
idade = 20
tem_cnh = False

if idade >= 18:
    if tem_cnh:
        print("Pode dirigir")
    else:
        print("Precisa tirar a CNH")   # Precisa tirar a CNH
else:
    print("Menor de idade")
```

---

## 14. Laço de Repetição FOR

Usado quando se sabe **quantas vezes** repetir, ou para percorrer uma coleção.

```python
for i in range(5):
    print(i)        # 0 1 2 3 4
```

### A função `range()`

```python
range(5)            # 0, 1, 2, 3, 4        → fim exclusivo
range(2, 6)         # 2, 3, 4, 5           → início, fim
range(0, 10, 2)     # 0, 2, 4, 6, 8        → início, fim, passo
range(10, 0, -1)    # 10, 9, 8, ..., 1     → contagem regressiva
```

### Percorrendo coleções

```python
carros = ["Fusca", "Gol", "Civic"]

for carro in carros:
    print(carro)

for i, carro in enumerate(carros):
    print(i, carro)      # 0 Fusca / 1 Gol / 2 Civic
```

### Acumulando valores

```python
vendas = [150, 200, 90, 310]
total = 0

for valor in vendas:
    total += valor

print(f"Total: R$ {total}")   # Total: R$ 750
```

### `for` com `else`
O `else` roda quando o laço termina **sem** `break`.

```python
for n in [1, 3, 5]:
    if n % 2 == 0:
        print("Achou um par")
        break
else:
    print("Nenhum par encontrado")   # Nenhum par encontrado
```

---

## 15. Laço de Repetição While

Usado quando **não se sabe** quantas repetições serão necessárias — repete **enquanto** a condição for verdadeira.

```python
contador = 1

while contador <= 5:
    print(contador)
    contador += 1     # ESSENCIAL: sem isso vira loop infinito
```

### Loop com condição de parada

```python
senha = ""

while senha != "1234":
    senha = input("Digite a senha: ")

print("Acesso liberado")
```

### `for` vs. `while`

| Situação | Estrutura |
|---|---|
| Número de repetições conhecido | `for` |
| Percorrer lista, string, dicionário | `for` |
| Repetir até uma condição mudar | `while` |
| Menu que roda até o usuário sair | `while` |

---

## 16. While True, Break e Continue

### `while True` — loop infinito controlado

```python
while True:
    opcao = input("Digite 'sair' para encerrar: ")
    if opcao == "sair":
        break              # única saída do loop
    print("Você digitou:", opcao)

print("Programa encerrado")
```

### `break` — interrompe o laço imediatamente

```python
for n in range(10):
    if n == 5:
        break
    print(n)      # 0 1 2 3 4
```

### `continue` — pula para a próxima iteração

```python
for n in range(6):
    if n % 2 != 0:
        continue      # ignora os ímpares
    print(n)          # 0 2 4
```

| Comando | Efeito |
|---|---|
| `break` | Sai do laço por completo |
| `continue` | Pula o resto da iteração atual e continua o laço |
| `pass` | Não faz nada (usado como espaço reservado) |

### Exemplo completo — menu

```python
while True:
    print("\n1 - Depositar | 2 - Sacar | 3 - Sair")
    opcao = input("Opção: ")

    if opcao == "3":
        print("Até logo!")
        break
    elif opcao not in ("1", "2"):
        print("Opção inválida")
        continue

    valor = float(input("Valor: "))
    print(f"Operação de R$ {valor:.2f} registrada")
```

---

## 17. Strings

Texto delimitado por aspas simples, duplas ou triplas.

```python
a = 'simples'
b = "duplas"
c = """múltiplas
linhas"""
```

### Operações básicas

```python
nome = "Ana"
sobrenome = "Paula"

nome + " " + sobrenome    # "Ana Paula"   → concatenação
nome * 3                  # "AnaAnaAna"   → repetição
len(nome)                 # 3             → tamanho
"An" in nome              # True          → verifica se contém
```

### Imutabilidade
Strings **não podem ser alteradas** no lugar — toda operação cria uma nova string.

```python
nome = "Ana"
nome[0] = "B"       # TypeError: 'str' object does not support item assignment
nome = "B" + nome[1:]   # "Bna" → cria uma nova
```

### Caracteres de escape

```python
print("Linha 1\nLinha 2")      # \n → quebra de linha
print("Col1\tCol2")            # \t → tabulação
print("Ele disse \"oi\"")      # \" → aspas literais
print("C:\\Users\\Ana")        # \\ → barra invertida
print(r"C:\Users\Ana")         # r"" → raw string, ignora escapes
```

---

## 18. Métodos de String

| Método | O que faz |
|---|---|
| `upper()` | Converte para maiúsculas |
| `lower()` | Converte para minúsculas |
| `title()` | Primeira letra de cada palavra em maiúscula |
| `capitalize()` | Só a primeira letra da frase em maiúscula |
| `strip()` | Remove espaços do início e do fim |
| `replace(a, b)` | Substitui ocorrências de `a` por `b` |
| `split(sep)` | Divide a string em uma **lista** |
| `join(lista)` | Junta uma lista em uma **string** |
| `find(x)` | Índice da primeira ocorrência (`-1` se não achar) |
| `count(x)` | Quantas vezes o trecho aparece |
| `startswith(x)` / `endswith(x)` | Verifica início/fim |

```python
texto = "  Análise de Dados  "

texto.strip()              # "Análise de Dados"
texto.strip().upper()      # "ANÁLISE DE DADOS"
texto.strip().lower()      # "análise de dados"
texto.replace("Dados", "Negócios")  # "  Análise de Negócios  "
```

### `split()` e `join()`

```python
frase = "python,sql,power bi"

lista = frase.split(",")        # ['python', 'sql', 'power bi']
" | ".join(lista)               # 'python | sql | power bi'

"Análise de Dados".split()      # ['Análise', 'de', 'Dados'] → separa por espaço
```

### Métodos de verificação

```python
"123".isdigit()      # True   → só números
"abc".isalpha()      # True   → só letras
"abc123".isalnum()   # True   → letras e/ou números
"  ".isspace()       # True   → só espaços
"Ana".islower()      # False
```

Uso prático — validando entrada:

```python
valor = input("Digite um número: ")

if valor.isdigit():
    print(int(valor) * 2)
else:
    print("Isso não é um número")
```

---

## 19. Percorrendo e Fatiando Strings

### Percorrendo

```python
for letra in "Python":
    print(letra)     # P y t h o n

for i, letra in enumerate("Ana"):
    print(i, letra)  # 0 A / 1 n / 2 a
```

### Índices

```python
texto = "Python"

texto[0]     # "P"   → primeiro caractere
texto[-1]    # "n"   → último
texto[5]     # "n"
texto[6]     # IndexError: string index out of range
```

### Fatiamento — `texto[início:fim:passo]`

```python
texto = "Análise de Dados"

texto[0:7]      # "Análise"
texto[:7]       # "Análise"          → do início
texto[11:]      # "Dados"            → até o fim
texto[-5:]      # "Dados"            → últimos 5 caracteres
texto[::2]      # "AáiedeDds"        → de 2 em 2
texto[::-1]     # "sodaD ed esilánA" → invertida
```

Exemplo prático — verificar palíndromo:

```python
palavra = "arara"
print(palavra == palavra[::-1])   # True
```

---

## 20. Formatação de Strings

### f-string (recomendada, Python 3.6+)

```python
nome = "Ana"
idade = 28

print(f"{nome} tem {idade} anos")            # Ana tem 28 anos
print(f"No ano que vem: {idade + 1}")        # No ano que vem: 29
```

### Formatando números

```python
valor = 1234.5678

f"{valor:.2f}"      # '1234.57'      → 2 casas decimais
f"{valor:,.2f}"     # '1,234.57'     → separador de milhar
f"R$ {valor:.2f}"   # 'R$ 1234.57'
f"{0.1567:.1%}"     # '15.7%'        → percentual
```

### Alinhamento e preenchimento

```python
f"{'Ana':<10}|"     # 'Ana       |'  → à esquerda
f"{'Ana':>10}|"     # '       Ana|'  → à direita
f"{'Ana':^10}|"     # '   Ana    |'  → centralizado
f"{7:03d}"          # '007'          → zeros à esquerda
```

### Outras formas (mais antigas)

```python
"{} tem {} anos".format(nome, idade)          # .format()
"{0} tem {1} anos".format(nome, idade)        # por posição
"%s tem %d anos" % (nome, idade)              # estilo antigo (%)
```

Exemplo em relatório:

```python
produtos = [("Notebook", 3500.0), ("Mouse", 89.9), ("Teclado", 249.99)]

for nome, preco in produtos:
    print(f"{nome:<12} R$ {preco:>10,.2f}")

# Notebook     R$   3,500.00
# Mouse        R$      89.90
# Teclado      R$     249.99
```

---

## 21–22. Quiz e Exercícios — pontos de atenção

| Armadilha | Correto |
|---|---|
| `input()` retorna número | Retorna **string**; converta com `int()`/`float()` |
| `=` para comparar | Use `==`; `=` é atribuição |
| `&&`, `||`, `!` | Use `and`, `or`, `not` |
| `//` ou `/* */` para comentar | Use `#` |
| `10 / 3` retorna `3` | Retorna `3.333...`; use `//` para inteiro |
| Esquecer o `:` no `if`/`for`/`while` | `SyntaxError` |
| Indentar errado | `IndentationError` |
| `while` sem incremento | Loop infinito |
| Alterar caractere de string | Strings são imutáveis; crie uma nova |
| `range(5)` inclui o 5 | Vai de `0` a `4` — o fim é exclusivo |

### Exercícios-tipo resolvidos

**Média de notas com classificação**

```python
n1 = float(input("Nota 1: "))
n2 = float(input("Nota 2: "))
media = (n1 + n2) / 2

if media >= 7:
    situacao = "Aprovado"
elif media >= 5:
    situacao = "Recuperação"
else:
    situacao = "Reprovado"

print(f"Média: {media:.1f} — {situacao}")
```

**Tabuada com `for`**

```python
n = int(input("Número: "))

for i in range(1, 11):
    print(f"{n} x {i:2d} = {n * i}")
```

**Contagem de vogais em um texto**

```python
texto = input("Digite uma frase: ").lower()
vogais = 0

for letra in texto:
    if letra in "aeiou":
        vogais += 1

print(f"A frase tem {vogais} vogais")
```

**Soma até o usuário digitar 0 (`while True`)**

```python
total = 0

while True:
    valor = float(input("Valor (0 para sair): "))
    if valor == 0:
        break
    total += valor

print(f"Total acumulado: R$ {total:.2f}")
```
