# Funções na prática: Faça você mesmo

Revisão rápida das quatro formas de função vistas em aula e três exercícios para fixar, com gabarito comentado.

## Revisão

### Sem parâmetro

```python
def imprime():
    print("esta é uma função")

imprime()
# esta é uma função
```

### Com parâmetro

```python
def imprime(n):
    print(n)

imprime("Impressão deste texto")
# Impressão deste texto
```

### Com retorno

```python
def potencia(n):
    return n * n

x = potencia(3)
print(x)
# 9
```

`print` **mostra** um valor na tela; `return` **devolve** o valor para quem chamou, que pode guardar numa variável, somar, comparar... Uma função sem `return` devolve `None`.

### Com valor padrão (default)

```python
def intervalo(inic=1, fim=10):
    for numero in range(inic, fim + 1):
        print(numero, end=" ")
    print()

intervalo(1, 10)   # 1 2 3 4 5 6 7 8 9 10
intervalo(3, 6)    # 3 4 5 6
intervalo(fim=4)   # 1 2 3 4   (inic usa o padrão, 1)
intervalo()        # 1 2 3 4 5 6 7 8 9 10
```

> **Pegadinha:** na versão da aula, o laço era `for inic in range(1, fim+1)`. Funciona para `intervalo(1, 10)`, mas ignora o parâmetro `inic`: `intervalo(3, 6)` imprimiria de 1 a 6. O `range` precisa **usar** o parâmetro, `range(inic, fim + 1)`, e a variável do laço deve ter outro nome para não apagar o valor recebido.

E repare: `x = intervalo(1, 10)` guarda `None` em `x`, porque a função imprime mas não retorna nada.

## Exercícios

### Exercício 1: amplitude

Faça um programa que tenha uma função chamada `amplitude`. A função deve receber uma lista e imprimir a amplitude. Crie também um código para testar sua função.

> **Amplitude** é a diferença entre o maior e o menor valor de um conjunto: em `[12, 4, 25, 9]`, é `25 − 4 = 21`. É a medida de dispersão mais simples da estatística.

<details>
<summary>Ver uma solução</summary>

```python
def amplitude(lista):
    if not lista:
        print("A lista está vazia: não há amplitude.")
        return
    print(f"Amplitude: {max(lista) - min(lista)}")


# testes
amplitude([12, 4, 25, 9])   # Amplitude: 21
amplitude([7])              # Amplitude: 0
amplitude([-3, 10])         # Amplitude: 13
amplitude([])               # A lista está vazia: não há amplitude.
```

- `max` e `min` já existem no Python: não precisa ordenar a lista.
- Teste os casos de borda: um elemento só (amplitude 0), números negativos e lista vazia. Sem o `if`, `max([])` daria `ValueError`.
- O `return` sozinho encerra a função mais cedo.

</details>

### Exercício 2: string na vertical

Faça uma função que receba uma string e imprima esta string na forma vertical. Por exemplo, se receber `python`, deve imprimir uma letra por linha. Dica: uma string do Python funciona como uma lista! Crie também um código para testar sua função.

<details>
<summary>Ver uma solução</summary>

```python
def vertical(texto):
    for letra in texto:
        print(letra)


vertical("python")
# p
# y
# t
# h
# o
# n
```

O `for` percorre a string letra por letra, como faria com os itens de uma lista. Outras formas, só para comparar:

```python
print("\n".join("python"))          # junta as letras com quebra de linha

for i in range(len("python")):      # pelo índice, como numa lista
    print("python"[i])
```

</details>

### Exercício 3: frete pelo peso

Crie um programa que leia o peso de uma carga em números inteiros. Se o peso for até 10 kg, informe que o valor será de R$ 50,00. Entre 11 e 20 kg, informe que o valor será de R$ 80,00. Se for maior que 20, informe que o transporte não é aceito. Teste vários pesos.

<details>
<summary>Ver uma solução</summary>

Separar a **regra** (uma função que devolve o valor) da **conversa com o usuário** (`input` e `print`) deixa a regra fácil de testar:

```python
def valor_do_frete(peso):
    """Devolve o valor do frete, ou None se o transporte não é aceito."""
    if peso <= 0:
        return None
    if peso <= 10:
        return 50.0
    if peso <= 20:
        return 80.0
    return None


# testes: os limites de cada faixa são os casos mais importantes
for peso in [1, 10, 11, 20, 21, 0]:
    print(peso, valor_do_frete(peso))
# 1 50.0
# 10 50.0
# 11 80.0
# 20 80.0
# 21 None
# 0 None

assert valor_do_frete(10) == 50.0
assert valor_do_frete(11) == 80.0
assert valor_do_frete(20) == 80.0
assert valor_do_frete(21) is None


# programa
peso = int(input("Peso da carga (kg): "))
valor = valor_do_frete(peso)
if valor is None:
    print("Transporte não aceito.")
else:
    print(f"O valor será de R$ {valor:.2f}".replace(".", ","))
```

- Os testes nos **limites** (10, 11, 20, 21) pegam o erro mais comum: trocar `<=` por `<`.
- Como os `if` usam `return`, cada um só é avaliado se o anterior não devolveu nada; não precisa escrever `peso >= 11 and peso <= 20`.
- `assert` interrompe o programa com erro se a condição for falsa: é o teste mais simples que existe.

</details>

## Perguntas para revisar

### 1. O que `x` guarda depois de `x = intervalo(1, 10)`?
- [ ] A lista de 1 a 10
- [ ] O número 10
- [x] `None`, porque a função imprime mas não tem `return`
- [ ] O texto impresso

**Explicação:** toda função sem `return` devolve `None`.

### 2. Na chamada `intervalo(fim=4)`, qual valor `inic` recebe?
- [ ] 0
- [x] 1, o valor padrão
- [ ] 4
- [ ] Dá erro, porque faltou `inic`

**Explicação:** parâmetros com valor padrão podem ser omitidos, e o argumento nomeado `fim=4` pula o primeiro.
