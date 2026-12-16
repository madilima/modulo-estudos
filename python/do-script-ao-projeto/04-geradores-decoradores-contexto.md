# 4. Geradores, decoradores e gerenciadores de contexto

**Resposta direta:** um **gerador** (função com `yield`) produz valores um de cada vez, sob demanda, sem montar a lista inteira na memória. Um **decorador** (`@algo` em cima de uma função) embrulha a função para acrescentar comportamento: medir tempo, tentar de novo, registrar log. Um **gerenciador de contexto** (`with`) garante que algo é preparado e **sempre** limpo depois, mesmo com erro.

Exemplo do capítulo: [`exemplos/ex04_iteradores_geradores_decoradores.py`](exemplos/ex04_iteradores_geradores_decoradores.py).

## Iteráveis e iteradores, em duas linhas

- **Iterável** é o que funciona num `for`: listas, strings, dicionários, arquivos, `range`.
- O `for` pede ao iterável um **iterador** (`iter(x)`) e chama `next()` nele até acabar (`StopIteration`).

```python
numeros = iter([10, 20])
next(numeros)  # 10
next(numeros)  # 20
next(numeros)  # StopIteration
```

## Geradores: `yield`

Uma função com `yield` não roda tudo de uma vez: devolve um gerador, que **pausa** em cada `yield` e continua de onde parou no próximo pedido.

```python
def ler_linhas_validas(caminho: Path):
    with caminho.open(encoding="utf-8") as arquivo:
        for numero, linha in enumerate(arquivo, start=1):
            linha = linha.strip()
            if not linha or linha.startswith("#"):
                continue
            yield numero, linha
```

```python
list(ler_linhas_validas(arquivo))
# [(2, 'maçã'), (4, 'banana'), (6, 'uva')]
```

Por que isso importa: um arquivo de log de 5 GB não cabe na memória. Com gerador, você processa linha por linha, e o consumo fica igual para 5 KB ou 5 GB.

Outro uso comum, dividir em lotes (para mandar 100 registros por vez a uma API, por exemplo):

```python
def em_lotes(itens, tamanho: int):
    lote = []
    for item in itens:
        lote.append(item)
        if len(lote) == tamanho:
            yield lote
            lote = []
    if lote:
        yield lote

list(em_lotes(range(1, 8), 3))  # [[1, 2, 3], [4, 5, 6], [7]]
```

💡 O Python 3.12 já tem isso pronto: `itertools.batched(range(1, 8), 3)`.

### Expressão geradora

Igual a uma list comprehension, mas com **parênteses**:

```python
quadrados = [n * n for n in range(1_000_000)]  # cria um milhão de números na memória
quadrados = (n * n for n in range(1_000_000))  # não cria nada até alguém pedir

total = sum(n * n for n in range(1_000_000))  # dentro de uma função, dispensa os parênteses extras
```

⚠️ Um gerador **se esgota**: depois de percorrido, está vazio. Para percorrer duas vezes, transforme em lista ou crie o gerador de novo.

## Decoradores

Funções em Python são objetos: podem ser passadas como argumento e devolvidas por outras funções. Um decorador é uma função que **recebe uma função e devolve outra** que a embrulha.

```python
import time
from functools import wraps


def cronometrar(funcao):
    @wraps(funcao)  # preserva o nome e a docstring da original
    def embrulho(*args, **kwargs):
        inicio = time.perf_counter()
        resultado = funcao(*args, **kwargs)
        decorrido = (time.perf_counter() - inicio) * 1000
        print(f"{funcao.__name__} levou {decorrido:.0f} ms")
        return resultado

    return embrulho


@cronometrar
def processar(n: int) -> int:
    time.sleep(0.05)
    return sum(range(n))
```

`@cronometrar` em cima de `processar` é só um atalho para `processar = cronometrar(processar)`.

- `*args, **kwargs` repassa quaisquer argumentos, para o decorador servir em qualquer função.
- Sem `@wraps`, `processar.__name__` viraria `"embrulho"`, confundindo logs e depuração.

### Decorador com parâmetros

Precisa de **um nível a mais**: uma função que recebe os parâmetros e devolve o decorador.

```python
def tentar_de_novo(vezes: int):
    def decorador(funcao):
        @wraps(funcao)
        def embrulho(*args, **kwargs):
            for tentativa in range(1, vezes + 1):
                try:
                    return funcao(*args, **kwargs)
                except ConnectionError as erro:
                    print(f"  tentativa {tentativa} falhou: {erro}")
            raise ConnectionError(f"desisti depois de {vezes} tentativas")

        return embrulho

    return decorador


@tentar_de_novo(vezes=3)
def chamar_api() -> str: ...
```

Decoradores que você vai encontrar: `@property`, `@classmethod`, `@staticmethod`, `@dataclass`, `@functools.cache` (guarda resultados já calculados), `@app.get("/rota")` no Flask e no FastAPI, `@pytest.fixture` e `@pytest.mark.parametrize`.

## Gerenciadores de contexto: `with`

```python
with open("dados.txt", encoding="utf-8") as arquivo:
    conteudo = arquivo.read()
# aqui o arquivo já foi fechado, mesmo que o read() tivesse dado erro
```

O `with` garante a limpeza: fechar arquivo, devolver conexão de banco, soltar trava, apagar pasta temporária. Para criar o seu, o jeito mais curto é `@contextmanager` com um gerador:

```python
from contextlib import contextmanager


@contextmanager
def etapa(nome: str):
    print(f"> {nome}")
    inicio = time.perf_counter()
    try:
        yield  # aqui roda o bloco do with
    finally:
        print(f"< {nome} ({(time.perf_counter() - inicio) * 1000:.0f} ms)")


with etapa("importar"):
    importar_dados()
```

O que vem antes do `yield` é a preparação; o `finally` roda **sempre**, mesmo se o bloco lançar erro.

Gerenciadores prontos que valem conhecer: `tempfile.TemporaryDirectory()`, `contextlib.suppress(FileNotFoundError)`, `sqlite3.connect(...)` (faz commit ou rollback da transação) e `unittest.mock.patch(...)`.

## Saída do exemplo

Os tempos variam de uma execução para outra.

```
[(2, 'maçã'), (4, 'banana'), (6, 'uva')]
[[1, 2, 3], [4, 5, 6], [7]]
primeiros: [0, 1, 4, 9, 16]
processar levou 55 ms
499500 processar
  tentativa 1 falhou: tempo esgotado
  tentativa 2 falhou: tempo esgotado
200 OK
> importar
< importar (25 ms)
> exportar
< exportar (0 ms)
erro tratado: disco cheio
```

Repare no fim: o bloco "exportar" lançou erro, e mesmo assim a linha `< exportar` foi impressa. É o `finally` do gerenciador de contexto.

## Exercícios

1. Escreva o gerador `fibonacci()` infinito e pegue os 10 primeiros com `itertools.islice`.
2. Escreva o decorador `@registrar` que imprime o nome da função e os argumentos antes de chamá-la.
3. Escreva o gerenciador de contexto `mudar_pasta(caminho)` que entra numa pasta com `os.chdir` e sempre volta para a anterior.

<details>
<summary>Ver respostas</summary>

```python
import os
from contextlib import contextmanager
from functools import wraps
from itertools import islice


def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

list(islice(fibonacci(), 10))  # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


def registrar(funcao):
    @wraps(funcao)
    def embrulho(*args, **kwargs):
        print(f"chamando {funcao.__name__} com {args} {kwargs}")
        return funcao(*args, **kwargs)
    return embrulho


@contextmanager
def mudar_pasta(caminho):
    anterior = os.getcwd()
    os.chdir(caminho)
    try:
        yield
    finally:
        os.chdir(anterior)
```
</details>
