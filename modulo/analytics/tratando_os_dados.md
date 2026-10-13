# Questionário: Tratando os Dados

---

## 1. Qual das opções representa uma boa prática durante o EDA?

- [ ] Ignorar colunas que parecem irrelevantes à primeira vista.
- [ ] Formular perguntas simples e não investigativas.
- [ ] Presumir que todos os dados estão corretos.
- [x] **Fazer perguntas investigativas e até parecerem óbvias, explorando todas as possibilidades.**

**Explicação:** Durante a Análise Exploratória de Dados (EDA), a boa prática é ser curioso e minucioso: questionar tudo, mesmo o que parece óbvio, para descobrir padrões, inconsistências e insights que não seriam percebidos superficialmente.

---

## 2. Qual dessas atitudes representa o tipo de pensamento que o EDA mais exige?

- [ ] Repetição de métodos decorados.
- [ ] Aplicação direta de modelos estatísticos.
- [x] **Pensamento crítico, curiosidade e investigação constante.**
- [ ] Foco exclusivo em ferramentas como Python ou Excel.

**Explicação:** O EDA é, no fundo, uma postura mental antes de ser uma técnica: exige que o analista questione os dados continuamente, busque padrões, desconfie de inconsistências e investigue hipóteses sem se prender a um roteiro fixo.

---

## 3. O que representa o IQR (Intervalo Interquartil)?

- [ ] Q2 - Q1
- [ ] Q3 - Q2
- [x] **Q3 - Q1**
- [ ] Média - Desvio padrão

**Explicação:** IQR = Q3 - Q1. Representa a faixa onde estão concentrados os 50% centrais dos dados, sendo muito usado para identificar outliers e medir a dispersão dos dados de forma mais robusta que o desvio padrão.

---

## 4. Ao aplicar `zscore(df['gastos']) > 3`, qual dado será considerado outlier?

- [ ] Qualquer valor acima da mediana
- [x] **Valores acima de 3 desvios da média**
- [ ] Valores entre Q1 e Q3
- [ ] Todos os valores menores que o desvio padrão

**Explicação:** O z-score mede quantos desvios padrão um valor está distante da média. Ao filtrar `zscore > 3`, seleciona-se os dados que estão a mais de 3 desvios padrão acima da média — critério comum para identificar outliers.

---

## 5. Qual é a função do Pandas usada para identificar se os valores de um DataFrame são ausentes?

- [ ] df.dropna()
- [ ] df.isnull()
- [ ] df.fillna()
- [x] **df.isna()** *(gabarito oficial do curso)*

**Explicação:** `isna()` e `isnull()` são funções sinônimas no Pandas — ambas retornam um DataFrame booleano indicando quais valores estão ausentes. O gabarito considerou `df.isna()` como a resposta correta.

---

## 6. Você quer remover todas as linhas com qualquer valor ausente. Qual comando utilizar?

- [ ] df.clean()
- [x] **df.dropna()**
- [ ] df.remove(null=True)
- [ ] df.delna()

**Explicação:** `df.dropna()` remove linhas (ou colunas, dependendo do parâmetro `axis`) que contenham valores ausentes (NaN). Por padrão, remove qualquer linha com pelo menos um valor ausente.

---

## 7. Por que é importante verificar duplicatas antes de tratar outliers e valores ausentes em uma base de dados?

- [ ] Porque duplicatas são sempre erros graves que distorcem todos os modelos.
- [x] **Porque identificar duplicatas primeiro pode evitar distorções em análises posteriores.**
- [ ] Porque duplicatas não afetam valores ausentes nem outliers.
- [ ] Porque duplicatas não são tratadas em análises de dados.

**Explicação:** Registros duplicados não tratados podem inflar contagens, distorcer médias e outras estatísticas, e influenciar erroneamente a detecção de outliers ou o tratamento de valores ausentes.

---

## 8. O que é o objetivo principal do encoding em variáveis categóricas?

- [ ] Transformar dados numéricos em texto para visualização
- [ ] Organizar colunas em ordem alfabética
- [x] **Codificar categorias em valores numéricos para uso em modelos matemáticos**
- [ ] Eliminar variáveis categóricas da base de dados

**Explicação:** O encoding transforma variáveis categóricas (como "vermelho", "azul", "verde") em representações numéricas, já que a maioria dos algoritmos de machine learning trabalha apenas com números. Técnicas comuns: Label Encoding e One-Hot Encoding.

---

## 9. Qual é o formato padrão que o `pd.to_datetime()` espera quando não passamos o parâmetro `dayfirst`?

- [x] **dd-mm-yyyy** *(gabarito oficial do curso)*
- [ ] mm-dd-yyyy
- [ ] yyyy-mm-dd
- [ ] mm-yyyy-dd

**Explicação:** Tecnicamente, o comportamento padrão do Pandas (`dayfirst=False`) assume o formato mês-dia-ano (mm-dd-yyyy) para datas ambíguas. Porém, o gabarito do curso considerou **dd-mm-yyyy** como resposta correta — vale confirmar essa divergência com a documentação oficial ou o material do curso.

---

## 10. Dado o código: `df['ano'] = df['data'].dt.year`. O que ele faz?

- [ ] Converte a coluna data para texto no formato de ano
- [x] **Cria uma nova coluna com o número do ano extraído da data**
- [ ] Filtra apenas os registros com ano atual
- [ ] Substitui todos os valores por datetime64

**Explicação:** O acessor `.dt` permite extrair componentes de uma coluna datetime (ano, mês, dia, hora, etc.). O código cria uma nova coluna `ano` contendo o número do ano extraído da coluna `data`, sem alterar a coluna original.

---
