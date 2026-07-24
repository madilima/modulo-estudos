# Resumo — Python para Dados (Data Analytics)

> Resumo dos módulos com explicações diretas de cada assunto.

---

## Fundamentos de Python para Dados

### Módulo: Fundamentos de Python para Dados
*(21 aulas · 1 atividade · 3h 29min)*

Base da linguagem Python, essencial porque ela será usada em todos os módulos seguintes.

- **Variáveis** → "caixas" que guardam valores na memória para reutilizá-los depois (ex.: `idade = 25`).
- **Tipos de dados** → os formatos que um valor pode ter: `int` (inteiro), `float` (decimal), `str` (texto), `bool` (verdadeiro/falso).
- **Operadores** → símbolos que executam operações:
  - **Aritméticos** → `+`, `-`, `*`, `/` (cálculos).
  - **Comparação** → `==`, `>`, `<` (retornam verdadeiro/falso).
  - **Lógicos** → `and`, `or`, `not` (combinam condições).
- **Estruturas de controle** → decidem o fluxo do programa:
  - **Condicionais** (`if`, `elif`, `else`) → executam blocos conforme uma condição.
  - **Laços** (`for`, `while`) → repetem ações várias vezes.
- **Manipulação de strings** → trabalhar com texto: concatenar, fatiar (`slicing`), buscar e transformar (ex.: `.upper()`, `.replace()`).

---

### Módulo: Estrutura de Dados
*(14 aulas · 1 atividade · 2h 18min)*

As principais estruturas nativas do Python para organizar coleções de valores.

- **Listas** (`[]`) → coleções **ordenadas** e **mutáveis** (podem ser alteradas). Aceitam itens repetidos.
- **Tuplas** (`()`) → coleções **ordenadas** e **imutáveis** (não mudam após criadas). Mais rápidas e seguras.
- **Dicionários** (`{chave: valor}`) → guardam pares de chave e valor, permitindo acesso rápido por nome em vez de posição.
- **Conjuntos** (`set`) → coleções **não ordenadas** e **sem elementos repetidos**; úteis para remover duplicatas e operações de conjunto (união, interseção).
- **Métodos e percursos** → funções próprias de cada estrutura (ex.: `.append()`, `.keys()`) e formas de percorrer os elementos com laços.

---

### Módulo: Funções e Módulos
*(14 aulas · 1 atividade · 2h 2min)*

Como organizar e reaproveitar código.

- **Funções** → blocos de código nomeados que executam uma tarefa e podem ser reutilizados, evitando repetição.
- **Parâmetros** → valores de entrada que a função recebe para trabalhar (ex.: `def soma(a, b)`).
- **Retorno** (`return`) → o valor que a função devolve como resultado ao ser chamada.
- **Funções lambda** → funções pequenas e anônimas, escritas em uma linha, para tarefas rápidas.
- **Módulos** → arquivos com funções e código prontos, que podem ser importados (`import`) para reutilização.
- **Colab e Google Drive** → uso de notebooks na nuvem e integração com o Drive para rodar código e acessar arquivos sem instalar nada.
- **List Comprehension** → forma enxuta de criar listas em uma linha (ex.: `[x*2 for x in lista]`), deixando o código mais limpo e eficiente.

---

### Módulo: Numpy
*(17 aulas · 1 atividade · 4h 9min)*

Biblioteca para cálculo numérico e manipulação de **arrays** (vetores/matrizes) de forma rápida.

- **Arrays** → estrutura central do Numpy; parecidos com listas, mas muito mais rápidos para operações matemáticas.
- **Combinar e dividir arrays** → juntar (`concatenate`) ou separar (`split`) arrays conforme a necessidade.
- **Gerar e ordenar arrays** → criar arrays automaticamente (ex.: `arange`, `zeros`) e ordenar seus valores.
- **Números aleatórios** → gerar dados aleatórios para simulações e testes (`random`).
- **Escolhas aleatórias** → sortear elementos de um conjunto (ex.: amostragem).
- **Verificações booleanas** → filtrar arrays com condições (ex.: `array[array > 10]` retorna só os valores maiores que 10).

---

### Módulo: Pandas
*(19 aulas · 1 atividade · 3h 14min)*

Biblioteca principal para análise de dados em Python, feita para trabalhar com tabelas.

- **Séries** → estrutura de **uma dimensão** (como uma coluna com rótulos).
- **DataFrames** → estrutura de **duas dimensões** (uma tabela com linhas e colunas), o formato mais usado na análise de dados.
- **Seleção** → acessar dados específicos por rótulo (`.loc`) ou posição (`.iloc`).
- **Filtragem** → escolher apenas as linhas que atendem a uma condição (ex.: vendas acima de mil).
- **Ordenação** → organizar os dados por uma ou mais colunas (`sort_values`).
- **Agregação** → resumir dados agrupando-os (`groupby`) e aplicando cálculos (soma, média, contagem).
- **Combinação de dados** → juntar diferentes tabelas (`merge`, `concat`).
- **Manipulação de tipos** → converter colunas para o tipo correto (número, data, texto).
- **Tratamento de valores ausentes** → identificar e resolver dados faltantes (`NaN`), preenchendo ou removendo, para não comprometer a análise.
