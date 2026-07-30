# Quiz Pandas — Perguntas e Respostas

## 1. Qual das afirmações abaixo melhor descreve uma Série no Pandas?

**Resposta correta:** Uma estrutura de dados unidimensional com índices associados a cada elemento, similar a uma coluna de tabela.

Uma Series do Pandas é uma estrutura de dados unidimensional (como um array) que possui um índice associado a cada valor, permitindo acesso rápido pelos rótulos (labels). Ela é justamente a estrutura que forma cada coluna de um DataFrame — na prática, um DataFrame pode ser visto como uma coleção de Series compartilhando o mesmo índice.

**Por que as outras estão erradas:**
- Descreve um **DataFrame** (bidimensional/tabular)
- Uma Series aceita qualquer tipo de dado, não apenas numéricos, e tem comportamento próprio, diferente de um dicionário restrito ou de uma lista comum

---

## 2. Qual é a principal característica de um DataFrame no Pandas?

**Resposta correta:** É uma estrutura bidimensional tabular composta por linhas e colunas, similar a uma planilha do Excel.

Um DataFrame é a principal estrutura de dados do Pandas para representar dados tabulares — com linhas e colunas, cada coluna podendo ter um tipo de dado diferente (numérico, texto, data, etc.), e com índices tanto para linhas quanto para colunas.

**Por que as outras estão erradas:**
- Isso descreve uma Series, e um DataFrame pode conter vários tipos de dados, não só numéricos
- Um DataFrame pode ser criado de várias formas (dicionários, listas, arrays NumPy, bancos de dados, Excel etc.), não apenas de CSV
- DataFrames são totalmente mutáveis — é possível adicionar, remover e modificar linhas e colunas livremente após a criação

---

## 3. Qual é a diferença entre as funções head() e tail() em um DataFrame do Pandas?

**Resposta correta:** head() retorna as primeiras linhas e tail() retorna as últimas linhas do DataFrame.

Por padrão, ambas retornam 5 linhas, mas aceitam um número como argumento (ex: `df.head(10)` ou `df.tail(3)`):
- `head()` mostra as **primeiras** linhas — útil para dar uma olhada rápida no início dos dados
- `tail()` mostra as **últimas** linhas — útil para verificar o final dos dados

**Por que as outras estão erradas:**
- `tail()` não retorna colunas, retorna linhas
- Não têm relação com o que essas funções fazem
- Quem retorna resumo estatístico é o `describe()`, e quem retorna a dimensão é o atributo `shape`

---

## 4. Qual função do Pandas é utilizada para ler arquivos CSV?

**Resposta correta:** `pd.read_csv()`

```python
import pandas as pd
df = pd.read_csv('arquivo.csv')
```

`pd.import_csv()`, `pd.load_csv()` e `pd.open_csv()` não existem no Pandas. O Pandas segue o padrão `read_*` também para outros formatos: `pd.read_excel()`, `pd.read_json()`, `pd.read_sql()`, etc.

---

## 5. Qual é a principal diferença entre os métodos .loc e .iloc para seleção de dados em um DataFrame?

**Resposta correta:** .loc usa indexação baseada em rótulos (labels), enquanto .iloc usa indexação baseada em posição numérica.

- **`.loc`** — seleciona pelo **rótulo** (label) do índice ou coluna. Ex: `df.loc['linha_a', 'coluna_x']` ou `df.loc[0:3]` (o final do intervalo é **incluído**)
- **`.iloc`** — seleciona pela **posição numérica**, independente dos rótulos. Ex: `df.iloc[0:3]` (o final do intervalo é **excluído**, como no slicing tradicional do Python)

**Por que as outras estão erradas:**
- Ambos podem selecionar linhas e colunas
- Não há diferença de velocidade ou precisão entre eles
- Ambos permitem selecionar múltiplas linhas

---

## 6. Qual é a sintaxe correta para filtrar um DataFrame df e selecionar apenas as linhas onde a coluna 'idade' é maior que 30?

**Resposta correta:** `df[df['idade'] > 30]`

1. `df['idade'] > 30` cria uma Series booleana (`True`/`False`) para cada linha
2. `df[...]` usa essa Series para selecionar apenas as linhas onde a condição é `True`

**Observação:** `df[df.idade > 30]` e `df.query('idade > 30')` também são sintaxes válidas e produzem o mesmo resultado. Já `df.filter('idade' > 30)` está errada — o método `.filter()` serve para selecionar linhas/colunas por **nome** (via `items`, `like` ou `regex`), não para aplicar condições sobre valores.

---

## 7. Para ordenar um DataFrame por uma coluna em ordem decrescente, qual código abaixo está correto?

**Resposta correta:** `df.sort_values(by='coluna', ascending=False)`

O parâmetro `ascending` controla a ordem:
- `ascending=True` (padrão) — ordem **crescente**
- `ascending=False` — ordem **decrescente**

`order='desc'`, `descending=True` e `reverse=True` não existem como parâmetros do `sort_values()`.

---

## 8. Qual é a forma correta de criar uma nova coluna chamada 'valor_total' que multiplica os valores das colunas 'preco_unitario' e 'quantidade_vendida' em um DataFrame chamado 'df'?

**Resposta correta:** `df['valor_total'] = df['preco_unitario'] * df['quantidade_vendida']`

Basta atribuir o resultado da operação a uma nova chave de coluna usando colchetes.

**Por que as outras estão erradas:**
- `df.create_column()` não existe no Pandas
- `df.valor_total = ...` **não cria uma coluna real** — cria apenas um atributo Python comum no objeto, que não fica integrado aos dados (diferente da leitura, onde `df.preco_unitario` funciona como atalho de `df['preco_unitario']`)
- `df.add_column()` também não existe no Pandas

---

## 9. Qual método do Pandas é utilizado para agrupar dados com base em uma ou mais colunas?

**Resposta correta:** `groupby()`

```python
df.groupby('coluna').mean()
df.groupby(['coluna1', 'coluna2']).sum()
```

**Por que as outras estão erradas:**
- `aggregate()`/`agg()` — usado **depois** do `groupby()` para aplicar funções de agregação, mas não faz o agrupamento em si
- `combine()` — combina dois DataFrames/Series elemento a elemento, sem relação com agrupamento
- `cluster()` — não existe no Pandas (é um conceito de machine learning, ex: scikit-learn)

---

## 10. Qual função do Pandas é utilizada para converter uma coluna de strings em formato de data para o tipo datetime?

**Resposta correta:** `pd.to_datetime()`

```python
df['data'] = pd.to_datetime(df['data'])
```

Aceita o parâmetro `format` para especificar um formato exato (ex: `pd.to_datetime(df['data'], format='%d/%m/%Y')`).

`pd.convert_date()`, `pd.date_format()` e `pd.string_to_date()` não existem no Pandas.

---

## 11. Por padrão, ao utilizar a função pd.concat([df1, df2]) sem especificar o parâmetro axis, como os DataFrames são concatenados?

**Resposta correta:** Por linhas, um abaixo do outro.

O parâmetro `axis` tem `axis=0` como padrão, ou seja, concatenação **ao longo das linhas** (empilhamento vertical):

```python
pd.concat([df1, df2])  # equivalente a axis=0
pd.concat([df1, df2], axis=1)  # lado a lado (colunas)
```

**Por que as outras estão erradas:**
- Descreve o comportamento com `axis=1`, não o padrão
- `concat()` não mescla dados de forma inteligente por chave — isso é feito pelo `merge()`
- A concatenação sempre segue a ordem dos DataFrames na lista, nunca é aleatória

---

## 12. Qual método do Pandas é utilizado para converter o tipo de dados de uma coluna?

**Resposta correta:** `astype()`

```python
df['coluna'] = df['coluna'].astype('int64')
df['coluna'] = df['coluna'].astype(str)
```

`convert_type()` e `change_type()` não existem no Pandas. `dtype` é apenas um **atributo** que mostra o tipo atual da coluna, não converte nada.

---

## 13. Qual é a principal diferença entre as funções apply e map no Pandas?

**Resposta correta:** apply é mais flexível e pode trabalhar com funções mais complexas, enquanto map é mais indicado para mapeamentos simples elemento por elemento.

- **`apply()`** — funciona em **Series** e **DataFrames**, aceitando funções mais complexas, inclusive sobre linhas/colunas inteiras (ex: `df.apply(lambda linha: linha['a'] + linha['b'], axis=1)`)
- **`map()`** — funciona apenas em **Series**, ideal para transformações simples elemento por elemento, aceitando função, dicionário ou outra Series (ex: `df['coluna'].map({'M': 'Masculino', 'F': 'Feminino'})`)

**Por que as outras estão erradas:**
- É o oposto: `apply` funciona em ambos, `map` só em Series
- `apply` funciona em linhas e colunas via parâmetro `axis`
- Ambas aceitam lambdas, e `map` também aceita dicionários/Series

---

## 14. No código `pd.merge(df_clientes, df_pedidos, on='id_cliente', how='inner')`, qual tipo de merge está sendo realizado?

**Resposta correta:** Inner merge

`how='inner'` mantém apenas as linhas onde há correspondência do valor de `id_cliente` em **ambos** os DataFrames. Linhas sem correspondência em algum dos lados são descartadas.

**Referência dos demais tipos:**
- **`left`** — mantém todas as linhas do DataFrame à esquerda, preenchendo com `NaN` onde não há correspondência
- **`right`** — mantém todas as linhas do DataFrame à direita, preenchendo com `NaN` onde não há correspondência
- **`outer`** — mantém todas as linhas de ambos, preenchendo com `NaN` onde não houver correspondência

---

## 15. Qual é a principal diferença entre o comando merge e o comando join no Pandas?

**Resposta correta:** O join combina DataFrames com base nos índices, enquanto o merge combina com base em colunas específicas.

- **`join()`** — por padrão, combina pelos **índices** de ambos (aceita `on` para combinar índice com coluna)
- **`merge()`** — projetado para combinar com base em **colunas específicas** (via `on`, `left_on`/`right_on`), embora também aceite índices

Na prática, `join()` é um atalho para `merge()` quando a combinação é feita pelos índices — internamente, `join()` chama `merge()`.

**Por que as outras estão erradas:**
- Ambos podem combinar múltiplos DataFrames — `join()` inclusive aceita uma lista de uma vez
- Não há diferença de desempenho, já que `join()` usa `merge()` internamente
- Ambos suportam os mesmos tipos de junção (`inner`, `outer`, `left`, `right`) via `how`
