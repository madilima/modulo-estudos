# Lendo Dados com Pandas

> A primeira etapa de toda análise em Python: trazer o arquivo para dentro do código e conferir se ele chegou inteiro.
>
> Referência completa da biblioteca: [pandas.md](pandas.md)

---

## 1. O que é o Pandas

**Pandas** é a principal biblioteca de Python para análise de **dados tabulares** (tipo Excel).

Ela permite:

- **Ler arquivos de dados**
- **Manipular colunas e linhas**
- **Fazer cálculos e estatísticas**
- **Criar filtros e agrupamentos**

Pense nela como um Excel controlado por código: a mesma tabela, mas sem limite prático de linhas, com cada passo registrado e possível de repetir.

| No Excel | No Pandas |
|---|---|
| Planilha | `DataFrame` |
| Coluna | `Series` |
| Linha | Registro (identificado pelo índice) |
| Filtro automático | `df[df['estado'] == 'SP']` |
| Tabela dinâmica | `df.groupby()` / `df.pivot_table()` |
| PROCV | `df.merge()` |

---

## 2. Código completo

```python
import pandas as pd

df = pd.read_csv("clientes.csv")
df.head()
```

Três linhas — e a base já está carregada e visível. Vamos por partes.

---

## 3. Linha a linha

### Linha 1: `import pandas as pd`

Importa a biblioteca **pandas**, que é usada para análise de dados em Python.

- `import pandas` → carrega a biblioteca para a memória
- `as pd` → cria um **apelido** curto

O apelido é apenas conveniência: em vez de escrever `pandas.read_csv()` toda vez, escreve-se `pd.read_csv()`. `pd` é uma **convenção universal** — todo código de dados no mundo usa esse mesmo apelido, então mantenha assim.

```python
import pandas as pd     # ✅ convenção
import pandas           # funciona, mas obriga a escrever "pandas." sempre
from pandas import *    # ❌ evite — polui o código e esconde a origem das funções
```

> Se der `ModuleNotFoundError: No module named 'pandas'`, a biblioteca não está instalada: `pip install pandas`. No Google Colab ela já vem pronta.

---

### Linha 2: `df = pd.read_csv("clientes.csv")`

Lê o arquivo CSV e guarda o conteúdo na variável `df`.

Quebrando a expressão:

| Parte | O que é |
|---|---|
| `pd` | O apelido da biblioteca |
| `.read_csv()` | A **função** que sabe ler arquivos CSV |
| `"clientes.csv"` | O **caminho do arquivo**, entre aspas |
| `df =` | Guarda o resultado numa variável |

**Por que `df`?** É a abreviação de *DataFrame*, o nome da estrutura de tabela do pandas. Outra convenção — mas com várias bases é melhor nomear pelo conteúdo: `df_clientes`, `df_vendas`.

**O que acontece por dentro:** o pandas abre o arquivo, usa a primeira linha como nome das colunas, separa cada valor pela vírgula, tenta adivinhar o tipo de cada coluna (número, texto, data) e monta a tabela na memória.

> Nada é impresso nessa linha. Se ela rodar em silêncio, deu certo — a tabela está em `df`, esperando.

**O caminho do arquivo** é a maior fonte de erro:

```python
# Arquivo na mesma pasta do notebook
df = pd.read_csv("clientes.csv")

# Em uma subpasta
df = pd.read_csv("datasets/clientes.csv")

# Caminho completo no Windows — use / ou r"..."
df = pd.read_csv("C:/Users/madul/dados/clientes.csv")
df = pd.read_csv(r"C:\Users\madul\dados\clientes.csv")

# Direto de uma URL
df = pd.read_csv("https://exemplo.com/clientes.csv")
```

> `FileNotFoundError` quase nunca significa que o arquivo sumiu — significa que o Python está procurando em outra pasta. Confira onde ele está com `import os; os.getcwd()`.

---

### Linha 3: `df.head()`

Mostra as **5 primeiras linhas** da tabela. É a conferência: o arquivo chegou como eu esperava?

```python
df.head()      # 5 primeiras (padrão)
df.head(10)    # 10 primeiras
df.tail()      # 5 últimas
df.sample(5)   # 5 aleatórias — mostra o miolo, não só as pontas
```

Ao rodar, olhe para três coisas:

1. **Os nomes das colunas fazem sentido?** Se aparecer `Unnamed: 0` ou os dados no lugar do cabeçalho, algo está errado.
2. **As colunas estão separadas corretamente?** Se tudo caiu numa coluna só, o separador é outro.
3. **Os acentos estão certos?** `JoÃ£o` significa encoding errado.

> No notebook, `df.head()` sozinho na última linha da célula já exibe a tabela formatada — não precisa de `print()`. Ver [notebooks.md](notebooks.md).

---

## 4. Na prática, no Colab

O código da aula, do jeito que aparece no notebook:

```python
[1]  import pandas as pd

[3]  df_clientes_raw = pd.read_csv("/content/clientes_dataset.csv")

[ ]  df_clientes_raw
```

Três detalhes aqui valem mais do que parecem.

### O caminho `/content/`

`/content/` é a **pasta padrão do Google Colab** — é para lá que vai todo arquivo enviado pelo botão de upload (o ícone de pasta na barra lateral esquerda).

```python
# Arquivo enviado por upload no Colab
df = pd.read_csv("/content/clientes_dataset.csv")

# Equivalente, porque /content/ já é a pasta atual
df = pd.read_csv("clientes_dataset.csv")

# Arquivo no Google Drive (precisa montar antes)
from google.colab import drive
drive.mount('/content/drive')
df = pd.read_csv("/content/drive/MyDrive/dados/clientes_dataset.csv")
```

> **Atenção:** o que está em `/content/` é **temporário**. Quando a sessão do Colab expira por inatividade, o arquivo é apagado e você precisa enviá-lo de novo. Para o dado sobreviver, use o Drive. Ver [notebooks.md](notebooks.md).
>
> Atalho útil: clique com o botão direito no arquivo, na barra lateral, e escolha **Copiar caminho** — evita erro de digitação.

### O nome `df_clientes_raw`

Muito melhor que `df` sozinho. O nome carrega duas informações:

- **`clientes`** → de qual base se trata (essencial quando houver mais de uma)
- **`raw`** → é o dado **cru**, como veio do arquivo, sem nenhum tratamento

Essa convenção cria uma trilha clara ao longo do notebook:

```python
df_clientes_raw    # bruto, como foi lido — nunca se altera
df_clientes_limpo  # depois do tratamento
df_clientes_sp     # após um recorte
```

> **A regra por trás disso:** o `_raw` **nunca é modificado**. Todo tratamento gera uma nova variável, com `.copy()`. Assim, quando algo der errado, você volta ao ponto de partida sem precisar reler o arquivo — e sem nunca ter perdido o original.
>
> ```python
> df_clientes = df_clientes_raw.copy()   # trabalhe na cópia
> ```

### Escrever só o nome da variável

Na terceira célula não há `head()` nem `print()` — apenas `df_clientes_raw`. O notebook exibe automaticamente o valor da última expressão da célula, já formatado como tabela.

```python
df_clientes_raw           # mostra a tabela (primeiras e últimas linhas)
df_clientes_raw.head()    # mostra só as 5 primeiras — melhor com base grande
print(df_clientes_raw)    # saída em texto puro, sem formatação
```

Em base grande, prefira `.head()`: exibir o DataFrame inteiro deixa o notebook pesado e o arquivo `.ipynb` enorme, porque a saída fica salva dentro dele.

### Os números `[1]` e `[3]`

Repare no salto: `[1]` e depois `[3]`. Isso mostra que a **célula 2 foi executada em outro momento** — os números refletem a **ordem de execução**, não a posição na tela.

É inofensivo aqui, mas é o sinal do problema mais comum em notebooks: um resultado que depende de uma ordem que ninguém consegue reproduzir. Antes de entregar, sempre **Reiniciar e executar tudo**.

---

## 5. Lendo cada formato

```python
df = pd.read_csv("clientes.csv")                          # CSV
df = pd.read_excel("clientes.xlsx", sheet_name="Dados")   # Excel
df = pd.read_json("clientes.json")                        # JSON
df = pd.read_parquet("clientes.parquet")                  # Parquet
df = pd.read_sql("SELECT * FROM clientes", conexao)       # banco de dados
```

O padrão é sempre `pd.read_<formato>()`. Detalhes de cada formato em [formatos-arquivos-dados.md](../../fundamentos/formatos-arquivos-dados.md).

### CSV brasileiro

O CSV gerado no Brasil costuma usar `;` como separador e `,` como decimal:

```python
df = pd.read_csv(
    "vendas.csv",
    sep=";",              # separador de colunas
    decimal=",",          # separador decimal
    thousands=".",        # separador de milhar
    encoding="utf-8"      # ou "latin-1" se os acentos vierem quebrados
)
```

### Parâmetros que resolvem quase todo problema

```python
df = pd.read_csv(
    "dados.csv",
    parse_dates=["data_ultima_compra"],   # já converte para data
    dayfirst=True,                        # 01/02/2025 = 1º de fevereiro
    usecols=["nome", "estado", "total_gasto"],   # lê só o necessário
    nrows=1000,                           # amostra rápida de arquivo grande
    na_values=["-", "N/A", "sem dados"],  # o que tratar como vazio
    skiprows=3                            # pula linhas de título antes do header
)
```

### Excel com várias abas

```python
# Ver quais abas existem
xls = pd.ExcelFile("clientes.xlsx")
print(xls.sheet_names)

# Ler uma aba específica
df = pd.read_excel("clientes.xlsx", sheet_name="Clientes")

# Ler todas de uma vez (vira um dicionário de DataFrames)
abas = pd.read_excel("clientes.xlsx", sheet_name=None)
df = abas["Clientes"]
```

> Requer `openpyxl` (`pip install openpyxl`).

### Erros mais comuns na leitura

| Sintoma | Causa | Solução |
|---|---|---|
| Tudo em uma coluna só | Separador errado | `sep=";"` |
| `UnicodeDecodeError` | Encoding | `encoding="latin-1"` |
| Acento virou `JoÃ£o` | Encoding | `encoding="utf-8"` |
| Número virou texto | Vírgula decimal | `decimal=","` |
| Data como texto | Não convertida | `parse_dates=[...]` |
| Coluna `Unnamed: 0` | Índice salvo no arquivo | `index_col=0` |
| Dados no cabeçalho | Arquivo sem header | `header=None, names=[...]` |
| `FileNotFoundError` | Caminho errado | Conferir a pasta |

---

## 6. Depois de ler: a conferência obrigatória

`head()` mostra a aparência. Estes comandos mostram a **saúde** da base:

```python
df.shape          # quantas linhas e colunas existem
df.columns        # os nomes das colunas
df.info()         # tipos de dados e valores nulos
df.describe()     # estatísticas básicas das colunas numéricas
df.dtypes         # tipo de cada coluna
df.isnull().sum() # quantos vazios por coluna
df.duplicated().sum()   # quantas linhas duplicadas
```

### Como saber se precisa de parênteses?

Repare que uns têm `()` e outros não. A diferença é entre **atributo** e **método**:

- Se for algo que você quer **"ver" ou "pegar"** → provavelmente é **atributo** (sem parênteses).
- Se for algo que você quer **"fazer" ou "pedir" para rodar** → provavelmente é **função/método** (com parênteses).

| Sem parênteses (atributo) | Com parênteses (método) |
|---|---|
| `df.shape` | `df.head()` |
| `df.columns` | `df.info()` |
| `df.dtypes` | `df.describe()` |
| `df.index` | `df.sum()` |
| `df.size` | `df.sort_values("idade")` |
| `df.values` | `df.copy()` |

**A lógica:** o atributo é uma **informação que o DataFrame já carrega** — está guardada, é só consultar. O método é uma **ação que precisa ser executada** — o pandas roda um cálculo na hora e devolve o resultado. Os parênteses são justamente o "execute isso agora", e é dentro deles que vão os parâmetros: `df.head(10)`, `df.sort_values("idade", ascending=False)`.

**O que acontece se errar:**

```python
df.shape()    # ❌ TypeError: 'tuple' object is not callable
              #    shape já é o resultado; não há o que executar

df.head       # ⚠️ não dá erro, mas não mostra a tabela —
              #    devolve <bound method NDFrame.head of ...>
```

> O segundo caso é o mais traiçoeiro: **não gera erro**, apenas não faz nada de útil. Se aparecer `<bound method ...>` na saída, você esqueceu os parênteses.

Um jeito rápido de tirar a dúvida no notebook: digite `df.` e aguarde o autocompletar, ou use `df.head?` para ver a documentação — se ela mostrar parâmetros, é método.

### `.columns` — quais colunas existem

```python
df_clientes_raw.columns
```

```
Index(['cliente_id', 'nome', 'email', 'idade', 'cidade', 'estado',
       'data_ultima_compra', 'total_gasto', 'frequencia_compras',
       'forma_pagamento', 'satisfacao', 'cliente_ativo'],
      dtype='object')
```

É a resposta para **"quantas colunas existem e o que cada uma representa?"** — a mesma pergunta que se faz ao abrir a base no Excel, agora respondida em uma linha.

Repare que o retorno é um objeto `Index`, não uma lista comum. Para trabalhar com ele:

```python
list(df_clientes_raw.columns)       # vira lista Python
len(df_clientes_raw.columns)        # quantas colunas: 12

# Padronizar nomes — passo quase sempre necessário
df.columns = df.columns.str.strip().str.lower().str.replace(' ', '_')
```

> `dtype='object'` no final refere-se ao tipo dos **nomes** das colunas (texto), não ao conteúdo delas. É comum confundir.

> Nomes com espaço, acento ou maiúscula atrapalham o resto da análise: `df['Total Gasto']` funciona, mas `df.Total Gasto` não. Padronizar logo na leitura evita dor de cabeça depois.

### `.info()` — o raio-x da base

**A leitura mais importante.** Responde de uma vez: quantas linhas, quantas colunas, quantos vazios em cada uma e — principalmente — **se o tipo está certo**.

```python
df_clientes_raw.info()
```

```
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 1000 entries, 0 to 999
Data columns (total 12 columns):
 #   Column              Non-Null Count  Dtype
---  ------              --------------  -----
 0   cliente_id          1000 non-null   int64
 1   nome                1000 non-null   object
 2   email               1000 non-null   object
 3   idade               1000 non-null   int64
 4   cidade              1000 non-null   object
 5   estado              1000 non-null   object
 6   data_ultima_compra  1000 non-null   object     ← deveria ser data
 7   total_gasto         1000 non-null   float64
 8   frequencia_compras  1000 non-null   int64
 9   forma_pagamento     1000 non-null   object
 10  satisfacao          1000 non-null   int64
 11  cliente_ativo       1000 non-null   bool
dtypes: bool(1), float64(1), int64(4), object(6)
memory usage: 87.0 KB
```

Como ler cada parte:

| Linha da saída | O que informa |
|---|---|
| `RangeIndex: 1000 entries, 0 to 999` | 1000 linhas, índice de 0 a 999 |
| `total 12 columns` | 12 colunas |
| `Non-Null Count` | Quantos valores **preenchidos** — se for menor que 1000, há vazios |
| `Dtype` | O tipo que o pandas atribuiu |
| `memory usage` | Espaço ocupado na memória |

**O que essa saída revela:**

- **Nenhum vazio** — todas as colunas mostram `1000 non-null`. Base completa, o que é raro na vida real.
- **`data_ultima_compra` está como `object`** — foi lida como **texto**, não como data. Enquanto for texto, não dá para calcular intervalos, filtrar por período nem agrupar por mês.
- **`cliente_ativo` virou `bool`** — o pandas reconheceu `True`/`False` sozinho. 
- **`satisfacao` é `int64`** — é número, mas é uma escala de 1 a 5; média faz sentido, soma não.

**Os tipos do pandas:**

| Dtype | O que é |
|---|---|
| `int64` | Número inteiro |
| `float64` | Número decimal |
| `object` | **Texto** (ou tipos misturados) |
| `bool` | Verdadeiro/Falso |
| `datetime64` | Data e hora |
| `category` | Categoria — economiza memória em colunas repetitivas |

Corrigindo a data:

```python
df["data_ultima_compra"] = pd.to_datetime(df["data_ultima_compra"])

# Ou já na leitura, que é melhor:
df = pd.read_csv("clientes_dataset.csv", parse_dates=["data_ultima_compra"])
```

Depois disso, a coluna passa a permitir análise temporal:

```python
df["data_ultima_compra"].dt.year      # extrai o ano
df["data_ultima_compra"].max()        # compra mais recente
(pd.Timestamp.today() - df["data_ultima_compra"]).dt.days   # dias desde a compra
```

> `object` é como o pandas chama texto. Ver `object` numa coluna que deveria ser número ou data é o alerta mais frequente do `info()` — e é exatamente a mesma armadilha do "teste do alinhamento" no Excel, descrita em [excel-exploracao-dados.md](../../fundamentos/excel-exploracao-dados.md). Nas duas ferramentas, o sintoma é o mesmo: o dado *parece* certo na tela, mas não calcula.

---

## 7. Fluxo completo de leitura

```python
import pandas as pd

# 1. Ler o arquivo — mantendo o bruto identificado como _raw
df_clientes_raw = pd.read_csv("/content/clientes_dataset.csv")

# 2. Ver a cara
df_clientes_raw.head()

# 3. Conferir o tamanho
print(f"{df_clientes_raw.shape[0]} linhas e {df_clientes_raw.shape[1]} colunas")

# 4. Diagnosticar tipos e vazios
df_clientes_raw.info()

# 5. Medir os vazios coluna a coluna
df_clientes_raw.isnull().sum()

# 6. Estatísticas iniciais
df_clientes_raw.describe()

# 7. Só então trabalhar — sempre em uma cópia
df_clientes = df_clientes_raw.copy()
```

Só depois disso começa a análise de verdade. Ler o arquivo é fácil; **confiar no que foi lido** é o trabalho.

---

## 8. Salvando o resultado

```python
df.to_csv("clientes_tratado.csv", index=False)
df.to_excel("clientes_tratado.xlsx", index=False)
df.to_parquet("clientes_tratado.parquet")

# CSV que abre bonito no Excel brasileiro
df.to_csv("saida.csv", index=False, sep=";", decimal=",", encoding="utf-8-sig")
```

> `index=False` evita criar uma coluna extra `Unnamed: 0` com o índice do pandas. É o esquecimento mais comum ao exportar — e vira sujeira na próxima leitura.

**Nunca sobrescreva o arquivo original.** Salve o resultado com outro nome e mantenha o bruto intacto: se o tratamento estiver errado, você refaz; se o original sumir, não tem volta.
