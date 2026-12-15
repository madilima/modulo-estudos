# Lesson 1 — Environment Setup (Docker, Postgres, and PgAdmin)

> How to set up an isolated database environment using Postgres and PgAdmin managed through Docker.

---

## What is Docker

**Docker** is a tool that manages *containers* — isolated environments where each application runs independently of the system. This makes it easier to install and manage services like Postgres and PgAdmin without cluttering your machine, and lets you spin everything up in a standardized way.

---

## Installing Docker

1. Go to the Docker website and download **Docker Desktop** for your operating system (Windows, Mac, or Linux).
2. Run the installer and follow the on-screen instructions (check the desktop shortcut option if you like).
3. Start Docker Desktop and accept the terms of use.

---

## Configuring Postgres and PgAdmin

### Creating the `docker-compose.yml` file

The `docker-compose.yml` defines the Postgres and PgAdmin *containers* in a single place:

```yaml
version: "3.8"
services:
  postgres-estudos:
    image: postgres:13.0
    container_name: postgres-estudos
    environment:
      POSTGRES_DB: postgres
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
  pgadmin-estudos:
    image: dpage/pgadmin4
    container_name: pgadmin-estudos
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@admin.com
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
```

- `services` → lists the *containers* to be created (one for Postgres, one for PgAdmin).
- `image` → the base image pulled from the repository (`postgres:13.0`, `dpage/pgadmin4`).
- `environment` → configuration variables, such as user, password, and default database.
- `ports` → maps the *container* port to your machine's port (`"5432:5432"` = local port 5432 points to Postgres's 5432; `"5050:80"` exposes PgAdmin on port 5050).

### Running the containers

In the terminal, inside the folder where `docker-compose.yml` lives:

```bash
docker-compose up -d
```

- `docker-compose up` → starts the *containers* defined in the file.
- `-d` (*detached*) → runs in the **background**, freeing up the terminal.

To check whether the *containers* are running:

```bash
docker ps
```

---

## Accessing PgAdmin

In the browser, go to `http://localhost:5050` and use the credentials defined in `docker-compose.yml`:

- **Email:** `admin@admin.com`
- **Password:** `admin`

### Connecting to Postgres

1. In PgAdmin, click **Add New Server**.
2. Fill in the fields:
   - **Name:** any name (e.g., `estudos`).
   - **Host:** `postgres-estudos` (the Postgres `container_name`).
   - **Port:** `5432`.
   - **Username:** `postgres`.
   - **Password:** `postgres`.
3. Click **Save**.

---

## Testing the database

With the connection ready, you can create a table and run queries:

```sql
CREATE TABLE Cidade (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100)
);

INSERT INTO Cidade (nome) VALUES ('São Paulo'), ('Rio de Janeiro');

SELECT * FROM Cidade;
```

- `id SERIAL PRIMARY KEY` → `SERIAL` makes the database **generate the id automatically** (1, 2, 3...) on each insertion; `PRIMARY KEY` guarantees it is unique.
- `INSERT INTO Cidade (nome) VALUES (...), (...)` → inserts **two records at once**, separating the tuples with a comma. Since `id` is `SERIAL`, we don't need to provide it.
- `SELECT * FROM Cidade;` → brings back all registered cities.

---

## Final notes

Docker must be **running** in order to access PgAdmin and Postgres. If Docker Desktop is closed, the *containers* stop and the database becomes unavailable until they are restarted (`docker-compose up -d` again).
