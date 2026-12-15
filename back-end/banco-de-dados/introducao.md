# Introdução — SQL e Bancos de Dados

---

## Por que aprender SQL

A competência em SQL é essencial para praticamente todos os papéis que lidam com dados, porque é a linguagem usada para **consultar** e **manipular** dados armazenados em bancos de dados. Duas áreas se destacam:

- **Desenvolvimento Backend** → o SQL é a ponte entre a aplicação e os dados que ela precisa ler e gravar.
- **Papéis de Dados** → Analista de Dados, Engenheiro de Dados e Cientista de Dados usam SQL o tempo todo para extrair e transformar informação.

---

## Habilidades técnicas recomendadas

Para um aprendizado eficaz em bancos de dados, algumas habilidades ajudam a entender o fluxo de dados e a importância das informações para o negócio:

- **Capacidade analítica** → interpretar números e enxergar o que eles significam.
- **Curiosidade investigativa** → fazer perguntas aos dados e buscar respostas.
- **Familiaridade com cálculos** → confortável com somas, médias e proporções.
- **Contar histórias com dados** → transformar resultados em uma narrativa clara.
- **Relacionar conjuntos de dados (tabelas)** → conectar informações que vivem em tabelas diferentes.
- **Metodologia e anotações** → organizar o raciocínio e registrar o caminho percorrido.

---

## Estrutura do curso

O curso é prático e cobre, na seguinte ordem:

1. Conceitos sobre **SGBD** (Sistema Gerenciador de Banco de Dados) e bancos **relacionais**.
2. Configuração do **ambiente de trabalho**.
3. Comandos SQL — consultas, manipulação de dados e funções de grupo.
4. **JOINs** e relacionamentos entre conjuntos de dados.
5. **DDL** e conceitos de *constraints* (chave primária e chave estrangeira).
6. **Modelagem de dados**.
7. **Subconsultas** e exercícios práticos.

---

## Primeiros comandos SQL

Três comandos essenciais que aparecem desde o início:

```sql
-- Criação de tabela
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100)
);

-- Inserção de dados
INSERT INTO usuarios (id, nome, email)
VALUES (1, 'André Nunes', 'andre@example.com');

-- Consulta de dados
SELECT * FROM usuarios;
```

- `CREATE TABLE usuarios (...)` → **cria** a estrutura da tabela, definindo cada coluna e seu tipo. `id INT PRIMARY KEY` diz que `id` é um número inteiro e a **chave primária** (identificador único de cada registro); `VARCHAR(100)` guarda texto de até 100 caracteres.
- `INSERT INTO usuarios (...) VALUES (...)` → **insere** um novo registro (uma linha) na tabela, associando cada valor à coluna correspondente.
- `SELECT * FROM usuarios;` → **consulta** os dados; o `*` traz todas as colunas de todos os registros da tabela.
