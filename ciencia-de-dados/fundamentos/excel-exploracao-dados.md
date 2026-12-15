# Explorando Dados com Excel

> Como abrir uma base, entender o contexto dos dados, identificar problemas nas colunas, aplicar filtros e ordenação, e aprofundar a análise com fórmulas e tabelas dinâmicas.
>
> **Base usada nos exemplos:** `clientes_dataset.xlsx`

---

## 1. Por que começar pelo Excel

Antes de partir para Python ou SQL, abrir a base no Excel é a forma mais rápida de **ver o dado com os próprios olhos**. Em poucos minutos dá para responder:

- A base tem o que eu esperava?
- Está bagunçada ou limpa?
- Vale a pena seguir com essa análise?

O Excel é ótimo para **exploração inicial** e bases de até algumas centenas de milhares de linhas. Acima disso — ou quando o processo precisa se repetir toda semana — o certo é migrar para Python/SQL.

---

## 2. Abrindo a base no Excel

1. Abra o arquivo `clientes_dataset.xlsx`.
2. Observe, antes de qualquer cálculo:
   - **Quantas colunas existem?**
   - **O que cada coluna representa?**
   - **Existem células vazias? Valores estranhos?**

### Primeiros comandos úteis

| Ação | Atalho / caminho |
|---|---|
| Ir ao fim dos dados (ver o total de linhas) | `Ctrl + ↓` / `Ctrl + End` |
| Selecionar a tabela inteira | `Ctrl + Shift + →` e `↓` |
| **Congelar Painéis** (fixar o cabeçalho ao rolar) | Exibir → Congelar Painéis → *Congelar Linha Superior* |
| Ajustar largura das colunas | Selecionar tudo → duplo clique na borda |
| Transformar o intervalo em Tabela | `Ctrl + T` |

> **Dica:** use **Congelar Painéis** para fixar o cabeçalho. Sem isso, ao rolar a planilha você perde de vista o nome das colunas e passa a analisar números sem saber a que se referem.

> **Ctrl + T (Tabela):** dá nome ao intervalo, ativa filtros automaticamente, aplica formatação alternada e faz as fórmulas se estenderem sozinhas quando novas linhas chegam.

---

## 3. Entendendo o contexto dos dados

Essa é a etapa que mais se pula — e a que mais causa erro de análise. **Número sem contexto não é informação.**

Para cada coluna, pergunte:

- **O que ela significa de verdade?** (`total_gasto` é o valor da última compra ou o acumulado?)
- **Qual a unidade?** (reais ou centavos? litros ou mililitros?)
- **Qual o período coberto?** (a base é de 2024, 2025 ou tudo junto?)
- **Como o dado foi coletado?** (cadastro manual? sistema? formulário?)
- **Quem preenche?** (campo digitado por pessoa costuma vir sujo)
- **O que significa uma célula vazia?** (não informado? zero? ainda não aconteceu?)

### Dicionário de dados — `clientes_dataset`

| Coluna | Tipo | O que representa |
|---|---|---|
| `cliente_id` | Número (identificador) | Código único do cliente |
| `nome` | Texto | Nome do cliente |
| `email` | Texto | E-mail de contato |
| `idade` | Número inteiro | Idade em anos |
| `cidade` | Texto | Cidade de residência |
| `estado` | Texto (sigla) | UF |
| `data_ultima_compra` | Data | Data da compra mais recente |
| `total_gasto` | Número decimal | Valor total gasto (R$) |
| `frequencia_compras` | Número inteiro | Quantidade de compras |
| `forma_pagamento` | Texto (categoria) | Crédito, Boleto, Pix… |
| `satisfacao` | Número (escala) | Nota de satisfação (1 a 5) |
| `cliente_ativo` | Booleano | `True` / `False` |

> Repare que `cliente_id` e `satisfacao` **são números, mas não se somam**. ID é rótulo; nota em escala é categoria ordenada. Calcular "soma de satisfação" não significa nada — a média até faz sentido, a soma não.

---

## 4. Tipos de dados no Excel

O Excel armazena vários tipos, e **reconhecer o tipo errado é a origem da maioria dos problemas**:

| Tipo | Exemplos na base | Como o Excel alinha |
|---|---|---|
| **Texto (string)** | `nome`, `cidade`, `estado`, `forma_pagamento` | À **esquerda** |
| **Número** | `idade`, `total_gasto`, `frequencia_compras` | À **direita** |
| **Data** | `data_ultima_compra` | À **direita** (é um número por baixo) |
| **Booleano** | `cliente_ativo` (True/False) | Centralizado |

### O teste do alinhamento

Um número alinhado à **esquerda** é sinal de que o Excel o está lendo como **texto** — e texto não soma, não ordena direito e não entra em média.

```
Correto:      1.234,50   ← à direita, é número
Problema:  1.234,50      ← à esquerda, é texto disfarçado
```

**Causas comuns:** importação de CSV com separador decimal errado (ponto vs. vírgula), espaço invisível no fim do valor, símbolo de moeda digitado junto (`R$ 500`).

**Como corrigir:**
- Selecionar a coluna → **Dados → Texto para Colunas → Concluir** (força a reinterpretação)
- `=VALOR(A2)` para converter texto em número
- `=DATA.VALOR(A2)` para converter texto em data
- Página Inicial → Formato do Número → escolher *Número*, *Moeda* ou *Data*

> **Datas** são o caso mais traiçoeiro: por baixo são números sequenciais. Se uma data aparece como `45678`, é só formatação. Se aparece à esquerda, é texto — e ordenar por ela vai colocar `01/12` antes de `02/01`, pois estará ordenando alfabeticamente.

---

## 5. Identificando problemas nas colunas

Explorar é, principalmente, **procurar o que está errado** antes de confiar em qualquer número.

### Checklist de problemas comuns

| Problema | Como aparece | Como detectar |
|---|---|---|
| **Células vazias** | Lacunas na coluna | `=CONT.VALORES()` vs. `=CONT.SE(A:A;"")` |
| **Duplicatas** | Mesmo cliente duas vezes | Dados → Remover Duplicatas (avalie antes!) |
| **Espaços extras** | `"SP "` ≠ `"SP"` | `=ARRUMAR(A2)` |
| **Maiúsculas/minúsculas** | `sp`, `SP`, `Sp` | `=MAIÚSCULA(A2)` |
| **Categorias escritas diferente** | `Crédito`, `credito`, `Cartão de Crédito` | Filtro → ver a lista de valores únicos |
| **Outliers** | Idade 150, gasto de R$ 999.999 | Ordenar crescente e decrescente |
| **Valores impossíveis** | Idade negativa, data futura | Filtro numérico / de data |
| **Tipo errado** | Número como texto | Teste do alinhamento |
| **Erros de fórmula** | `#N/D`, `#VALOR!`, `#DIV/0!` | `=CONT.SE(A:A;"#N/D")` |

### Técnicas rápidas de diagnóstico

**a) Contar vazios em uma coluna**
```excel
=CONTAR.VAZIO(D2:D1000)                  ' quantas células vazias
=CONT.VALORES(D2:D1000)                  ' quantas preenchidas
=CONTAR.VAZIO(D2:D1000)/LINS(D2:D1000)   ' % de vazios
```

**b) Ver os valores únicos de uma categoria**

Abra o filtro da coluna `forma_pagamento`: a lista suspensa mostra **todos** os valores distintos. Se aparecerem `Pix`, `PIX` e `pix`, você acabou de achar três categorias que deveriam ser uma.

No Excel 365: `=ÚNICO(J2:J1000)`

**c) Achar outliers ordenando**

Ordene `idade` crescente (aparecem negativos e zeros) e depois decrescente (aparecem os 150 anos). O mesmo para `total_gasto`.

**d) Formatação condicional para enxergar tudo de uma vez**

Página Inicial → Formatação Condicional:
- **Realçar Regras das Células → Valores Duplicados** → pinta repetições
- **Regras de Primeiros/Últimos → 10 Maiores** → destaca extremos
- **Escalas de Cor** → mapa de calor da coluna, revela concentrações
- **Nova Regra → `=É.CÉL.VAZIA(A2)`** → marca os vazios

**e) Contar duplicatas sem apagar nada**
```excel
=CONT.SE($A$2:$A$1000;A2)
```
Resultado maior que 1 → aquele `cliente_id` está repetido.

> **Nunca apague duplicatas antes de entender o motivo.** Duas linhas do mesmo cliente podem ser erro de carga — ou dois pedidos legítimos. Investigue primeiro.

---

## 6. Aplicando filtros e ordenação

### Filtros automáticos

Ative com `Ctrl + Shift + L` (ou Dados → Filtro). Setinhas aparecem no cabeçalho.

O que dá para fazer:
- **Filtros de Texto** → contém, começa com, é igual a
- **Filtros de Número** → maior que, entre, 10 primeiros
- **Filtros de Data** → este mês, no ano passado, entre datas
- **Filtro por cor** → combina com formatação condicional
- **Marcar/desmarcar valores** na lista suspensa

### Ordenação

- **Crescente / decrescente** → detecta extremos e padrões.
- **Vários níveis** (Dados → Classificar) → ex.: por `estado`, depois por `total_gasto` decrescente. Assim se vê o maior cliente de cada estado.
- **Ordem personalizada** → útil para categorias com ordem lógica (Baixo, Médio, Alto).

> **Cuidado clássico:** nunca selecione **uma única coluna** e ordene. O Excel avisa, mas se você confirmar errado, apenas aquela coluna se move e **os dados de cada linha se misturam** — a base fica corrompida sem aviso. Sempre selecione a tabela inteira ou use `Ctrl + T`.

### Exemplos com a base de clientes

| Pergunta | Como responder |
|---|---|
| Quais clientes têm mais de 50 anos? | Filtro em `idade` → Filtros de Número → *É maior do que* → 50 |
| Quais são os 10 maiores gastos? | Filtro em `total_gasto` → *10 Primeiros* |
| Quem comprou em 2025? | Filtro em `data_ultima_compra` → Filtros de Data |
| Clientes ativos de SP | Filtro `estado` = SP **e** `cliente_ativo` = True |
| Clientes insatisfeitos que gastam muito | `satisfacao` ≤ 2 **e** ordenar `total_gasto` decrescente |

> Filtros são **combináveis**: cada coluna filtrada estreita mais o resultado (é um "E", não um "OU"). O contador na barra de status mostra quantos registros sobraram — informação valiosa por si só.

---

## 7. Fórmulas para análise

### Contagem e agregação básicas

```excel
=CONT.VALORES(A2:A1000)      ' quantos registros preenchidos
=CONTAR.VAZIO(D2:D1000)      ' quantos vazios
=MÉDIA(D2:D1000)             ' média de idade
=MED(D2:D1000)               ' mediana (não sofre com outliers)
=MÍNIMO(H2:H1000)            ' menor gasto
=MÁXIMO(H2:H1000)            ' maior gasto
=SOMA(H2:H1000)              ' receita total
=DESVPAD.A(H2:H1000)         ' dispersão dos gastos
```

### Contagem com condição

```excel
' Quantos clientes estão no estado de SP?
=CONT.SE(F2:F1000;"SP")

' Quantos clientes ativos de SP?
=CONT.SES(F2:F1000;"SP";L2:L1000;VERDADEIRO)

' Qual o gênero/forma de pagamento mais comum?
=ÍNDICE(J2:J1000;CORRESP(MÁXIMO(CONT.SE(J2:J1000;J2:J1000));CONT.SE(J2:J1000;J2:J1000);0))
```

### Média e soma com condição

```excel
' Gasto médio dos clientes de SP
=MÉDIASE(F2:F1000;"SP";H2:H1000)

' Receita dos clientes ativos com mais de 50 anos
=SOMASES(H2:H1000;L2:L1000;VERDADEIRO;D2:D1000;">50")
```

### Quem é o cliente com maior valor gasto?

```excel
' O valor
=MÁXIMO(H2:H1000)

' O nome correspondente
=ÍNDICE(B2:B1000;CORRESP(MÁXIMO(H2:H1000);H2:H1000;0))

' No Excel 365, mais simples:
=CLASSIFICARPOR(B2:B1000;H2:H1000;-1)   ' nomes ordenados do maior gasto para o menor
```

### Limpeza e transformação

```excel
=ARRUMAR(E2)                     ' remove espaços extras
=MAIÚSCULA(F2)                   ' padroniza a sigla do estado
=PRI.MAIÚSCULA(B2)               ' Nome Próprio
=VALOR(H2)                       ' texto → número
=SEERRO(fórmula;"Não encontrado")' trata erros
=ANO(G2)  =MÊS(G2)               ' extrai partes da data
=HOJE()-G2                       ' dias desde a última compra
```

### Criando colunas de apoio (faixas)

Agrupar valores contínuos em categorias facilita muito a análise:

```excel
' Faixa etária
=SE(D2<30;"Até 29";SE(D2<50;"30-49";SE(D2<65;"50-64";"65+")))

' Classificação do cliente pelo gasto
=SE(H2>=5000;"Alto valor";SE(H2>=1000;"Médio";"Baixo"))

' Cliente inativo há mais de 180 dias
=SE(HOJE()-G2>180;"Em risco";"Recente")
```

> Colunas de apoio são o segredo de uma boa tabela dinâmica: elas transformam um número contínuo (idade) em algo que se pode **agrupar** (faixa etária).

### Procura entre tabelas

```excel
=PROCV(A2;Tabela2!$A:$C;3;FALSO)                 ' clássico
=PROCX(A2;Tabela2!$A:$A;Tabela2!$C:$C;"N/D")     ' Excel 365, mais flexível
```

---

## 8. Tabelas dinâmicas

A tabela dinâmica é a ferramenta que responde perguntas **agrupadas** sem escrever fórmula nenhuma. É o equivalente visual do `GROUP BY` do SQL e do `groupby()` do pandas.

### Como criar

1. Clique em qualquer célula da base.
2. **Inserir → Tabela Dinâmica** → Nova Planilha.
3. Arraste os campos para as quatro áreas:

| Área | O que colocar | Efeito |
|---|---|---|
| **Linhas** | Categorias | Uma linha por valor (ex.: cada estado) |
| **Colunas** | Segunda categoria | Cruzamento (ex.: forma de pagamento) |
| **Valores** | Números | O cálculo (soma, média, contagem) |
| **Filtros** | Recorte geral | Filtra o relatório todo |

> Antes de criar, garanta que a base tem **cabeçalho único em uma só linha, sem linhas em branco e sem células mescladas** — esses três problemas quebram a tabela dinâmica.

### Trocando o cálculo

Clique no campo em **Valores → Configurações do Campo de Valor**: Soma, Contagem, Média, Máximo, Mínimo, Contagem Distinta.

> **Pegadinha:** se a coluna tiver qualquer célula vazia ou texto, o Excel escolhe **Contagem** em vez de **Soma** por padrão. Vendo "Contagem de total_gasto" onde deveria haver soma, você tem um problema de tipo na origem.

### Mostrar valores como %

Em *Mostrar Valores Como* → **% do Total Geral** → transforma números absolutos em participação. Excelente para responder "quanto cada estado representa da receita?".

### Agrupamentos

- **Datas** → clique com o botão direito → Agrupar → Meses / Trimestres / Anos.
- **Números** → Agrupar → definir intervalos (ex.: idade de 10 em 10 anos) sem precisar de coluna de apoio.

### Recursos complementares

- **Segmentação de Dados** (Inserir → Segmentação) → botões de filtro visuais, ótimos para painéis.
- **Linha do Tempo** → filtro visual específico para datas.
- **Gráfico Dinâmico** → gráfico ligado à tabela, que muda junto.
- **Atualizar** (`Alt + F5`) → a tabela dinâmica **não** se atualiza sozinha quando o dado muda.

### Perguntas respondidas em segundos

| Pergunta | Linhas | Valores |
|---|---|---|
| Receita por estado | `estado` | Soma de `total_gasto` |
| Ticket médio por forma de pagamento | `forma_pagamento` | Média de `total_gasto` |
| Quantos clientes por faixa etária | `faixa_etaria` | Contagem de `cliente_id` |
| Satisfação média por estado | `estado` | Média de `satisfacao` |
| Ativos × inativos por estado | `estado` + Colunas: `cliente_ativo` | Contagem |
| Evolução das compras por mês | `data_ultima_compra` (agrupada) | Contagem |

---

## 9. Exemplo prático — responder perguntas com Excel

Usando a base de clientes, tente responder:

**1. Qual a média de idade dos clientes?**
```excel
=MÉDIA(D2:D1000)
```
Compare com `=MED(D2:D1000)`. Se a média e a mediana forem muito diferentes, há outliers puxando o resultado.

**2. Quantos clientes estão no estado de SP?**
```excel
=CONT.SE(F2:F1000;"SP")
```
Confira antes se não existe `sp` ou `SP ` com espaço — isso mudaria a resposta.

**3. Quem é o cliente com maior valor gasto?**
```excel
=ÍNDICE(B2:B1000;CORRESP(MÁXIMO(H2:H1000);H2:H1000;0))
```
Ou: filtro em `total_gasto` → *10 Primeiros* → o topo da lista.

**4. Qual a forma de pagamento mais comum?**

Tabela dinâmica: `forma_pagamento` em Linhas, Contagem de `cliente_id` em Valores, ordenar decrescente.

**5. Perguntas para ir além:**
- Qual estado tem o maior ticket médio?
- Clientes mais satisfeitos gastam mais? (satisfação média em Linhas, média de gasto em Valores)
- Qual o percentual de clientes inativos?
- Quantos clientes não compram há mais de 6 meses?

---

## 10. Roteiro de exploração — passo a passo

Um método que funciona para qualquer base nova:

1. **Abrir e olhar** — quantas linhas e colunas? (`Ctrl + End`)
2. **Congelar o cabeçalho** e transformar em Tabela (`Ctrl + T`).
3. **Entender o contexto** — o que cada coluna significa, unidade, período.
4. **Conferir os tipos** — teste do alinhamento em cada coluna.
5. **Medir a completude** — contar vazios por coluna.
6. **Verificar unicidade** — o identificador se repete?
7. **Listar os valores únicos** das colunas categóricas (via filtro).
8. **Procurar outliers** — ordenar crescente e decrescente nas colunas numéricas.
9. **Calcular as estatísticas básicas** — média, mediana, mín, máx.
10. **Criar colunas de apoio** — faixas, ano, mês, classificações.
11. **Montar tabelas dinâmicas** para as perguntas do negócio.
12. **Anotar tudo o que encontrou** — os problemas achados aqui viram as regras de limpeza depois.

> Trabalhe sempre em uma **cópia** e mantenha a aba original intacta. Nunca sobrescreva o dado bruto.

---

## 11. Quando sair do Excel

O Excel é o ponto de partida — não o destino final. Sinais de que é hora de migrar para Python ou SQL:

- A base passa de ~500 mil linhas (o limite é 1.048.576) ou o arquivo trava.
- O mesmo tratamento se repete toda semana → automatize.
- Você precisa cruzar várias fontes de dados.
- A análise precisa ser **reproduzível e auditável** por outra pessoa.
- Há regras de limpeza complexas, difíceis de expressar em fórmula.

**Equivalências úteis:**

| Excel | pandas | SQL |
|---|---|---|
| Filtro automático | `df[df['estado'] == 'SP']` | `WHERE estado = 'SP'` |
| Classificar | `df.sort_values('total_gasto')` | `ORDER BY total_gasto` |
| `=CONT.SE()` | `df['estado'].value_counts()` | `COUNT(*) ... GROUP BY` |
| `=MÉDIA()` | `df['idade'].mean()` | `AVG(idade)` |
| Tabela dinâmica | `df.pivot_table()` / `df.groupby()` | `GROUP BY` |
| `=PROCV()` | `df.merge()` | `JOIN` |
| Remover Duplicatas | `df.drop_duplicates()` | `DISTINCT` |
| Contar vazios | `df.isnull().sum()` | `COUNT(*) WHERE col IS NULL` |

Ver também: [pandas.md](../python-para-dados/resumos/pandas.md) e [python-data-analytics.md](../python-para-dados/resumos/python-data-analytics.md).
