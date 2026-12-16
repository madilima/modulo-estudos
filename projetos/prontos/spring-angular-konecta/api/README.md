# Konecta — API

API REST do Konecta feita com Spring Boot.

## Tecnologias

- Java 17+
- Spring Boot 4.2 (Web MVC, Data JPA, Security com OAuth2 Resource Server/JWT, Validation)
- Lombok
- PostgreSQL 17 (via Docker)
- JUnit 5 + Mockito (testes unitários)
- Maven

## Pré-requisitos

- JDK 17 ou superior (`java -version`)
- Maven (`mvn -v`)
- Docker e Docker Compose (para o banco de dados)

## Como executar

1. Suba o banco de dados a partir da **raiz do projeto** (pasta acima de `api`):

   ```bash
   docker compose up -d
   ```

   Isso cria o PostgreSQL em `localhost:5432` com o banco `konecta`, usuário `postgres` e senha `docker`.

2. Crie as tabelas e os dados (primeira vez):

   ```bash
   docker exec -i konecta-postgres psql -U postgres -d konecta < data/schema.sql
   docker exec -i konecta-postgres psql -U postgres -d konecta < data/insert.sql
   ```

3. Gere as chaves do JWT (somente se `src/main/resources/authz.key` não existir — a chave privada não é versionada):

   ```bash
   cd api/src/main/resources
   openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out authz.key
   openssl rsa -in authz.key -pubout -out authz.pub
   cd ../../../..
   ```

4. Entre na pasta `api` e rode a aplicação:

   ```bash
   cd api
   mvn spring-boot:run
   ```

5. A API sobe em `http://localhost:8080`.

   `POST /usuarios` e `POST /login` são públicas. As demais rotas exigem o header `Authorization: Bearer <token>` com o token devolvido pelo login; sem ele a resposta é `401`.

## Configuração do banco

Os dados de conexão ficam em `src/main/resources/application.yaml` e podem ser trocados por variáveis de ambiente:

| Variável      | Padrão                                     |
|---------------|--------------------------------------------|
| `DB_URL`      | `jdbc:postgresql://localhost:5432/konecta` |
| `DB_USERNAME` | `postgres`                                 |
| `DB_PASSWORD` | `docker`                                   |

## Testes

```bash
mvn test
```

São testes unitários com JUnit + Mockito para controllers, services, validators e mappers, além do `RequestsValidacaoTest`, que confere as anotações de validação dos requests. Só o `KonectaApplicationTests` sobe o contexto do Spring, usando H2 em memória (`src/test/resources/application.yaml`), então não é preciso ter o PostgreSQL rodando.

## Gerar o `.jar`

```bash
mvn clean package
java -jar target/konecta-0.0.1-SNAPSHOT.jar
```
