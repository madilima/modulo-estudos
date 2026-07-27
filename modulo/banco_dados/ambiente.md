# Aula 1 — Configuração do Ambiente (Docker, Postgres e PgAdmin)

> Como montar um ambiente de banco de dados isolado usando Postgres e PgAdmin gerenciados pelo Docker.

---

## O que é Docker

O **Docker** é uma ferramenta que gerencia *containers* — ambientes isolados onde cada aplicação roda de forma independente do sistema. Isso facilita instalar e gerenciar serviços como o Postgres e o PgAdmin sem "sujar" a máquina, e permite subir tudo de forma padronizada.

---

## Instalação do Docker

1. Acesse o site do Docker e baixe o **Docker Desktop** para o seu sistema operacional (Windows, Mac ou Linux).
2. Execute o instalador e siga as instruções na tela (marque o atalho na área de trabalho, se desejar).
3. Inicie o Docker Desktop e aceite os termos de uso.

---

## Configuração do Postgres e PgAdmin

### Criando o arquivo `docker-compose.yml`

O `docker-compose.yml` define os *containers* do Postgres e do PgAdmin em um só lugar:

```yaml
version: "3.8"
services:
  postgres-crescer:
    image: postgres:13.0
    container_name: postgres-crescer
    environment:
      POSTGRES_DB: postgres
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
  pgadmin-crescer:
    image: dpage/pgadmin4
    container_name: pgadmin-crescer
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@admin.com
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
```

- `services` → lista os *containers* que serão criados (um para o Postgres, outro para o PgAdmin).
- `image` → a imagem base baixada do repositório (`postgres:13.0`, `dpage/pgadmin4`).
- `environment` → variáveis de configuração, como usuário, senha e banco padrão.
- `ports` → mapeia a porta do *container* para a porta da sua máquina (`"5432:5432"` = a porta 5432 local aponta para a 5432 do Postgres; `"5050:80"` expõe o PgAdmin na porta 5050).

### Executando os containers

No terminal, dentro da pasta onde está o `docker-compose.yml`:

```bash
docker-compose up -d
```

- `docker-compose up` → sobe os *containers* definidos no arquivo.
- `-d` (*detached*) → roda em **segundo plano**, liberando o terminal.

Para verificar se os *containers* estão rodando:

```bash
docker ps
```

---

## Acessando o PgAdmin

No navegador, acesse `http://localhost:5050` e use as credenciais definidas no `docker-compose.yml`:

- **Email:** `admin@admin.com`
- **Senha:** `admin`

### Conectando ao Postgres

1. No PgAdmin, clique em **Add New Server**.
2. Preencha os campos:
   - **Name:** qualquer nome (ex.: `crescer`).
   - **Host:** `postgres-crescer` (o `container_name` do Postgres).
   - **Port:** `5432`.
   - **Username:** `postgres`.
   - **Password:** `postgres`.
3. Clique em **Save**.

---

## Testando o banco de dados

Com a conexão pronta, dá para criar uma tabela e rodar consultas:

```sql
CREATE TABLE Cidade (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100)
);

INSERT INTO Cidade (nome) VALUES ('São Paulo'), ('Rio de Janeiro');

SELECT * FROM Cidade;
```

- `id SERIAL PRIMARY KEY` → `SERIAL` faz o banco **gerar o id automaticamente** (1, 2, 3...) a cada inserção; `PRIMARY KEY` garante que ele seja único.
- `INSERT INTO Cidade (nome) VALUES (...), (...)` → insere **dois registros de uma vez**, separando as tuplas por vírgula. Como o `id` é `SERIAL`, não precisamos informá-lo.
- `SELECT * FROM Cidade;` → traz todas as cidades cadastradas.

---

## Considerações finais

O Docker precisa estar **em execução** para acessar o PgAdmin e o Postgres. Se o Docker Desktop for fechado, os *containers* param e o banco fica indisponível até serem reiniciados (`docker-compose up -d` novamente).
