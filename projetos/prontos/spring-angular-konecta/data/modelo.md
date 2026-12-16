# Konecta — Modelo de Dados

Banco: **PostgreSQL 17**. Scripts nesta pasta, executados nesta ordem:

1. [`schema.sql`](schema.sql) — cria as tabelas, constraints e índices.
2. [`insert.sql`](insert.sql) — cria o usuário **ADMIN** inicial e dados de exemplo.

## Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    USUARIO ||--o{ POST       : "publica"
    USUARIO ||--o{ COMENTARIO : "escreve"
    USUARIO ||--o{ CURTIDA    : "curte"
    USUARIO ||--o{ AMIZADE    : "solicita"
    USUARIO ||--o{ AMIZADE    : "recebe"
    POST    ||--o{ COMENTARIO : "possui"
    POST    ||--o{ CURTIDA    : "recebe"

    USUARIO {
        bigserial id PK
        varchar_255 nome_completo "NOT NULL"
        varchar_255 email "NOT NULL, UNIQUE (case-insensitive)"
        varchar_50 apelido "opcional"
        date data_nascimento "NOT NULL"
        varchar_128 senha "NOT NULL, hash BCrypt"
        varchar_512 imagem_perfil "opcional"
        varchar_10 role "USER | ADMIN (default USER)"
        boolean permite_postar "default true"
        boolean permite_curtir "default true"
        boolean permite_comentar "default true"
        boolean permite_solicitar_amizade "default true"
        timestamp data_cadastro
    }

    AMIZADE {
        bigserial id PK
        bigint solicitante_id FK
        bigint destinatario_id FK
        varchar_10 status "PENDENTE | ACEITA"
        timestamp data_solicitacao
        timestamp data_resposta "nulo enquanto PENDENTE"
    }

    POST {
        bigserial id PK
        bigint autor_id FK
        text conteudo "NOT NULL"
        varchar_10 visibilidade "PUBLICO | PRIVADO"
        timestamp data_postagem
    }

    CURTIDA {
        bigserial id PK
        bigint post_id FK
        bigint usuario_id FK
        timestamp data_curtida
    }

    COMENTARIO {
        bigserial id PK
        bigint post_id FK
        bigint autor_id FK
        text conteudo "NOT NULL"
        timestamp data_comentario
    }
```

## Regras garantidas pelo banco

| Regra | Como |
|---|---|
| E-mail único | Índice único `uk_usuario_email` em `LOWER(email)` |
| Perfis `USER` / `ADMIN` | `CHECK` em `usuario.role`; ADMIN criado apenas pelo `insert.sql` |
| Permissões habilitadas por padrão | `DEFAULT TRUE` nas 4 colunas `permite_*` |
| Não solicitar amizade a si próprio | `CHECK (solicitante_id <> destinatario_id)` |
| Sem solicitação/amizade duplicada (em qualquer direção) | Índice único `uk_amizade_par` em `LEAST/GREATEST` dos dois IDs |
| Curtir o mesmo post só uma vez | `UNIQUE (post_id, usuario_id)` em `curtida` |
| Visibilidade do post | `CHECK` em `post.visibilidade` (`PUBLICO` / `PRIVADO`) |
| Exclusão física do usuário sem erro de integridade | Todas as FKs com `ON DELETE CASCADE`: ao excluir um usuário somem seus posts (com curtidas e comentários de terceiros neles), suas curtidas, seus comentários e suas amizades/solicitações |

## Como funcionam as amizades

Uma única tabela `amizade` guarda a solicitação e o vínculo:

- **Enviar solicitação** → `INSERT` com `status = 'PENDENTE'`.
- **Aceitar** → `UPDATE status = 'ACEITA', data_resposta = now()`.
- **Recusar** ou **desfazer amizade** → `DELETE` da linha.
- **Amigos de X** → linhas `ACEITA` onde `solicitante_id = X` ou `destinatario_id = X`.

## Usuários do `insert.sql`

| E-mail | Senha | Perfil | Observação |
|---|---|---|---|
| admin@konecta.com | admin123 | ADMIN | Acesso só à Gestão de Usuários |
| ana@konecta.com | 123456 | USER | Amiga de Bruno e Carla; 2 solicitações pendentes recebidas |
| bruno@konecta.com | 123456 | USER | Amigo de Ana e Diego |
| carla@konecta.com | 123456 | USER | Amiga de Ana |
| diego@konecta.com | 123456 | USER | Amigo de Bruno |
| elisa@konecta.com | 123456 | USER | Sem permissão para postar e comentar (testar 403) |
