# Questionário: Fundamentos de Análise de Dados

---

## 1. Por que é importante que um analista de dados entenda banco de dados?

- [ ] Porque bancos de dados são difíceis de acessar e precisam de especialistas para interpretá-los.
- [ ] Porque a maioria das empresas usa bancos de dados para armazenar planilhas simples.
- [x] **Porque entender a estrutura do banco evita erros e melhora a qualidade das análises.**
- [ ] Porque todos os bancos de dados usam apenas SQL e não há outras formas de manipulação de dados.

**Explicação:** Um analista que compreende como os dados estão organizados (tabelas, relacionamentos, tipos de dados, chaves primárias/estrangeiras) consegue escrever consultas mais precisas, evitar interpretações erradas e produzir análises mais confiáveis.

---

## 2. O que é uma chave primária (Primary Key - PK)?

- [ ] Um identificador único que define uma tabela inteira sem necessidade de colunas.
- [ ] Uma chave usada exclusivamente para proteger os dados de acesso externo.
- [x] **Uma coluna (ou conjunto de colunas) que identifica de forma única cada linha em uma tabela.**
- [ ] Uma chave que armazena senhas criptografadas dos usuários.

**Explicação:** A chave primária garante que cada registro (linha) da tabela seja único e não nulo, servindo como identificador exclusivo dentro daquela tabela.

---

## 3. Por que a computação em nuvem é tão importante para analistas de dados?

- [x] **Porque permite escalar projetos e acessar dados de qualquer lugar.**
- [ ] Porque elimina a necessidade de aprendizado em SQL.
- [ ] Porque substitui completamente a necessidade de bancos de dados relacionais.
- [ ] Porque reduz a necessidade de análise de dados em empresas.

**Explicação:** A nuvem oferece flexibilidade e escalabilidade — permite armazenar e processar grandes volumes de dados sem depender de infraestrutura física local, além de possibilitar acesso remoto e colaboração de qualquer lugar.

---

## 4. Qual das afirmativas sobre BigQuery e Azure SQL está correta?

- [ ] São ferramentas de design gráfico voltadas para a modelagem de dados.
- [ ] São linguagens de programação usadas para criar APIs.
- [ ] São apenas sistemas operacionais voltados para armazenamento de arquivos locais.
- [x] **São soluções de bancos de dados baseadas em nuvem, comuns no dia a dia de analistas de dados.**

**Explicação:** BigQuery (Google) e Azure SQL (Microsoft) são serviços de banco de dados/data warehouse hospedados na nuvem, amplamente usados por analistas para armazenar, consultar e processar grandes volumes de dados usando SQL.

---

## 5. Para acessar arquivos do Google Drive no Colab, é necessário:

- [ ] Instalar o Google Drive com `!pip install`
- [ ] Baixar os arquivos manualmente
- [x] **Montar o drive com `drive.mount()`**
- [ ] Compartilhar o notebook com o suporte do Google

**Explicação:**
```python
from google.colab import drive
drive.mount('/content/drive')
```
Esse código solicita autenticação com a conta Google e monta o Drive como um diretório acessível dentro do ambiente do Colab.

---

## 6. Sobre a função `.read_csv()` do Pandas, qual alternativa está correta?

- [ ] Só pode ser usada com arquivos locais.
- [ ] É exclusiva para arquivos no formato Excel.
- [x] **Permite leitura de arquivos CSV locais ou via URL.**
- [ ] Requer autenticação para abrir qualquer arquivo.

**Explicação:** A função `pd.read_csv()` é flexível: aceita o caminho de um arquivo local (`pd.read_csv('dados.csv')`) ou uma URL apontando para um CSV (`pd.read_csv('https://exemplo.com/dados.csv')`).

---

## 7. O que é um JOIN em SQL?

- [x] **Uma operação que mescla tabelas com base em colunas comuns.**
- [ ] Uma função de limpeza de dados.
- [ ] Uma função do Pandas para agrupar dados.
- [ ] Um comando para deletar tabelas temporárias.

**Explicação:** O `JOIN` combina linhas de duas ou mais tabelas com base em uma relação entre colunas (geralmente chave primária/estrangeira). Existem vários tipos: `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN` e `FULL JOIN`.

---
