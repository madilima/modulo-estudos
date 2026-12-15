# Notebooks — Jupyter e Google Colab

> O que é um notebook, como funciona a execução por células, diferenças entre Jupyter e Colab, boas práticas e como usá-lo para contar uma história com dados.

---

## 1. O que é um notebook?

É um **documento interativo** que mistura:

- **Células de código** (executável)
- **Células de texto** (explicações)
- **Resultados** (tabelas, gráficos, saídas)

Tudo no mesmo arquivo, na ordem em que a análise acontece.

> **Perfeito para contar uma história com dados!**

### Por que isso muda tudo

Em um script `.py` tradicional você escreve o programa inteiro e roda de uma vez — se algo der errado no fim, tudo recomeça. No notebook, você executa **um pedaço por vez** e vê o resultado imediatamente, ajustando o rumo conforme descobre coisas sobre o dado.

| Script `.py` | Notebook `.ipynb` |
|---|---|
| Roda do início ao fim | Roda célula por célula |
| Resultado no terminal | Resultado abaixo da célula |
| Código puro | Código + texto + gráfico |
| Bom para automação | Bom para exploração e comunicação |

Um notebook é, ao mesmo tempo, **rascunho de análise** e **relatório final** — é o raciocínio e a conclusão no mesmo documento.

---

## 2. Os três ingredientes

### Células de código

Onde se escreve e executa Python. O resultado aparece logo abaixo.

```python
import pandas as pd

df = pd.read_csv('clientes_dataset.csv')
df.head()
```

> A **última expressão** da célula é exibida automaticamente, sem precisar de `print()`. Por isso `df.head()` sozinho já mostra a tabela formatada.

### Células de texto (Markdown)

Onde se explica o que está acontecendo: o objetivo, a interpretação de um resultado, a decisão tomada.

```markdown
## Explorando a base de clientes

A base tem 12 colunas. A coluna `total_gasto` apresenta
outliers acima de R$ 9.000 — vamos investigar antes de calcular a média.
```

Markdown aceita títulos (`#`), **negrito**, listas, tabelas, links e imagens.

### Resultados (saídas)

Cada célula guarda o que produziu: tabela do pandas, gráfico do matplotlib, texto do `print()`, mensagem de erro. As saídas ficam **salvas dentro do arquivo** — quem abrir o notebook vê os resultados mesmo sem executar nada.

---

## 3. Como o notebook funciona por dentro

### Kernel e estado

O **kernel** é o processo Python que executa as células. Ele mantém as variáveis **vivas na memória** entre execuções — é isso que permite construir a análise aos poucos.

```python
# Célula 1
mensagem = "Olá, Colab!"
```

```python
# Célula 2 — a variável continua existindo
print(mensagem)   # Olá, Colab!
```

### A armadilha da ordem de execução

O número entre colchetes — `In [1]`, `In [2]` — mostra a **ordem em que as células foram rodadas**, não a ordem em que aparecem na tela.

Isso cria o problema mais comum de notebook: você edita uma célula lá em cima, roda só ela, e o resultado lá embaixo passa a refletir um estado que **ninguém consegue reproduzir**. O notebook "funciona" na sua tela, mas quebra em qualquer outra.

> **Regra de ouro:** antes de compartilhar ou concluir, use **Runtime → Reiniciar e executar tudo** (*Restart and run all*). Se rodar limpo do início ao fim, a análise é reproduzível. Se quebrar, você acabou de descobrir um problema real.

### O arquivo `.ipynb`

Por baixo é um **JSON** que guarda as células, os metadados e as saídas. Por isso:

- Abre em qualquer ferramenta que entenda o formato
- Fica **ruim no Git** — o diff mostra JSON e imagens em base64
- Cuidado: as saídas salvas podem conter **dados sensíveis** sem você perceber

---

## 4. Jupyter × Google Colab

| | Jupyter Notebook / Lab | Google Colab |
|---|---|---|
| Onde roda | Sua máquina | Nuvem do Google |
| Instalação | Anaconda ou `pip` | Nenhuma — só o navegador |
| Bibliotecas | Você instala | Pandas, numpy, matplotlib já vêm |
| GPU/TPU | Só se você tiver | Gratuita (com limites) |
| Arquivos | Disco local | Google Drive / upload |
| Colaboração | Manual | Simultânea, como no Docs |
| Sessão | Sem limite | **Expira por inatividade** |
| Custo | Grátis | Grátis (Pro pago) |

**Use Colab quando:** estiver estudando, quiser compartilhar rápido, precisar de GPU, ou não quiser configurar ambiente.

**Use Jupyter local quando:** os dados forem sensíveis (não podem subir para a nuvem), o volume for grande, ou o projeto precisar de bibliotecas e versões específicas.

> **Atenção no Colab:** o ambiente é **temporário**. Ao expirar, as variáveis somem e os arquivos enviados são apagados — o notebook em si permanece salvo no Drive, mas é preciso rodar tudo de novo.

---

## 5. Atalhos e comandos

### Atalhos essenciais

| Atalho | O que faz |
|---|---|
| `Ctrl + Enter` | Executa a célula |
| `Shift + Enter` | Executa e vai para a próxima |
| `Alt + Enter` | Executa e cria célula abaixo |
| `Ctrl + M B` | Nova célula **abaixo** (Colab) |
| `Ctrl + M A` | Nova célula **acima** (Colab) |
| `Ctrl + M M` | Converte em célula de texto |
| `Ctrl + M Y` | Converte em célula de código |
| `Ctrl + M D` | Apaga a célula |
| `Ctrl + /` | Comenta/descomenta |
| `Ctrl + Shift + P` | Paleta de comandos |

> No Jupyter, os mesmos comandos funcionam sem o prefixo `Ctrl + M`: basta apertar `Esc` para sair do modo de edição e usar `B`, `A`, `M`, `Y`, `D D`.

### Comandos especiais

Começam com `!` (shell) ou `%` (mágicos):

```python
!pip install openpyxl          # instala biblioteca
!ls                            # lista arquivos
%time soma = sum(range(10**6)) # cronometra a execução
%%time                         # cronometra a célula inteira
%matplotlib inline             # gráficos embutidos
```

### Ajuda rápida

```python
df.head?          # documentação da função
help(pd.read_csv) # mesma coisa, formato longo
```

---

## 6. Carregando dados no Colab

```python
# 1. Upload manual
from google.colab import files
arquivos = files.upload()

# 2. Montar o Google Drive
from google.colab import drive
drive.mount('/content/drive')
df = pd.read_csv('/content/drive/MyDrive/dados/clientes_dataset.csv')

# 3. Direto de uma URL
url = 'https://exemplo.com/dados.csv'
df = pd.read_csv(url)

# 4. De uma API
import requests
dados = requests.get('https://api.exemplo.com/clientes').json()
```

> Montar o Drive é o caminho mais prático em estudo: o arquivo fica salvo de verdade e sobrevive ao fim da sessão. Ver [formatos-arquivos-dados.md](../../fundamentos/formatos-arquivos-dados.md) para os detalhes de leitura de cada formato.

---

## 7. Contando uma história com dados

Um bom notebook não é uma sequência de células soltas — tem **começo, meio e fim**. Quem abre precisa entender a análise sem falar com você.

### Estrutura recomendada

```markdown
# Análise da Base de Clientes

## 1. Objetivo
A pergunta que a análise responde e por que ela importa.

## 2. Os dados
Origem, período, quantas linhas e colunas, dicionário de dados.

## 3. Exploração inicial
Tipos, vazios, duplicatas, outliers — o que se descobriu.

## 4. Tratamento
O que foi limpo e **por quê** — cada decisão justificada.

## 5. Análise
Os cálculos e gráficos que respondem à pergunta.

## 6. Conclusões
A resposta, em linguagem de negócio, e a recomendação.
```

### Boas práticas

- **Comece pela conclusão** — quem lê quer saber o resultado antes do caminho.
- **Uma ideia por célula** — célula gigante é difícil de depurar e de ler.
- **Texto antes do código** — explique o que vai fazer, depois faça.
- **Comente a saída** — não basta mostrar o gráfico; escreva o que ele revela.
- **Imports no topo**, todos juntos, na primeira célula de código.
- **Justifique cada decisão de limpeza** — "removi 12 registros com idade negativa" vale mais que a linha de código sozinha.
- **Apague as células de tentativa** que não levaram a nada.
- **Nomes descritivos** — `df_clientes_ativos`, não `df2`.
- **Reinicie e rode tudo** antes de entregar.

> **O erro mais comum:** entregar o rascunho da exploração como se fosse o relatório. São coisas diferentes — explore à vontade, depois **limpe e organize** o notebook para quem vai ler.

---

## 8. Compartilhando o resultado

| Formato | Como | Quando usar |
|---|---|---|
| **Link do Colab** | Compartilhar → definir permissão | Colegas técnicos |
| **GitHub** | Commit do `.ipynb` (o GitHub renderiza) | Portfólio |
| **HTML** | `Arquivo → Baixar → .html` | Enviar para quem não usa Python |
| **PDF** | Imprimir → Salvar como PDF | Documento formal |
| **`.py`** | `Arquivo → Baixar → .py` | Virar script automatizado |
| **nbviewer** | Colar o link do notebook | Visualização pública sem executar |

> Antes de compartilhar, confira as **saídas salvas**: nomes, e-mails, CPFs ou chaves de API podem estar visíveis no resultado de um `df.head()`. Limpe as saídas (*Editar → Limpar todas as saídas*) quando o dado for sensível.

---

## 9. Quando o notebook não é a ferramenta certa

O notebook é excelente para **explorar e comunicar** — mas não para produzir software.

Migre para script `.py` quando:

- O processo precisa **rodar sozinho**, agendado
- O código será **reutilizado** em vários lugares (vire função/módulo)
- Precisa de **testes automatizados**
- Várias pessoas vão editar o mesmo arquivo (o merge de `.ipynb` é doloroso)
- A ordem de execução virou fonte de bug

> Caminho comum e saudável: **explorar no notebook → estabilizar a lógica → extrair para `.py` → agendar**. Ver [funcoes-modulos.md](../../../python/resumos/funcoes-modulos.md).
