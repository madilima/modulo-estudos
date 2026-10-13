# Formatos de Arquivos de Dados — CSV, XLSX e JSON

> O que é um arquivo de dados, os principais formatos usados na análise, quando escolher cada um e as armadilhas de cada formato na hora de ler.

---

## 1. O que é um arquivo de dados?

É um arquivo que **armazena informações organizadas de forma digital**. Esses formatos são usados para **troca, armazenamento e análise** de dados.

Ou seja: é o meio pelo qual o dado sai de um sistema e chega até você.

**Exemplos:**
- Tabela de clientes em **Excel**
- Lista de compras em **CSV**
- Dados de API em **JSON**

### Duas famílias

| Família | Como é por dentro | Formatos |
|---|---|---|
| **Texto puro** | Legível em qualquer editor (Bloco de Notas) | CSV, TXT, JSON, XML |
| **Binário** | Precisa de programa específico para abrir | XLSX, Parquet, ORC, Avro |

> Texto puro é universal e simples, mas ocupa mais espaço e não guarda tipos. Binário é compacto e rápido, porém depende de ferramenta para ser lido.

### Três formas de estrutura

- **Estruturado** → tabela com linhas e colunas fixas (CSV, XLSX, banco de dados).
- **Semiestruturado** → tem organização, mas flexível e aninhada (JSON, XML).
- **Não estruturado** → sem formato tabular (texto livre, imagem, áudio, PDF).

---

## 2. CSV — Comma-Separated Values

**CSV = Comma-Separated Values** (valores separados por vírgula).

- **Arquivo de texto simples**
- **Cada linha representa um registro**
- **Colunas separadas por vírgula, ponto e vírgula ou outro separador**

### Como é por dentro

Abrindo no Bloco de Notas, um CSV é apenas texto:

```csv
cliente_id,nome,idade,cidade,estado,total_gasto
1,Norma Fisher,62,Elliottmouth,NJ,4635.94
2,Jorge Sullivan,65,East Adam,PA,1615.33
3,Elizabeth Woods,33,Jamesberg,CA,2890.10
```

- A **primeira linha** costuma ser o cabeçalho (nome das colunas).
- Cada **quebra de linha** é um novo registro.
- Cada **vírgula** separa uma coluna.

### Partes de um CSV

```
Date,Weekday,Region,Employee,Item,Units , Unit Cost , Total     ← HEADER
15-Dec-21,Wednesday,Central,Jones,Pen Set,700," $1.99 "," $1,393.00 "
16-Dec-21,Thursday,West,Kivell,Binder,85," $19.99 "," $1,699.15 "
     ↑         ↑                                                  ↑
  REGISTRO  SEPARADOR                            QUALIFICADOR DE TEXTO
```

| Parte | O que é | Detalhe |
|---|---|---|
| **Header (cabeçalho)** | A primeira linha, usada como **nome das colunas** | Nem todo CSV tem — alguns começam direto nos dados |
| **Separador (delimitador)** | Define **como as colunas são separadas** no arquivo de texto | `,` `;` `\t` `\|` |
| **Registro (linha)** | Cada linha abaixo do header é **um registro** | Uma quebra de linha = um novo registro |
| **Qualificador de texto** | As aspas `"` que envolvem valores | Protege valores que contêm o separador |
| **Quebra de linha** | Marca o fim do registro | `CRLF` (Windows) ou `LF` (Linux/Mac) |
| **Encoding** | Como os caracteres são gravados | UTF-8, Latin-1, ANSI |

> **Por que as aspas existem:** no exemplo, `" $1,393.00 "` contém uma vírgula **dentro** do valor. Sem as aspas, o leitor entenderia `$1` e `393.00` como duas colunas — e a linha inteira sairia desalinhada. É por isso que nomes como `"Silva, João"` também aparecem entre aspas.

> **O header importa mais do que parece:** ele é o que o pandas usa para nomear as colunas. Se o arquivo não tiver cabeçalho, é preciso avisar — senão o primeiro registro vira nome de coluna e você perde uma linha de dado:
>
> ```python
> df = pd.read_csv('dados.csv', header=None,
>                  names=['data', 'regiao', 'item', 'valor'])
> ```

Na barra de status do Bloco de Notas (canto inferior direito) aparecem duas informações valiosas antes mesmo de importar: o tipo de quebra de linha (`Windows CRLF`) e o encoding (`UTF-8`).

### Vantagens

- **Universal** — qualquer ferramenta lê (Excel, Python, SQL, Power BI, bloco de notas)
- **Leve** — só texto, sem formatação
- **Simples de gerar e automatizar**
- **Fácil de versionar** no Git (dá para ver o que mudou)

### Limitações

- **Não guarda tipos** — tudo é texto; a data `01/12/2025` e o número `1.234,50` dependem de quem lê para interpretar
- **Uma tabela só por arquivo** — não tem abas
- **Sem fórmulas, cores ou formatação**
- **Sem padrão único** — separador, encoding e formato de data variam

### As três armadilhas do CSV

**a) Separador**

Nem todo CSV usa vírgula. No Brasil é muito comum o **ponto e vírgula (`;`)**, porque a vírgula já é o separador decimal.

```csv
cliente;valor;data
Norma;1.234,50;01/12/2025
```

Também existe o **TSV**, separado por tabulação (`\t`).

*Sintoma de erro:* tudo cai em uma única coluna ao abrir.

**b) Encoding (codificação)**

O CSV precisa dizer como acentos são gravados. O padrão moderno é **UTF-8**; o Windows às vezes salva em **ANSI/Latin-1**.

*Sintoma de erro:* `João` vira `JoÃ£o` ou `Jo?o`.

**c) Separador decimal**

`1234.50` (padrão internacional) vs. `1234,50` (padrão brasileiro). Ler com a configuração errada transforma número em texto — ou multiplica valores por mil.

### Como abrir CSV corretamente

**No Excel — não use duplo clique.** Faça:

`Dados → Obter Dados → De Texto/CSV` → a janela permite escolher **origem do arquivo (encoding)** e **delimitador** antes de importar.

**Em Python (pandas):**
```python
import pandas as pd

df = pd.read_csv('clientes_dataset.csv')

# CSV brasileiro: ponto e vírgula + vírgula decimal
df = pd.read_csv(
    'vendas.csv',
    sep=';',
    decimal=',',
    encoding='utf-8'   # ou 'latin-1' se aparecerem acentos quebrados
)
```

---

## 3. XLSX — o formato do Excel

**O que é:** o formato **nativo de planilhas do Excel** (desde 2007). Por baixo, é um pacote compactado de arquivos XML — por isso é binário e mais pesado.

**Características:**
- Suporta **múltiplas abas, fórmulas e estilos**
- **Mais pesado e complexo** que o CSV
- **Não é ideal para automações**, mas **ótimo para visualização manual**

### O que o XLSX guarda e o CSV não

| Recurso | XLSX | CSV |
|---|---|---|
| Várias abas | ✅ | ❌ |
| Fórmulas | ✅ | ❌ |
| Formatação (cor, fonte, borda) | ✅ | ❌ |
| Tipos de dados preservados | ✅ | ❌ |
| Gráficos e tabelas dinâmicas | ✅ | ❌ |
| Validação de dados | ✅ | ❌ |
| Aberto em qualquer editor de texto | ❌ | ✅ |

### Vantagens

- Preserva **tipo de dado** (data continua data, número continua número)
- Ótimo para **entregar ao usuário final** — já vem legível e formatado
- Uma planilha pode reunir dado bruto, tratamento e resumo em abas diferentes

### Limitações

- **Limite de 1.048.576 linhas** por aba
- Arquivo **grande e lento** com muitos dados
- **Pouco confiável em automação** — alguém pode renomear uma aba, inserir uma linha ou mesclar células e quebrar o processo
- **Difícil de versionar** — o Git enxerga só um binário alterado
- Corre o risco da **autoformatação do Excel**: códigos como `00123` viram `123`, e `SET-1` vira data

### Formatos parentes

| Extensão | O que é |
|---|---|
| `.xls` | Excel antigo (até 2003), limite de 65.536 linhas |
| `.xlsm` | Com macros VBA habilitadas |
| `.xltx` | Modelo (template) |
| `.ods` | Formato aberto (LibreOffice/Google Sheets) |

### Lendo XLSX em Python

```python
# Uma aba específica
df = pd.read_excel('clientes_dataset.xlsx', sheet_name='Clientes')

# Ver quais abas existem
xls = pd.ExcelFile('clientes_dataset.xlsx')
print(xls.sheet_names)

# Pular linhas de título antes do cabeçalho real
df = pd.read_excel('relatorio.xlsx', skiprows=3)

# Salvar em várias abas
with pd.ExcelWriter('saida.xlsx') as writer:
    df_clientes.to_excel(writer, sheet_name='Clientes', index=False)
    df_resumo.to_excel(writer, sheet_name='Resumo', index=False)
```

> Requer a biblioteca `openpyxl` (`pip install openpyxl`).

---

## 4. JSON — dados de API

**JSON = JavaScript Object Notation.** É o formato padrão para **troca de dados entre sistemas** — praticamente toda API devolve JSON.

**Características:**
- Formato usado em **APIs** e dados estruturados em **chave–valor**
- Pode representar **dados mais complexos** (listas dentro de listas)
- Texto puro, legível por humanos
- **Semiestruturado** — cada registro pode ter campos diferentes

### Exemplo mínimo

```json
{
  "nome": "Ana",
  "idade": 34,
  "compras": ["calça", "camisa"]
}
```

Lendo peça por peça:

| Elemento | Papel |
|---|---|
| `{ }` | **Objeto** — um registro, um conjunto de pares chave–valor |
| `"nome"` | **Chave** — sempre entre aspas duplas |
| `"Ana"` | **Valor texto** — entre aspas |
| `34` | **Valor numérico** — sem aspas |
| `[ ]` | **Array (lista)** — vários valores na mesma chave |
| `,` | Separa os pares |

> A chave `compras` guarda **duas informações em um único campo**. É exatamente isso que o CSV não consegue fazer — e o motivo de o JSON precisar ser "achatado" antes de virar tabela.

### Como é por dentro (caso real)

```json
[
  {
    "cliente_id": 1,
    "nome": "Norma Fisher",
    "idade": 62,
    "endereco": {
      "cidade": "Elliottmouth",
      "estado": "NJ"
    },
    "compras": [
      { "data": "2025-01-26", "valor": 4635.94 }
    ],
    "ativo": false
  }
]
```

Repare: `endereco` é um objeto **dentro** do objeto, e `compras` é uma **lista**. Isso é impossível em CSV — e é exatamente a força do JSON.

### Tipos que o JSON reconhece

`string` (texto entre aspas) · `number` · `boolean` (`true`/`false`) · `null` · `object` (`{}`) · `array` (`[]`)

### Vantagens

- **Flexível** — estrutura hierárquica, campos opcionais
- **Preserva tipos** (número é número, booleano é booleano)
- **Padrão da web** — APIs, apps, bancos NoSQL (MongoDB)
- Legível por pessoas e por máquinas

### Limitações

- **Não é tabular** — precisa ser "achatado" antes de virar tabela
- Mais **verboso** que CSV (repete o nome do campo em todo registro)
- Não abre bem no Excel sem tratamento
- Estrutura pode **variar entre registros**, o que exige cuidado ao processar

### Lendo JSON em Python

```python
import pandas as pd
import json

# JSON simples (lista de objetos)
df = pd.read_json('clientes.json')

# Direto de uma API
import requests
resposta = requests.get('https://api.exemplo.com/clientes')
dados = resposta.json()

# Achatar estrutura aninhada em colunas
df = pd.json_normalize(dados)
# gera colunas como: endereco.cidade, endereco.estado

# Expandir uma lista aninhada em várias linhas
df = pd.json_normalize(
    dados,
    record_path='compras',
    meta=['cliente_id', 'nome']
)
```

> **JSON Lines (`.jsonl`)** — um JSON por linha, sem colchetes envolvendo tudo. Muito usado em logs e streaming, porque permite ler o arquivo aos poucos: `pd.read_json('log.jsonl', lines=True)`.

---

## 5. Comparativo geral

| | CSV | XLSX | JSON |
|---|---|---|---|
| Tipo de arquivo | Texto | Binário | Texto |
| Estrutura | Tabular | Tabular (com abas) | Hierárquica |
| Preserva tipos | ❌ | ✅ | ✅ |
| Tamanho | Pequeno | Grande | Médio/grande |
| Velocidade de leitura | Rápida | Lenta | Média |
| Abas múltiplas | ❌ | ✅ | Não se aplica |
| Fórmulas/formatação | ❌ | ✅ | ❌ |
| Dados aninhados | ❌ | ❌ | ✅ |
| Bom para automação | ✅ | ⚠️ | ✅ |
| Bom para o usuário final | ⚠️ | ✅ | ❌ |
| Versionável no Git | ✅ | ❌ | ✅ |
| Origem típica | Exportação de sistema/banco | Trabalho manual, relatório | API, aplicação web |

### Qual escolher

| Situação | Formato |
|---|---|
| Trocar dados entre sistemas ou carregar num banco | **CSV** |
| Entregar relatório para alguém abrir e ler | **XLSX** |
| Consumir dados de API | **JSON** |
| Automatizar um pipeline recorrente | **CSV** ou **Parquet** |
| Base grande para análise repetida | **Parquet** |
| Dados com estrutura variável ou aninhada | **JSON** |

---

## 6. Outros formatos que você vai encontrar

| Formato | O que é | Quando aparece |
|---|---|---|
| **TXT** | Texto livre ou tabular com delimitador variado | Exportação de sistemas legados |
| **TSV** | Como CSV, separado por tabulação | Bases científicas |
| **XML** | Marcação hierárquica, antecessor do JSON | Notas fiscais (NF-e), sistemas antigos, bancos |
| **Parquet** | Colunar e comprimido | Data lakes, big data — padrão em nuvem |
| **Avro / ORC** | Binários para big data | Ecossistema Hadoop/Spark |
| **PDF** | Documento não estruturado | Relatórios — extrair dado dele é trabalhoso |
| **SQLite (`.db`)** | Banco de dados em um único arquivo | Aplicativos, projetos locais |

> **Parquet** merece atenção: é **colunar**, o que significa ler só as colunas necessárias. Um CSV de 1 GB costuma virar ~100 MB em Parquet e ser lido várias vezes mais rápido. É o formato padrão de data lake na nuvem (S3, Cloud Storage, ADLS) — ver [cloud-armazenamento.md](cloud-armazenamento.md).
>
> ```python
> df.to_parquet('clientes.parquet')
> df = pd.read_parquet('clientes.parquet')
> ```

---

## 7. Checklist ao receber um arquivo novo

1. **Qual a extensão?** — define como abrir.
2. **Qual o tamanho?** — acima de ~100 MB, esqueça o Excel.
3. **Se for CSV:** abra primeiro no Bloco de Notas e confira **separador, encoding e cabeçalho**.
4. **Se for XLSX:** veja **quantas abas** existem e se há linhas de título antes do cabeçalho real.
5. **Se for JSON:** verifique se é lista de objetos ou objeto único, e se há **campos aninhados**.
6. **O cabeçalho está na primeira linha?**
7. **Como as datas estão escritas?** (`DD/MM/AAAA` ou `AAAA-MM-DD`)
8. **Qual o separador decimal?** (ponto ou vírgula)
9. **Existe documentação/dicionário de dados?**
10. **Guarde o arquivo original intacto** — trabalhe sempre em cópia.

> Depois de abrir o arquivo, o próximo passo é explorar o conteúdo: ver [excel-exploracao-dados.md](excel-exploracao-dados.md).

---

## 8. Convertendo entre formatos

```python
import pandas as pd

df = pd.read_csv('clientes_dataset.csv')

# CSV → Excel
df.to_excel('clientes.xlsx', index=False)

# CSV → JSON
df.to_json('clientes.json', orient='records', force_ascii=False, indent=2)

# CSV → Parquet
df.to_parquet('clientes.parquet', index=False)

# Excel → CSV (padrão brasileiro)
pd.read_excel('clientes.xlsx').to_csv(
    'clientes_br.csv', sep=';', decimal=',', index=False, encoding='utf-8-sig'
)
```

> `index=False` evita criar uma coluna extra sem nome com o índice do pandas — erro muito comum ao exportar.
>
> `utf-8-sig` grava o CSV com marcação BOM, o que faz o **Excel abrir os acentos corretamente** com duplo clique.
