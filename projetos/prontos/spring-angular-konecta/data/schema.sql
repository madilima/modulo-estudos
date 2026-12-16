DROP TABLE IF EXISTS mensagem CASCADE;
DROP TABLE IF EXISTS post_tag CASCADE;
DROP TABLE IF EXISTS comentario CASCADE;
DROP TABLE IF EXISTS curtida CASCADE;
DROP TABLE IF EXISTS post CASCADE;
DROP TABLE IF EXISTS comunidade_membro CASCADE;
DROP TABLE IF EXISTS comunidade CASCADE;
DROP TABLE IF EXISTS amizade CASCADE;
DROP TABLE IF EXISTS usuario CASCADE;

CREATE TABLE usuario (
    id                        BIGSERIAL     PRIMARY KEY,
    nome_completo             VARCHAR(255)  NOT NULL,
    email                     VARCHAR(255)  NOT NULL,
    apelido                   VARCHAR(50),
    data_nascimento           DATE          NOT NULL,
    senha                     VARCHAR(128)  NOT NULL, -- hash BCrypt
    imagem_perfil             TEXT,
    descricao                 VARCHAR(500),
    role                      VARCHAR(10)   NOT NULL DEFAULT 'USER',
    permite_postar            BOOLEAN       NOT NULL DEFAULT TRUE,
    permite_curtir            BOOLEAN       NOT NULL DEFAULT TRUE,
    permite_comentar          BOOLEAN       NOT NULL DEFAULT TRUE,
    permite_solicitar_amizade BOOLEAN       NOT NULL DEFAULT TRUE,
    data_cadastro             TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT ck_usuario_role CHECK (role IN ('USER', 'ADMIN'))
);

-- E-mail único sem diferenciar maiúsculas/minúsculas
CREATE UNIQUE INDEX uk_usuario_email ON usuario (LOWER(email));

-- Apoio à busca por nome (busca por nome ou e-mail no mesmo campo)
CREATE INDEX idx_usuario_nome ON usuario (LOWER(nome_completo));
CREATE INDEX idx_usuario_role ON usuario (role);

CREATE TABLE amizade (
    id               BIGSERIAL   PRIMARY KEY,
    solicitante_id   BIGINT      NOT NULL,
    destinatario_id  BIGINT      NOT NULL,
    status           VARCHAR(10) NOT NULL DEFAULT 'PENDENTE',
    data_solicitacao TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_resposta    TIMESTAMP,

    CONSTRAINT fk_amizade_solicitante  FOREIGN KEY (solicitante_id)  REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_amizade_destinatario FOREIGN KEY (destinatario_id) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT ck_amizade_status       CHECK (status IN ('PENDENTE', 'ACEITA')),
    CONSTRAINT ck_amizade_nao_propria  CHECK (solicitante_id <> destinatario_id)
);

-- Impede duplicidade do vínculo em qualquer direção (A->B e B->A)
CREATE UNIQUE INDEX uk_amizade_par
    ON amizade (LEAST(solicitante_id, destinatario_id), GREATEST(solicitante_id, destinatario_id));

CREATE INDEX idx_amizade_solicitante  ON amizade (solicitante_id, status);
CREATE INDEX idx_amizade_destinatario ON amizade (destinatario_id, status);

-- Comunidades (grupos): criadas e administradas pelo admin
CREATE TABLE comunidade (
    id            BIGSERIAL    PRIMARY KEY,
    nome          VARCHAR(80)  NOT NULL,
    descricao     VARCHAR(500),
    imagem        TEXT,         -- foto da comunidade
    capa          TEXT,         -- imagem do header
    data_criacao  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_comunidade_nome ON comunidade (LOWER(nome));

CREATE TABLE comunidade_membro (
    id             BIGSERIAL PRIMARY KEY,
    comunidade_id  BIGINT    NOT NULL,
    usuario_id     BIGINT    NOT NULL,
    data_entrada   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_comunidade_membro_comunidade FOREIGN KEY (comunidade_id) REFERENCES comunidade (id) ON DELETE CASCADE,
    CONSTRAINT fk_comunidade_membro_usuario    FOREIGN KEY (usuario_id)    REFERENCES usuario (id)    ON DELETE CASCADE,
    CONSTRAINT uk_comunidade_membro            UNIQUE (comunidade_id, usuario_id)
);

CREATE INDEX idx_comunidade_membro_usuario ON comunidade_membro (usuario_id);

CREATE TABLE post (
    id            BIGSERIAL   PRIMARY KEY,
    autor_id      BIGINT      NOT NULL,
    comunidade_id BIGINT,      -- preenchido quando o post foi feito dentro de uma comunidade
    conteudo      TEXT        NOT NULL,
    imagem        TEXT,
    visibilidade  VARCHAR(10) NOT NULL DEFAULT 'PUBLICO',
    data_postagem TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_post_autor         FOREIGN KEY (autor_id) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_post_comunidade    FOREIGN KEY (comunidade_id) REFERENCES comunidade (id) ON DELETE CASCADE,
    CONSTRAINT ck_post_visibilidade  CHECK (visibilidade IN ('PUBLICO', 'PRIVADO'))
);

-- Feed paginado ordenado por data (mais recentes primeiro)
CREATE INDEX idx_post_autor_data ON post (autor_id, data_postagem DESC);
CREATE INDEX idx_post_comunidade_data ON post (comunidade_id, data_postagem DESC);

-- Tags do post (sem o #, em minúsculas)
CREATE TABLE post_tag (
    post_id BIGINT      NOT NULL,
    tag     VARCHAR(30) NOT NULL,

    CONSTRAINT pk_post_tag      PRIMARY KEY (post_id, tag),
    CONSTRAINT fk_post_tag_post FOREIGN KEY (post_id) REFERENCES post (id) ON DELETE CASCADE
);

CREATE INDEX idx_post_tag_tag ON post_tag (tag);

CREATE TABLE curtida (
    id           BIGSERIAL PRIMARY KEY,
    post_id      BIGINT    NOT NULL,
    usuario_id   BIGINT    NOT NULL,
    data_curtida TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_curtida_post    FOREIGN KEY (post_id)    REFERENCES post (id)    ON DELETE CASCADE,
    CONSTRAINT fk_curtida_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT uk_curtida_post_usuario UNIQUE (post_id, usuario_id)
);

CREATE INDEX idx_curtida_usuario ON curtida (usuario_id);

CREATE TABLE comentario (
    id              BIGSERIAL PRIMARY KEY,
    post_id         BIGINT    NOT NULL,
    autor_id        BIGINT    NOT NULL,
    conteudo        TEXT      NOT NULL,
    data_comentario TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_comentario_post  FOREIGN KEY (post_id)  REFERENCES post (id)    ON DELETE CASCADE,
    CONSTRAINT fk_comentario_autor FOREIGN KEY (autor_id) REFERENCES usuario (id) ON DELETE CASCADE
);

CREATE INDEX idx_comentario_post  ON comentario (post_id, data_comentario);
CREATE INDEX idx_comentario_autor ON comentario (autor_id);

-- Mensagens diretas entre amigos
CREATE TABLE mensagem (
    id              BIGSERIAL     PRIMARY KEY,
    remetente_id    BIGINT        NOT NULL,
    destinatario_id BIGINT        NOT NULL,
    conteudo        VARCHAR(1000) NOT NULL,
    data_envio      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_mensagem_remetente    FOREIGN KEY (remetente_id)    REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_mensagem_destinatario FOREIGN KEY (destinatario_id) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT ck_mensagem_nao_propria  CHECK (remetente_id <> destinatario_id)
);

CREATE INDEX idx_mensagem_remetente    ON mensagem (remetente_id, data_envio DESC);
CREATE INDEX idx_mensagem_destinatario ON mensagem (destinatario_id, data_envio DESC);
