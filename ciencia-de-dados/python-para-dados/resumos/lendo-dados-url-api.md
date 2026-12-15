# Lendo Dados de URL e APIs com Python

> Como buscar dados que não estão no seu computador: arquivos publicados na web e APIs que devolvem JSON.
>
> Continuação de [lendo-dados-pandas.md](lendo-dados-pandas.md).

---

## 1. Por que ler direto da web

Até aqui o dado vinha de um arquivo local. Mas boa parte do dado real está **em outro lugar** — num portal público, num repositório, num sistema que expõe uma API.

Ler direto da fonte tem três vantagens:

- **Sem download manual** — o código busca sozinho, toda vez que rodar
- **Sempre atualizado** — se a fonte muda, sua análise acompanha
- **Reprodutível** — quem abrir seu notebook baixa o mesmo dado, sem precisar receber o arquivo junto

> A contrapartida: você fica **dependente da fonte**. Se o link cair, mudar de endereço ou exigir login, o código quebra. Por isso, em projeto sério, baixa-se uma vez e guarda-se uma cópia.

---

## 2. Parte 1 — Lendo um CSV de uma URL

Você pode usar `pd.read_csv()` **diretamente com o link para o arquivo**.

```python
import pandas as pd

# Exemplo: base pública (ajustável conforme disponibilidade)
csv_url = "https://people.sc.fsu.edu/~jburkardt/data/csv/airtravel.csv"
df_url = pd.read_csv(csv_url)
df_url.head()
```

Resultado:

```
  Month   "1958"  "1959"  "1960"
0   JAN      340     360     417
1   FEB      318     342     391
2   MAR      362     406     419
3   APR      348     396     461
4   MAY      363     420     472
```

### O que mudou em relação ao arquivo local

**Nada, do ponto de vista do código.** É a mesma função `read_csv()` — só que, no lugar do caminho, vai a URL.

Por baixo, o pandas percebe que a string começa com `http://` ou `https://`, faz o download do conteúdo para a memória e o interpreta como CSV. O arquivo **não fica salvo no disco**: existe apenas enquanto a sessão estiver viva.

### Guardar a URL em uma variável

```python
csv_url = "https://..."          # 1. guarda o endereço
df_url = pd.read_csv(csv_url)    # 2. usa a variável
```

Funciona igual a colocar o link direto dentro dos parênteses, mas é melhor prática: o endereço fica visível e fácil de trocar, e a linha de leitura não vira uma sopa de caracteres.

### O detalhe das aspas no cabeçalho

Repare nos nomes das colunas do resultado: `"1958"`, `"1959"`, `"1960"` — **com aspas dentro do nome**. Isso acontece porque o arquivo original tem um espaço depois da vírgula:

```csv
"Month", "1958", "1959", "1960"
```

O pandas separa pela vírgula e recebe ` "1958"` — com espaço na frente — e, por causa do espaço, não reconhece as aspas como qualificador de texto. Elas acabam virando parte do nome.

Duas formas de resolver:

```python
# Opção 1: pedir para ignorar espaços após o separador
df_url = pd.read_csv(csv_url, skipinitialspace=True)

# Opção 2: limpar os nomes depois de ler
df_url.columns = df_url.columns.str.strip().str.replace('"', '')
```

> Esse é um bom lembrete de que **`head()` não serve só para "ver se veio"** — serve para conferir se veio *certo*. Sem olhar, você só descobriria o problema mais tarde, quando `df_url["1958"]` desse `KeyError`.

### Requisitos para funcionar

A URL precisa apontar para o **arquivo em si**, não para a página que fala sobre ele:

```python
# ✅ link direto para o .csv
"https://exemplo.com/dados/vendas.csv"

# ❌ página HTML que contém um botão de download
"https://exemplo.com/pagina-de-downloads"
```

**No GitHub**, o link da interface mostra a página; é preciso o link **raw**:

```python
# ❌ página do GitHub
"https://github.com/usuario/repo/blob/main/dados.csv"

# ✅ conteúdo bruto
"https://raw.githubusercontent.com/usuario/repo/main/dados.csv"
```

Use o botão **Raw** na página do arquivo para pegar o endereço certo.

### Outros formatos também aceitam URL

```python
df = pd.read_excel("https://exemplo.com/planilha.xlsx")
df = pd.read_json("https://exemplo.com/dados.json")
df = pd.read_parquet("https://exemplo.com/dados.parquet")

# Tabelas dentro de uma página HTML — devolve uma LISTA de DataFrames
tabelas = pd.read_html("https://pt.wikipedia.org/wiki/Lista_de_estados_do_Brasil")
df = tabelas[0]
```

> `read_html()` é surpreendentemente útil para pegar tabelas de páginas da Wikipédia e de portais governamentais. Requer `lxml` (`pip install lxml`).

### Quando dá erro

| Erro | Causa provável | O que fazer |
|---|---|---|
| `HTTP Error 404` | Link errado ou arquivo removido | Conferir o endereço no navegador |
| `HTTP Error 403` | Servidor bloqueia acesso automatizado | Baixar com `requests` e cabeçalho próprio |
| `ParserError` | O link devolveu HTML, não CSV | Usar o link raw/direto |
| `URLError` / timeout | Sem internet ou servidor fora do ar | Tentar de novo, ou usar cópia local |
| Acentos quebrados | Encoding | `encoding="latin-1"` |

Para o caso do `403`:

```python
import requests, io

headers = {"User-Agent": "Mozilla/5.0"}
resposta = requests.get(csv_url, headers=headers)
df = pd.read_csv(io.StringIO(resposta.text))
```

### Baixando uma cópia local

Depois de confirmar que a leitura funcionou, vale guardar:

```python
df_url.to_csv("airtravel.csv", index=False)
```

Assim a análise continua funcionando mesmo se o site sair do ar — e roda mais rápido, sem baixar tudo de novo a cada execução.

---

## 3. Parte 2 — Lendo dados de uma API

### O que é uma API

**API = Application Programming Interface.** É uma "porta de entrada" que um sistema abre para outros programas pedirem dados — sem precisar de site, login manual ou download.

A analogia do restaurante: você (o código) faz o **pedido** ao garçom (a API), a cozinha (o servidor) prepara, e o garçom traz o **prato** (os dados, quase sempre em JSON). Você não precisa saber como a cozinha funciona.

**Diferença para o CSV da URL:** o arquivo é estático — está lá, pronto, sempre igual. A API é **dinâmica**: você faz uma pergunta com parâmetros e ela monta a resposta na hora.

### O básico com `requests`

Uma API geralmente retorna dados no formato **JSON**, que podemos converter em DataFrame.

```python
import requests

# Exemplo: API pública de fatos sobre gatos (https://catfact.ninja)
url = "https://catfact.ninja/fact"
resposta = requests.get(url)
dados = resposta.json()
dados
```

Saída:

```python
{'fact': 'Cats have 32 muscles in each ear.', 'length': 33}
```

### Linha a linha

| Linha | O que faz |
|---|---|
| `import requests` | Carrega a biblioteca que faz requisições HTTP — é ela que "conversa" com a web |
| `url = "..."` | Guarda o endereço do **endpoint** (o ponto exato da API que se quer consultar) |
| `requests.get(url)` | Faz o pedido e devolve um objeto **Response** — ainda não são os dados |
| `resposta.json()` | Converte o JSON da resposta em objeto Python (dicionário ou lista) |
| `dados` | Exibe o resultado |

**O ponto que mais confunde:** `resposta` **não é o dado**. É um objeto que contém o dado, o código de status, os cabeçalhos e mais. Rodar `print(resposta)` mostra apenas `<Response [200]>`. O conteúdo só aparece depois do `.json()`.

```python
resposta              # <Response [200]>
resposta.status_code  # 200
resposta.text         # '{"fact":"Cats have 32...","length":33}'  ← texto puro
resposta.json()       # {'fact': 'Cats have 32...', 'length': 33} ← já convertido
```

`.text` devolve string; `.json()` devolve estrutura Python pronta para uso. Use sempre `.json()` quando a API retornar JSON.

### Transformando a resposta JSON em DataFrame

```python
df_api = pd.DataFrame([dados])
df_api
```

```
                                                fact  length
0  Cats only sweat through their paws and nowhere...      65
```

**Por que os colchetes em `[dados]`?**

O `pd.DataFrame()` espera receber uma **coleção de registros** — algo que ele possa percorrer, transformando cada item em uma linha. Mas `dados` é **um dicionário único**:

```python
{'fact': 'Cats only sweat through their paws...', 'length': 65}
```

Sem os colchetes, o pandas tenta interpretar cada valor (`'Cats only sweat...'`, `65`) como se fosse uma coluna inteira — e não sabe quantas linhas criar:

```python
pd.DataFrame(dados)     # ❌ ValueError: If using all scalar values,
                        #    you must pass an index
pd.DataFrame([dados])   # ✅ uma lista com 1 dicionário → 1 linha
```

Os colchetes dizem: *"aqui está uma lista de registros — só que ela tem um registro só"*. As **chaves** do dicionário viram os **nomes das colunas**; os **valores** viram o conteúdo da linha.

A mesma lógica com mais de um registro:

```python
pd.DataFrame([
    {'fact': 'Gatos dormem 70% da vida.', 'length': 25},
    {'fact': 'Gatos têm 32 músculos na orelha.', 'length': 32}
])
# → 2 linhas, mesmas 2 colunas
```

> **Resumindo a regra:**
> - JSON é **uma lista** de objetos → `pd.DataFrame(dados)`
> - JSON é **um objeto só** → `pd.DataFrame([dados])`
> - Os registros estão **dentro de uma chave** → `pd.DataFrame(dados['data'])`
> - Há campos **aninhados** → `pd.json_normalize(dados)`

### Navegando dentro da estrutura do JSON

Três coisas para ter em mente:

- **Nem toda API retorna uma tabela pronta**
- Às vezes é preciso **navegar dentro da estrutura do JSON** (listas, dicionários)
- Use **`.json()` para explorar a estrutura primeiro**

O endpoint `/facts` — no plural — devolve vários registros, mas eles não estão soltos:

```python
# Outro exemplo: lista de fatos (mais de um registro)
url = "https://catfact.ninja/facts"
resposta = requests.get(url)
dados = resposta.json()
dados.keys()
```

```python
dict_keys(['current_page', 'data', 'first_page_url', 'from', 'last_page',
           'last_page_url', 'links', 'next_page_url', 'path', 'per_page',
           'prev_page_url', 'to', 'total'])
```

**O `.keys()` é o mapa.** Ele mostra que a resposta tem 13 chaves — e apenas **uma** delas (`data`) contém os dados de verdade. Todo o resto é **metadado**: em que página você está, quantos registros existem no total, qual o link da próxima página.

```python
# Acessando os fatos
fatos = dados['data']

# Convertendo em DataFrame
df_fatos = pd.DataFrame(fatos)
df_fatos.head()
```

```
                                                fact  length
0  Cats only sweat through their paws and nowhere...      65
1  The technical term for a cat's hairball is a b...      55
...
```

> Guardar em `fatos` antes de montar o DataFrame é opcional — `pd.DataFrame(dados['data'])` faz o mesmo. Mas separar em duas linhas deixa explícito **onde os dados estavam**, e facilita inspecionar (`type(fatos)`, `len(fatos)`, `fatos[0]`) quando algo não sai como esperado.

### O método de exploração

Quando a estrutura for desconhecida, vá descendo um nível por vez:

```python
type(dados)      # dict  → tem chaves, use .keys()
dados.keys()     # descobre os nomes das chaves
type(dados['data'])   # list → é uma coleção de registros
len(dados['data'])    # quantos registros vieram
dados['data'][0]      # olha o PRIMEIRO registro e seus campos
```

A regra é simples:

| O que `type()` retorna | O que fazer |
|---|---|
| `dict` | `.keys()` para ver as chaves, e escolher uma |
| `list` | `[0]` para olhar o primeiro item |
| `str` / `int` | Chegou no valor final |

Quando o primeiro registro for um dicionário **plano** (só pares chave–valor simples), a lista está pronta para virar DataFrame. Se ainda houver dicionário ou lista dentro dele, use `pd.json_normalize()` para achatar.

> Esse é o padrão da maioria das APIs: metadados por fora, registros dentro de uma chave — que pode se chamar `data`, `results`, `items`, `records`, `content`. Por isso **sempre inspecione antes de montar o DataFrame**: não existe caminho único que sirva para todas.

### Os quatro passos, sempre os mesmos

1. **Montar a URL** do endpoint
2. **`requests.get()`** — faz o pedido
3. **Conferir o `status_code`** — deu certo?
4. **`.json()`** e transformar em DataFrame

### Códigos de status

Sempre confira antes de tentar ler os dados:

| Código | Significado |
|---|---|
| **200** | OK — deu certo |
| **201** | Criado (em envios) |
| **400** | Requisição malformada |
| **401** | Não autenticado — falta a chave |
| **403** | Sem permissão |
| **404** | Endpoint não existe |
| **429** | Excesso de requisições — espere |
| **500** | Erro no servidor (não é culpa sua) |

```python
if resposta.status_code == 200:
    dados = resposta.json()
else:
    print(f"Erro {resposta.status_code}: {resposta.text}")
```

### Passando parâmetros

Parâmetros filtram o que a API devolve. Vão depois do `?` na URL, mas o jeito limpo é usar `params`:

```python
params = {
    "estado": "SP",
    "ano": 2025,
    "limite": 100
}
resposta = requests.get("https://api.exemplo.com/clientes", params=params)

print(resposta.url)
# https://api.exemplo.com/clientes?estado=SP&ano=2025&limite=100
```

Deixar o pandas montar a URL evita erros de codificação (espaços, acentos, `&`).

### Autenticação

Muitas APIs exigem uma **chave** (API key ou token):

```python
headers = {"Authorization": "Bearer SEU_TOKEN_AQUI"}
resposta = requests.get(url, headers=headers)
```

> **Nunca escreva a chave direto no notebook** que você vai compartilhar ou subir no GitHub — ela fica salva no arquivo e pode ser usada por qualquer um. Use variável de ambiente ou, no Colab, o painel de **Secrets** (ícone de chave na barra lateral):
>
> ```python
> from google.colab import userdata
> token = userdata.get('MINHA_API_KEY')
> ```

### Transformando a resposta em tabela

O JSON quase nunca vem no formato de tabela pronta. Três situações comuns:

```python
dados = resposta.json()

# 1. Lista simples de objetos → direto
df = pd.DataFrame(dados)

# 2. Os registros estão dentro de uma chave
# {"status": "ok", "resultados": [ {...}, {...} ]}
df = pd.DataFrame(dados["resultados"])

# 3. Há campos aninhados → achatar
df = pd.json_normalize(dados["resultados"])
# gera colunas como: endereco.cidade, endereco.estado
```

> Antes de montar o DataFrame, **olhe a estrutura**: `print(dados)` ou `dados.keys()`. Não existe fórmula única — cada API organiza a resposta do seu jeito, e é preciso ver antes de decidir. Ver [formatos-arquivos-dados.md](../../fundamentos/formatos-arquivos-dados.md) para a anatomia do JSON.

### Exemplo completo com API pública

```python
import requests
import pandas as pd

# ViaCEP — consulta de endereço por CEP, sem autenticação
cep = "01310100"
resposta = requests.get(f"https://viacep.com.br/ws/{cep}/json/")

if resposta.status_code == 200:
    dados = resposta.json()
    print(dados)
    # {'cep': '01310-100', 'logradouro': 'Avenida Paulista', 'bairro': 'Bela Vista',
    #  'localidade': 'São Paulo', 'uf': 'SP', ...}
```

Consultando vários CEPs e montando uma tabela:

```python
import time

ceps = ["01310100", "20040020", "30130010"]
registros = []

for cep in ceps:
    resposta = requests.get(f"https://viacep.com.br/ws/{cep}/json/")
    if resposta.status_code == 200:
        registros.append(resposta.json())
    time.sleep(0.5)      # pausa entre chamadas — não sobrecarrega o servidor

df_enderecos = pd.DataFrame(registros)
df_enderecos.head()
```

> **O `time.sleep()` não é detalhe.** Disparar centenas de requisições seguidas costuma resultar em erro `429` ou bloqueio do seu IP. Uma pausa curta entre chamadas é boa educação — e mantém seu acesso funcionando.

### Paginação

APIs raramente devolvem tudo de uma vez. Elas entregam em páginas:

```python
todos = []
pagina = 1

while True:
    resposta = requests.get(url, params={"pagina": pagina, "limite": 100})
    dados = resposta.json()

    if not dados:            # página vazia = acabou
        break

    todos.extend(dados)
    pagina += 1

    if pagina > 50:          # trava de segurança contra loop infinito
        break

df = pd.DataFrame(todos)
```

> Sempre coloque uma **trava de segurança** no laço. Um erro na condição de parada vira loop infinito batendo na API — e é assim que se toma bloqueio.

### Tratando falhas

```python
try:
    resposta = requests.get(url, timeout=10)
    resposta.raise_for_status()      # levanta erro se o status não for 2xx
    dados = resposta.json()
except requests.exceptions.Timeout:
    print("A API demorou demais para responder.")
except requests.exceptions.RequestException as e:
    print(f"Falha na requisição: {e}")
```

`timeout=10` evita que o notebook trave para sempre esperando uma resposta que não vem.

---

## 4. APIs públicas para praticar

| API | O que oferece | Autenticação |
|---|---|---|
| **ViaCEP** | Endereço por CEP | Não |
| **Brasil API** | CEP, CNPJ, bancos, feriados, DDD | Não |
| **IBGE** | Municípios, estados, população, IPCA | Não |
| **Banco Central (SGS)** | Séries econômicas: dólar, Selic, IPCA | Não |
| **Portal da Transparência** | Gastos públicos federais | Chave gratuita |
| **Dados.gov.br** | Catálogo de dados abertos | Varia |
| **OpenWeather** | Clima e previsão | Chave gratuita |

Exemplo com a Brasil API:

```python
resposta = requests.get("https://brasilapi.com.br/api/feriados/v1/2026")
df_feriados = pd.DataFrame(resposta.json())
df_feriados.head()
```

---

## 5. Comparativo das formas de obter dados

| | Arquivo local | CSV de URL | API |
|---|---|---|---|
| Como se lê | `pd.read_csv("arquivo.csv")` | `pd.read_csv(url)` | `requests.get()` + `.json()` |
| Formato | CSV, XLSX, JSON | Geralmente CSV | Geralmente JSON |
| Atualização | Manual | Automática | Automática, em tempo real |
| Filtrar na origem | ❌ | ❌ | ✅ (via parâmetros) |
| Precisa de internet | ❌ | ✅ | ✅ |
| Autenticação | — | Raramente | Frequente |
| Dificuldade | Baixa | Baixa | Média |

---

## 6. Boas práticas

- **Confira o `status_code`** antes de tentar ler os dados.
- **Guarde uma cópia local** do que baixou — a fonte pode sair do ar.
- **Nunca versione chaves de API** em notebook ou repositório.
- **Respeite os limites** da API: pausa entre chamadas e atenção ao `429`.
- **Leia a documentação** antes de sair chamando — economiza horas.
- **Teste com poucos registros** (`limite=10`) antes de puxar tudo.
- **Verifique os termos de uso** — nem todo dado público pode ser redistribuído.
- **Trate as falhas** com `try/except` e `timeout`, sobretudo em código que roda sozinho.

> **Diferença entre API e web scraping:** a API é a porta oficial, feita para ser usada por programas — estável e documentada. Scraping é raspar o HTML da página, e quebra a cada mudança de layout. Sempre que houver API, use a API.
