-- Base de exemplo dos capítulos intermediários: uma pequena loja virtual.
-- Rode no PostgreSQL (psql, PgAdmin ou DBeaver). Pode rodar de novo: começa apagando tudo.

DROP TABLE IF EXISTS item_pedido, pedido, produto, categoria, cliente, funcionario CASCADE;

CREATE TABLE cliente (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  cidade      VARCHAR(80),
  criado_em   DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE categoria (
  id    INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome  VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE produto (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome          VARCHAR(100) NOT NULL,
  categoria_id  INTEGER NOT NULL REFERENCES categoria (id),
  preco         NUMERIC(10, 2) NOT NULL CHECK (preco > 0),
  estoque       INTEGER NOT NULL DEFAULT 0 CHECK (estoque >= 0)
);

CREATE TABLE pedido (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id  INTEGER NOT NULL REFERENCES cliente (id),
  feito_em    DATE NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'aberto'
              CHECK (status IN ('aberto', 'pago', 'enviado', 'cancelado'))
);

CREATE TABLE item_pedido (
  pedido_id       INTEGER NOT NULL REFERENCES pedido (id) ON DELETE CASCADE,
  produto_id      INTEGER NOT NULL REFERENCES produto (id),
  quantidade      INTEGER NOT NULL CHECK (quantidade > 0),
  preco_unitario  NUMERIC(10, 2) NOT NULL,   -- o preço NA HORA da compra
  PRIMARY KEY (pedido_id, produto_id)
);

-- Para o exemplo de CTE recursiva: quem é chefe de quem.
CREATE TABLE funcionario (
  id        INTEGER PRIMARY KEY,
  nome      VARCHAR(100) NOT NULL,
  chefe_id  INTEGER REFERENCES funcionario (id)
);

INSERT INTO cliente (nome, email, cidade, criado_em) VALUES
  ('Ana Souza',      'ana@exemplo.com',     'Porto Alegre',  '2026-01-10'),
  ('Bruno Lima',     'bruno@exemplo.com',   'São Leopoldo',  '2026-02-03'),
  ('Carla Mendes',   'carla@exemplo.com',   'Porto Alegre',  '2026-03-15'),
  ('Diego Rocha',    'diego@exemplo.com',   NULL,            '2026-05-20'),
  ('Elisa Prado',    'elisa@exemplo.com',   'Canoas',        '2026-09-01');

INSERT INTO categoria (nome) VALUES ('Livros'), ('Papelaria'), ('Eletrônicos');

INSERT INTO produto (nome, categoria_id, preco, estoque) VALUES
  ('Dom Casmurro',          1,  39.90, 12),
  ('Torto Arado',           1,  64.90,  5),
  ('Caderno pontilhado',    2,  29.90, 40),
  ('Caneta gel (kit 6)',    2,  24.50,  0),
  ('Fone bluetooth',        3, 189.00,  7),
  ('Teclado mecânico',      3, 349.00,  3);

INSERT INTO pedido (cliente_id, feito_em, status) VALUES
  (1, '2026-10-02', 'enviado'),
  (2, '2026-10-05', 'enviado'),
  (1, '2026-10-20', 'pago'),
  (3, '2026-11-03', 'enviado'),
  (2, '2026-11-11', 'cancelado'),
  (3, '2026-11-25', 'pago'),
  (1, '2026-12-01', 'aberto'),
  (5, '2026-12-08', 'pago');

INSERT INTO item_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES
  (1, 1, 1,  39.90), (1, 3, 2,  29.90),
  (2, 5, 1, 179.00),
  (3, 2, 1,  64.90), (3, 4, 2,  24.50),
  (4, 6, 1, 349.00), (4, 3, 3,  29.90),
  (5, 5, 1, 189.00),
  (6, 1, 2,  39.90), (6, 2, 1,  64.90),
  (7, 3, 1,  29.90),
  (8, 5, 1, 189.00), (8, 4, 1,  24.50);

INSERT INTO funcionario (id, nome, chefe_id) VALUES
  (1, 'Marta (diretora)', NULL),
  (2, 'Paulo (vendas)',    1),
  (3, 'Rita (tecnologia)', 1),
  (4, 'Sofia (vendas)',    2),
  (5, 'Téo (suporte)',     3),
  (6, 'Vera (suporte)',    5);
