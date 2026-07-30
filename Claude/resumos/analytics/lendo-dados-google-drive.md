# Lendo Arquivos do Google Drive no Colab

> Como conectar o Colab ao seu Drive para ler e salvar arquivos que **não desaparecem** quando a sessão termina.
>
> Parte da sequência de coleta de dados: [lendo-dados-pandas.md](lendo-dados-pandas.md) · [lendo-dados-url-api.md](lendo-dados-url-api.md)

**Ideal para:** CSVs, Excel, imagens e qualquer outro arquivo usado em análise de dados.

---

## 1. Por que montar o Drive

No Colab existem três formas de trazer um arquivo — e elas não são equivalentes:

| Forma | Persiste? | Quando usar |
|---|---|---|
| **Upload manual** (`/content/`) | ❌ Some quando a sessão expira | Teste rápido, arquivo único |
| **URL / API** | ✅ Sempre disponível | Dado público |
| **Google Drive** | ✅ Fica salvo na sua conta | **Projetos de verdade** |

O problema do upload manual: o `/content/` é uma pasta **temporária** da máquina virtual. Quando a sessão do Colab expira por inatividade — ou quando você fecha e volta no dia seguinte —, o arquivo sumiu e é preciso enviá-lo de novo. Em um projeto com 5 arquivos, isso vira rotina irritante.

Montando o Drive, o arquivo fica onde já estava: na sua conta do Google. O notebook apenas **enxerga** a pasta.

---

## 2. Passo 1 — Conectando o Colab ao seu Google Drive

Isso permite que você navegue pelas suas pastas e leia arquivos diretamente de lá.

```python
from google.colab import drive

drive.mount('/content/drive')
```

Isso vai abrir uma caixinha pedindo **permissão**. Clique no link, copie o código e cole no campo indicado.

> Em versões mais recentes do Colab, aparece um botão **"Conectar ao Google Drive"** e uma janela de autorização — sem código para copiar. O efeito é o mesmo.

### O que cada parte faz

| Parte | O que é |
|---|---|
| `from google.colab import drive` | Importa o módulo `drive`, que só existe dentro do Colab |
| `drive.mount(...)` | **Monta** o Drive — liga sua conta à máquina virtual |
| `'/content/drive'` | O **ponto de montagem**: a pasta onde o Drive vai aparecer |

Saída esperada:

```
Mounted at /content/drive
```

> **"Montar" significa o quê?** É um termo de sistemas operacionais: tornar um armazenamento externo acessível como se fosse uma pasta local. Depois de montado, o Python trata o Drive como qualquer outra pasta — `pd.read_csv()` não sabe nem precisa saber que o arquivo está na nuvem.

### Sobre a permissão

A janela pede acesso aos seus arquivos do Drive. Alguns pontos:

- A autorização vale **só para aquela sessão** — ao reconectar, é preciso autorizar de novo.
- O acesso é concedido ao **Colab**, não a quem receber o link do notebook: quem abrir uma cópia vai montar o **próprio** Drive, não o seu.
- Se você usa mais de uma conta Google, confira **qual delas** está sendo autorizada — é a causa nº 1 de "o arquivo existe mas não aparece".

```python
# Forçar nova autorização (útil ao trocar de conta)
drive.mount('/content/drive', force_remount=True)
```

---

## 3. Passo 2 — Encontrando o caminho do arquivo

Depois de montar o Drive, você verá uma pasta `/content/drive/MyDrive/`.

Coloque seu arquivo na pasta **Meu Drive** ou em uma subpasta e copie o caminho completo.

### Exemplo

Se seu arquivo estiver em `Meu Drive/dados/clientes.csv`, use:

```
/content/drive/MyDrive/dados/clientes.csv
```

### Traduzindo o que você vê no navegador para o código

| No Google Drive (navegador) | No Colab (código) |
|---|---|
| `Meu Drive` | `/content/drive/MyDrive` |
| `Meu Drive/dados/clientes.csv` | `/content/drive/MyDrive/dados/clientes.csv` |
| `Meu Drive/projeto/base.xlsx` | `/content/drive/MyDrive/projeto/base.xlsx` |
| `Drives compartilhados/equipe/x.csv` | `/content/drive/Shareddrives/equipe/x.csv` |

A regra: troque **`Meu Drive`** por **`/content/drive/MyDrive`** e mantenha o resto do caminho igual.

Decompondo:

```
/content/drive/MyDrive/dados/clientes.csv
└──────┬─────┘ └──┬──┘ └─┬─┘ └────┬─────┘
  ponto de       raiz    pasta   arquivo
  montagem     do Drive
```

> **Cuidado com o nome:** no navegador aparece **"Meu Drive"** (em português, com espaço), mas no caminho é sempre **`MyDrive`** — em inglês e sem espaço. Escrever `/content/drive/Meu Drive/...` é um `FileNotFoundError` garantido.
>
> O mesmo vale para os drives compartilhados: no código são `Shareddrives`, sem espaço.

### O jeito mais seguro de pegar o caminho

Na **barra lateral esquerda** do Colab, clique no ícone de **pasta** (Arquivos):

1. Abra `drive` → `MyDrive` → navegue até o arquivo
2. Clique com o **botão direito** no arquivo
3. Escolha **Copiar caminho**
4. Cole no código

Isso elimina erro de digitação, que é a causa mais comum de falha nessa etapa.

### Explorando pelo código

```python
import os

# O que existe na raiz do Drive
os.listdir('/content/drive/MyDrive')

# O que existe em uma pasta específica
os.listdir('/content/drive/MyDrive/dados')

# Conferir se o arquivo está lá antes de tentar ler
caminho = '/content/drive/MyDrive/dados/clientes_dataset.csv'
os.path.exists(caminho)     # True ou False
```

Para encontrar um arquivo cujo local você esqueceu:

```python
import glob

# Todos os CSVs em qualquer subpasta do Drive
glob.glob('/content/drive/MyDrive/**/*.csv', recursive=True)
```

---

## 4. Passo 3 — Lendo o arquivo

Daqui em diante **não há nada de novo**: é o mesmo `pandas` de sempre, só que com o caminho do Drive.

```python
import pandas as pd

caminho = '/content/drive/MyDrive/clientes_dataset.xlsx'
df = pd.read_excel(caminho)
df.head()
```

Guardar o caminho na variável `caminho` deixa a linha de leitura curta e o endereço fácil de trocar — mesma ideia do `csv_url` em [lendo-dados-url-api.md](lendo-dados-url-api.md).

### Funciona também com arquivos Excel

```python
caminho_excel = '/content/drive/MyDrive/dados/clientes.xlsx'
df_excel = pd.read_excel(caminho_excel)
df_excel.head()
```

E com qualquer outro formato — o que muda é só a função:

```python
df = pd.read_csv('/content/drive/MyDrive/dados/clientes.csv')
df = pd.read_excel('/content/drive/MyDrive/dados/clientes.xlsx', sheet_name='Dados')
df = pd.read_json('/content/drive/MyDrive/dados/clientes.json')
df = pd.read_parquet('/content/drive/MyDrive/dados/clientes.parquet')
```

> **O ponto central da aula:** o pandas **não sabe** que o arquivo está no Drive. Para ele, `/content/drive/MyDrive/...` é apenas mais um caminho de pasta. Toda a diferença foi feita pelo `drive.mount()` — depois disso, é análise normal.

> **Excel no Colab:** `read_excel()` já funciona sem instalar nada. Se aparecer erro pedindo engine, rode `!pip install openpyxl`. E lembre de conferir `sheet_name` quando a planilha tiver mais de uma aba — sem esse parâmetro, o pandas lê apenas a **primeira**, que nem sempre é a que você quer.

E para imagens ou qualquer outro arquivo:

```python
from PIL import Image
img = Image.open('/content/drive/MyDrive/imagens/grafico.png')
img
```

### Organizando o caminho em variáveis

Com vários arquivos na mesma pasta, vale separar a pasta do nome:

```python
PASTA = '/content/drive/MyDrive/projeto_clientes/dados/'

df_clientes = pd.read_csv(PASTA + 'clientes.csv')
df_vendas   = pd.read_csv(PASTA + 'vendas.csv')
df_produtos = pd.read_csv(PASTA + 'produtos.csv')
```

Se a pasta mudar de lugar, você corrige **uma linha** em vez de todas.

---

## 5. Salvando de volta no Drive

O caminho funciona nos dois sentidos — e é aqui que o Drive ganha do upload manual:

```python
df_tratado.to_csv('/content/drive/MyDrive/dados/clientes_tratado.csv', index=False)
df_tratado.to_excel('/content/drive/MyDrive/dados/clientes_tratado.xlsx', index=False)

# Salvando um gráfico
import matplotlib.pyplot as plt
plt.savefig('/content/drive/MyDrive/graficos/vendas_por_estado.png', dpi=150)
```

O arquivo aparece no Drive em segundos e continua lá depois que a sessão morrer.

Criando a pasta antes, se ela não existir:

```python
import os
os.makedirs('/content/drive/MyDrive/projeto_clientes/saidas', exist_ok=True)
```

> `exist_ok=True` evita erro caso a pasta já exista — sem isso, rodar a célula duas vezes quebra.

> **Nunca sobrescreva o arquivo bruto.** Salve o tratado com outro nome. O `_raw` é sua rede de segurança: se o tratamento estiver errado, você refaz a partir dele.

---

## 6. Erros comuns

| Erro | Causa | Solução |
|---|---|---|
| `FileNotFoundError` | Caminho errado ou Drive não montado | Copiar caminho pela barra lateral; conferir se rodou o `mount` |
| `MessageError: Error: credential propagation was unsuccessful` | Autorização não concluída | Rodar de novo e completar a permissão |
| Arquivo existe mas não aparece | Conta Google diferente | `force_remount=True` e autorizar a conta certa |
| Pasta `drive` vazia | O `mount` não rodou nesta sessão | Executar a célula de montagem |
| `Transport endpoint is not connected` | Sessão caiu | `drive.mount(..., force_remount=True)` |
| Leitura muito lenta | Arquivo grande lido do Drive | Copiar para `/content/` e ler de lá |

### Sobre nomes com espaço e acento

Funcionam, mas dão trabalho. `'/content/drive/MyDrive/Minha Pasta/Relatório Final.csv'` é válido em Python — o problema aparece ao usar comandos de shell (`!cp`, `!ls`), que exigem escapar os espaços.

Recomendação: nomeie pastas e arquivos sem espaço, sem acento e em minúsculas — `dados_brutos/relatorio_final.csv`. Facilita a vida em todo o resto do fluxo.

### Quando o arquivo é grande

Ler direto do Drive é mais lento que ler do disco local, porque cada leitura passa pela rede. Com arquivos grandes, copie uma vez para a sessão:

```python
!cp '/content/drive/MyDrive/dados/base_grande.csv' /content/
df = pd.read_csv('/content/base_grande.csv')     # agora local, bem mais rápido
```

---

## 7. Desmontando

```python
drive.flush_and_unmount()
```

Raramente necessário. Serve para forçar a gravação de tudo que está pendente antes de encerrar, ou para trocar de conta.

---

## 8. Estrutura de projeto recomendada

Organizar as pastas antes de começar poupa muito tempo depois:

```
MyDrive/
└── projeto_clientes/
    ├── dados/
    │   ├── brutos/          ← arquivos originais, nunca alterados
    │   └── tratados/        ← resultado da limpeza
    ├── notebooks/
    └── saidas/
        ├── graficos/
        └── relatorios/
```

```python
PROJETO = '/content/drive/MyDrive/projeto_clientes/'

df_raw = pd.read_csv(PROJETO + 'dados/brutos/clientes.csv')
# ... tratamento ...
df_limpo.to_csv(PROJETO + 'dados/tratados/clientes_limpo.csv', index=False)
```

> A separação **brutos × tratados** é a mesma lógica do `df_clientes_raw` no código: o original permanece intocado, e todo resultado é derivado dele. Se o tratamento mudar, é só rodar de novo.

---

## 9. Comparativo — de onde ler no Colab

| | Upload `/content/` | Google Drive | URL / API |
|---|---|---|---|
| Persiste após a sessão | ❌ | ✅ | ✅ (na origem) |
| Precisa autorizar | ❌ | ✅ | Depende |
| Velocidade de leitura | Rápida | Média | Depende da rede |
| Bom para arquivo grande | ✅ | ⚠️ | ❌ |
| Dado privado | ✅ | ✅ | ⚠️ |
| Compartilhar o notebook | Cada um envia o seu | Cada um usa o próprio Drive | Todos leem a mesma fonte |

**Resumo prático:** teste rápido → upload. Projeto seu, com dado privado → **Drive**. Dado público que outros vão reproduzir → URL.
