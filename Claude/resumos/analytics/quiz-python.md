O operador == em Python compara os valores de duas variáveis e retorna True se forem iguais, ou False caso contrário. Por exemplo:

```python
print(5 == 5)      # True
print(5 == 3)      # False
print("a" == "a")   # True
```

Vale notar a diferença em relação às outras opções:

Verificar se uma variável é nula usa is None, não ==
Verificar se são diferentes usa !=
Verificar se são do mesmo tipo usa type() ou isinstance()


```python
10 > 5  # True
3 < 2   # False

True and False  # → False
```
Como o operador and só resulta em True quando ambas as condições são verdadeiras, e 3 < 2 é falso, o resultado final é False.


continue faz.

```python
for i in range(5):
    if i == 2:
        continue
    print(i)

# Saída: 0, 1, 3, 4  (o 2 é pulado)
```

Para diferenciar dos outros comandos que também mexem em laços:

break é quem sai do laço completamente (opção 4)
continue apenas pula para a próxima iteração, sem interromper o laço inteiro
Nada em Python "reinicia o laço do início" automaticamente (opção 2) — isso teria que ser feito manualmente


A função len() retorna o número de caracteres da string. Contando: P-y-t-h-o-n são 6 letras.

```python
len("Python")
```

P, y, t, h, o, n → isso dá 6 caracteres

Essa é a forma correta de escrever uma condição composta em Python, pois cada comparação precisa ser escrita por completo:

```python
x = 15
if (x > 10) and (x < 20):
    print("x está entre 10 e 20")
```
O problema da opção 1 (if x > 10 or < 20:) é que < 20 sozinho não é uma expressão válida — Python não entende a quem esse < se refere. Seria necessário escrever x > 10 or x < 20.

As opções 3 e 4 (if x and y: / if x or y:) não são condições compostas por comparação — elas apenas avaliam se x e y são "verdadeiros" (truthy), o que é uma coisa diferente do que a questão está pedindo.

range(3) gera os números de 0 até 2 (o número final, 3, não é incluído):

```python
for i in range(3):
    print(i)

# Saída:
# 0
# 1
# 2
```

Regra geral: range(n) sempre começa em 0 e vai até n-1, totalizando n valores.


Em Python, o operador in verifica se uma substring está contida em outra string:
```python
"py" in "python"   # True
```


O operador != verifica se dois valores são diferentes:

```python
x = 10
x != 5   # True, pois 10 é diferente de 5
```
Como 10 realmente não é igual a 5, a expressão retorna True.

Como "1" e "2" são strings (não números), o operador + faz concatenação em vez de soma:

```python
print("1" + "2")   # 12
```
O resultado é a junção dos textos, formando a string "12" — e não uma soma matemática. Se fossem números (1 + 2), o resultado seria 3, mas como estão entre aspas, Python trata como texto.