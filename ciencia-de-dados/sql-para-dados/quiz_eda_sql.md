# Quiz: EDA, Tratamento de Dados e SQL

## 1. Por que o EDA é considerado uma etapa essencial na análise de dados?

- [ ] Porque serve apenas para aplicar filtros e remover duplicatas.
- [ ] Porque permite visualizar dados de forma divertida.
- [ ] Porque substitui completamente o tratamento de dados.
- [x] **Porque ajuda a encontrar padrões, entender o contexto dos dados e levantar hipóteses.**

**Explicação:** A Análise Exploratória de Dados (EDA) é essencial porque permite conhecer os dados antes de qualquer modelagem — identificando distribuições, outliers, relações entre variáveis, valores ausentes e possíveis erros. Isso fundamenta hipóteses e decisões posteriores no processo analítico. As demais opções reduzem o EDA a tarefas de tratamento de dados ou à visualização estética, ignorando seu propósito analítico real.

---

## 2. O que pode acontecer se não fizermos um bom EDA antes de aplicar modelos ou apresentar conclusões?

- [x] **Corremos o risco de tirar conclusões rasas, enviesadas ou incorretas.**
- [ ] Teremos análises mais rápidas e certeiras.
- [ ] Evitaremos vieses de confirmação.
- [ ] O modelo se ajustará automaticamente aos dados errados.

**Explicação:** Sem uma boa EDA, podem passar despercebidos outliers, dados ausentes, correlações espúrias ou desequilíbrios nos dados — o que leva a modelos mal ajustados e conclusões que parecem válidas, mas não refletem a realidade. As outras opções descrevem o oposto do que realmente acontece: pular o EDA aumenta o risco de vieses e não torna as análises mais rápidas ou os modelos autocorretivos ("garbage in, garbage out").

---

## 3. Qual é o principal motivo pelo qual outliers devem ser tratados antes da análise de dados?

- [ ] Eles melhoram a média e o desvio padrão.
- [ ] Facilitam o uso de boxplots.
- [x] **Podem distorcer medidas estatísticas e impactar algoritmos.**
- [ ] Aumentam o número de registros úteis.

**Explicação:** Outliers podem puxar a média para longe do valor "típico", inflar o desvio padrão e prejudicar o desempenho de algoritmos sensíveis a escala e distância (como regressão linear, k-means e redes neurais). As demais opções invertem os efeitos reais dos outliers: eles distorcem (não melhoram) as estatísticas, boxplots servem para identificá-los, e nem sempre representam registros úteis (muitas vezes são erros de medição ou entrada de dados).

---

## 4. Com base no IQR, como se calcula o limite inferior para detecção de outliers?

- [x] **Q1 - (1.5 × IQR)**
- [ ] Q3 - (1.5 × IQR)
- [ ] Q1 + (1.5 × IQR)
- [ ] Média - (1.5 × Desvio padrão)

**Explicação:** A fórmula padrão do método IQR define: limite inferior = Q1 − (1,5 × IQR) e limite superior = Q3 + (1,5 × IQR). Qualquer valor fora desse intervalo é considerado possível outlier. As outras opções misturam Q1/Q3 incorretamente, invertem soma/subtração, ou usam média e desvio padrão, que pertencem ao método do z-score, não ao método do IQR.

---

## 5. Dado o código abaixo, qual foi o método utilizado para substituir os outliers?

```python
mediana = df['gastos'].median()
df.loc[(df['gastos'] < limite_inferior) | (df['gastos'] > limite_superior), 'gastos'] = mediana
```

- [ ] Substituição pela média
- [ ] Exclusão do outlier
- [x] **Substituição pela mediana**
- [ ] Substituição pelo Q3

**Explicação:** O código calcula `df['gastos'].median()` e usa esse valor para substituir os registros identificados como outliers (abaixo do limite inferior ou acima do limite superior), atribuindo `mediana` a essas posições via `.loc[...]`. O código usa `.median()`, não `.mean()`, não remove linhas e não referencia Q3.

---

## 6. Considere que você quer contar o total de valores ausentes por coluna. Qual linha de código é correta?

- [ ] `df.isna().count()`
- [x] **`df.isnull().sum()`**
- [ ] `df.fillna().sum()`
- [ ] `df.countna()`

**Explicação:** `df.isnull()` retorna um DataFrame booleano (True onde há valor ausente), e `.sum()` soma esses valores por coluna, resultando na contagem total de ausentes. `.isna().count()` conta todas as entradas (não os `True/False`); `.fillna().sum()` preenche valores sem especificar com quê e depois soma; `df.countna()` não é um método válido do pandas.

---

## 7. Se você quiser preencher valores ausentes na coluna idade com o valor médio dessa coluna, qual comando você deve usar?

- [ ] `df['idade'].dropna(mean)`
- [ ] `df['idade'] = df['idade'].fillna(30)`
- [x] **`df['idade'] = df['idade'].fillna(df['idade'].mean())`**
- [ ] `df['idade'] = df['idade'].replace(NaN, df['idade'].mean())`

**Explicação:** `.fillna()` é o método correto para preencher valores ausentes, passando `df['idade'].mean()` como argumento para preencher dinamicamente com a média da própria coluna. `.dropna()` serve para remover linhas, não preencher; o valor fixo `30` não é a média calculada; e `.replace(NaN, ...)` não funciona dessa forma no pandas (seria necessário `np.nan`).

---

## 8. Qual função do Pandas é utilizada para identificar registros duplicados em um DataFrame?

- [ ] `df.has_duplicates()`
- [x] **`df.duplicated()`**
- [ ] `df.check_duplicates()`
- [ ] `df.drop_duplicates()`

**Explicação:** `df.duplicated()` retorna uma Series booleana indicando, para cada linha, se ela é uma duplicata de uma linha anterior — a forma padrão de identificar duplicatas. `has_duplicates()` e `check_duplicates()` não são métodos válidos do pandas; `drop_duplicates()` remove as duplicatas em vez de apenas identificá-las.

---

## 9. Qual das opções abaixo representa um banco de dados relacional?

- [x] **PostgreSQL**
- [ ] MongoDB
- [ ] Redis
- [ ] Firebase

**Explicação:** PostgreSQL é um Sistema Gerenciador de Banco de Dados Relacional (SGBDR), organizando os dados em tabelas com linhas e colunas, usando SQL para consultas. MongoDB, Redis e Firebase são bancos NoSQL (orientado a documentos, chave-valor e documentos/hierárquico, respectivamente).

---

## 10. Qual das afirmativas sobre bancos de dados NoSQL está correta?

- [ ] Bancos NoSQL não armazenam dados, apenas organizam consultas.
- [ ] Bancos NoSQL são sempre mais rápidos que bancos relacionais.
- [ ] Bancos NoSQL só podem ser usados em aplicações pequenas.
- [x] **Bancos NoSQL possuem estrutura flexível e são úteis para grandes volumes de dados não estruturados.**

**Explicação:** Bancos NoSQL (MongoDB, Cassandra, Redis, etc.) não exigem esquema rígido pré-definido, tornando-os adequados para dados semiestruturados/não estruturados e para escalar horizontalmente com grandes volumes. Eles armazenam dados normalmente, não são "sempre" mais rápidos (depende do caso de uso) e são amplamente usados em aplicações de grande escala, não apenas pequenas.

---

## 11. O que define um relacionamento 1:N em um banco de dados relacional?

- [x] **Um registro em uma tabela pode estar relacionado a vários registros em outra tabela.**
- [ ] Um banco de dados que tem apenas uma tabela.
- [ ] Um banco de dados que não permite mais de uma conexão simultânea.
- [ ] Uma estrutura onde todas as tabelas devem ter o mesmo número de colunas.

**Explicação:** Um relacionamento 1:N (um-para-muitos) significa que um único registro em uma tabela (lado "1") pode se associar a múltiplos registros em outra tabela (lado "N"). Exemplo: um cliente pode ter vários pedidos, mas cada pedido pertence a apenas um cliente. As demais opções não têm relação com o conceito de cardinalidade.

---

## 12. Qual das opções abaixo é uma característica do modelo IaaS (Infrastructure as a Service)?

- [ ] Permite apenas o uso de planilhas para análise de dados.
- [ ] Oferece apenas softwares prontos, sem possibilidade de personalização.
- [x] **Oferece infraestrutura completa, incluindo servidores, redes e armazenamento.**
- [ ] Está disponível apenas para grandes empresas.

**Explicação:** O modelo IaaS fornece recursos de infraestrutura de TI virtualizados — servidores, armazenamento, redes e capacidade de processamento — sem que o usuário precise gerenciar o hardware físico (ex: AWS EC2, Azure VMs, Google Compute Engine). "Softwares prontos sem personalização" descreve o modelo SaaS, e o IaaS está disponível para empresas de qualquer porte.

---

## 13. Qual comando retorna todos os dados da tabela clientes?

- [x] **`SELECT * FROM clientes;`**
- [ ] `SHOW clientes;`
- [ ] `SELECT ALL clientes;`
- [ ] `GET * FROM clientes;`

**Explicação:** `SELECT * FROM clientes;` é a sintaxe padrão em SQL: `SELECT` especifica o que buscar, `*` significa "todas as colunas", e `FROM clientes` indica a tabela de origem. `SHOW` não é usado para retornar dados de uma tabela dessa forma; `SELECT ALL` não é sintaxe válida para esse fim; `GET` não é uma palavra-chave do SQL.

---

## 14. Qual parte da instrução SELECT define a tabela de onde os dados são extraídos?

- [ ] WHERE
- [x] **FROM**
- [ ] ORDER BY
- [ ] GROUP BY

**Explicação:** A cláusula `FROM` especifica a(s) tabela(s) de onde os dados serão extraídos, como em `SELECT * FROM clientes`. `WHERE` filtra registros, `ORDER BY` ordena os resultados, e `GROUP BY` agrupa registros para uso com funções agregadas.

---

## 15. Qual comando retorna todos os produtos com preço maior que 100?

- [x] **`SELECT * FROM produtos WHERE preco > 100;`**
- [ ] `SELECT produtos FROM preco > 100;`
- [ ] `SELECT preco FROM produtos WHERE preco = 100;`
- [ ] `GET produtos WHERE preco acima de 100;`

**Explicação:** A sintaxe correta é `SELECT * FROM produtos WHERE preco > 100;`: seleciona todas as colunas, define a tabela `produtos` e filtra os registros com preço maior que 100. A opção 2 inverte a estrutura de forma inválida; a opção 3 retorna apenas a coluna preço e usa `=` em vez de `>`; a opção 4 usa `GET`, que não é um comando SQL válido.
