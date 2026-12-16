-- =============================================================================
-- Konecta - Carga inicial de dados (PostgreSQL 17)
-- Executar depois do schema.sql
--
-- Senhas (hash BCrypt, custo 10 - compatível com BCryptPasswordEncoder):
--   admin@konecta.com          -> admin123
--   madi@konecta.com.br        -> 1234M
--   demais usuários de exemplo -> 123456
-- =============================================================================

-- -----------------------------------------------------------------------------
-- USUÁRIO ADMIN 
-- -----------------------------------------------------------------------------
INSERT INTO usuario (id, nome_completo, email, apelido, data_nascimento, senha, imagem_perfil, role)
VALUES (1, 'Administrador Konecta', 'admin@konecta.com', 'admin', '1990-01-01',
        '$2a$10$Apl5a5Yh.whixmZC4T4HOuxGo2yyB7Uiyk0BnCuuc1IrSxXxEGFQm', NULL, 'ADMIN');

-- -----------------------------------------------------------------------------
-- USUÁRIOS COMUNS DE EXEMPLO
-- -----------------------------------------------------------------------------
INSERT INTO usuario (id, nome_completo, email, apelido, data_nascimento, senha, imagem_perfil, role,
                     permite_postar, permite_curtir, permite_comentar, permite_solicitar_amizade)
VALUES
    (2, 'Ana Souza',     'ana@konecta.com',    'aninha', '1998-03-15',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=47', 'USER',
     TRUE, TRUE, TRUE, TRUE),
    (3, 'Bruno Lima',    'bruno@konecta.com',  'brunao', '1995-07-22',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=12', 'USER',
     TRUE, TRUE, TRUE, TRUE),
    (4, 'Carla Mendes',  'carla@konecta.com',  NULL,     '2000-11-02',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', NULL, 'USER',
     TRUE, TRUE, TRUE, TRUE),
    (5, 'Diego Rocha',   'diego@konecta.com',  'dr',     '1992-05-30',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=33', 'USER',
     TRUE, TRUE, TRUE, TRUE),
    -- Usuária com permissões bloqueadas
    -- útil para testar o 403
    (6, 'Elisa Martins', 'elisa@konecta.com',  'lisa',   '1997-09-09',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', NULL, 'USER',
     FALSE, TRUE, FALSE, TRUE);

-- -----------------------------------------------------------------------------
-- MADI E SEUS AMIGOS (perfil com 15 amigos, útil para ver a lista de amigos cheia)
-- -----------------------------------------------------------------------------
INSERT INTO usuario (id, nome_completo, email, apelido, data_nascimento, senha, imagem_perfil, role)
VALUES
    (7,  'Madi',             'madi@konecta.com.br',  'madi',       '2000-06-15',
     '$2a$10$.fWRnpwcBJihTOpiX81f5edLcNvwRXgmZEWMRBhrkpaCyoBdkEK3O', 'https://i.pravatar.cc/300?img=5',  'USER'),
    (8,  'Felipe Costa',     'felipe@konecta.com',   'felipe',     '1994-02-10',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=8',  'USER'),
    (9,  'Gabriela Alves',   'gabi@konecta.com',     'gabi',       '1999-08-21',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=9',  'USER'),
    (10, 'Henrique Dias',    'henrique@konecta.com', 'rick',       '1991-12-03',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=13', 'USER'),
    (11, 'Isabela Nunes',    'isa@konecta.com',      'isa',        '2001-04-17',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=20', 'USER'),
    (12, 'João Pedro Silva', 'joao@konecta.com',     'jp',         '1996-10-28',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=14', 'USER'),
    (13, 'Larissa Freitas',  'lari@konecta.com',     'lari',       '1998-01-09',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=23', 'USER'),
    (14, 'Marcos Teixeira',  'marcos@konecta.com',   'marquinhos', '1993-07-14',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=15', 'USER'),
    (15, 'Natália Ramos',    'nati@konecta.com',     'nati',       '2000-03-30',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=25', 'USER'),
    (16, 'Otávio Pires',     'otavio@konecta.com',   'tavinho',    '1997-11-11',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=51', 'USER'),
    (17, 'Paula Moreira',    'paula@konecta.com',    'paulinha',   '1995-05-05',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=44', 'USER');

INSERT INTO amizade (id, solicitante_id, destinatario_id, status, data_solicitacao, data_resposta)
VALUES
    (1, 2, 3, 'ACEITA',   CURRENT_TIMESTAMP - INTERVAL '30 days', CURRENT_TIMESTAMP - INTERVAL '29 days'),
    (2, 4, 2, 'ACEITA',   CURRENT_TIMESTAMP - INTERVAL '20 days', CURRENT_TIMESTAMP - INTERVAL '19 days'),
    (3, 3, 5, 'ACEITA',   CURRENT_TIMESTAMP - INTERVAL '15 days', CURRENT_TIMESTAMP - INTERVAL '14 days'),
    (4, 5, 2, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '2 days',  NULL),
    (5, 6, 2, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '1 day',   NULL),
    (6, 4, 6, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '3 hours', NULL);

-- Amizades da Madi (id 7) com todos os outros usuários comuns: 15 amigos
INSERT INTO amizade (id, solicitante_id, destinatario_id, status, data_solicitacao, data_resposta)
SELECT 6 + ROW_NUMBER() OVER (ORDER BY u.id), 7, u.id, 'ACEITA',
       CURRENT_TIMESTAMP - make_interval(days => (u.id + 1)::int),
       CURRENT_TIMESTAMP - make_interval(days => u.id::int)
FROM usuario u
WHERE u.role = 'USER' AND u.id <> 7;

INSERT INTO post (id, autor_id, conteudo, visibilidade, data_postagem)
VALUES
    (1, 2, 'Olá, Konecta! Primeiro post por aqui 👋',                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '10 days'),
    (2, 3, 'Alguém indica um bom livro de Spring Boot?',                 'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '8 days'),
    (3, 2, 'Fim de semana na praia com a família. Só para os amigos 🏖️', 'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '5 days'),
    (4, 4, 'Terminei meu primeiro projeto em Angular!',                  'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (5, 5, 'Treino de corrida feito: 10 km 🏃',                          'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '2 days'),
    (6, 3, 'Café e código, combinação perfeita ☕',                       'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '1 day'),
    (7, 6, 'Oi pessoal, cheguei na rede!',                               'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '6 hours');

-- Posts com foto (aparecem na galeria do perfil)
INSERT INTO post (id, autor_id, conteudo, imagem, visibilidade, data_postagem)
VALUES
    (8,  3, 'Pôr do sol de ontem na orla 🌅',      'https://picsum.photos/id/1011/800/600', 'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '12 days'),
    (9,  3, 'Meu cantinho de trabalho novo',       'https://picsum.photos/id/0/800/600',    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '6 days'),
    (10, 3, 'Trilha com os amigos no domingo 🥾',  'https://picsum.photos/id/1018/800/600', 'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '4 days'),
    (11, 2, 'Café da manhã caprichado ☕',          'https://picsum.photos/id/425/800/600',  'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '3 days');

-- Tags dos posts (sem #, em minúsculas)
INSERT INTO post_tag (post_id, tag)
VALUES
    (1, 'konecta'), (2, 'livros'), (2, 'spring'), (3, 'praia'), (3, 'família'),
    (4, 'angular'), (5, 'corrida'), (6, 'café'), (6, 'código'), (7, 'konecta'),
    (8, 'fotografia'), (8, 'praia'), (9, 'código'), (10, 'natureza'), (10, 'fotografia'),
    (11, 'café');

-- Descrições de perfil
UPDATE usuario SET descricao = 'Apaixonada por livros, viagens e café. Sempre com uma câmera na mão 📷' WHERE id = 2;
UPDATE usuario SET descricao = 'Dev back-end, corredor de fim de semana e colecionador de canecas ☕' WHERE id = 3;
UPDATE usuario SET descricao = 'Aprendendo Angular um componente de cada vez.' WHERE id = 4;

INSERT INTO curtida (id, post_id, usuario_id, data_curtida)
VALUES
    (1, 1, 3, CURRENT_TIMESTAMP - INTERVAL '9 days'),
    (2, 1, 4, CURRENT_TIMESTAMP - INTERVAL '9 days'),
    (3, 2, 2, CURRENT_TIMESTAMP - INTERVAL '7 days'),
    (4, 3, 3, CURRENT_TIMESTAMP - INTERVAL '4 days'),
    (5, 4, 2, CURRENT_TIMESTAMP - INTERVAL '2 days'),
    (6, 6, 5, CURRENT_TIMESTAMP - INTERVAL '20 hours');

INSERT INTO comentario (id, post_id, autor_id, conteudo, data_comentario)
VALUES
    (1, 1, 3, 'Seja bem-vinda, Ana!',                          CURRENT_TIMESTAMP - INTERVAL '9 days'),
    (2, 2, 2, 'Recomendo o "Spring Boot in Action".',          CURRENT_TIMESTAMP - INTERVAL '7 days'),
    (3, 2, 5, 'A documentação oficial também é ótima.',        CURRENT_TIMESTAMP - INTERVAL '7 days'),
    (4, 3, 4, 'Que lugar lindo!',                              CURRENT_TIMESTAMP - INTERVAL '4 days'),
    (5, 4, 2, 'Parabéns, Carla! 🎉',                           CURRENT_TIMESTAMP - INTERVAL '2 days');

-- Mensagens entre amigos
INSERT INTO mensagem (id, remetente_id, destinatario_id, conteudo, data_envio)
VALUES
    (1, 2, 3, 'Bruno, você vai no encontro de sábado?',            CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (2, 3, 2, 'Vou sim! Levo o café ☕',                            CURRENT_TIMESTAMP - INTERVAL '3 days' + INTERVAL '20 minutes'),
    (3, 2, 7, 'Oi Madi! Seja bem-vinda ao Konecta 💜',              CURRENT_TIMESTAMP - INTERVAL '2 days'),
    (4, 7, 2, 'Obrigada, Ana! Estou amando a rede.',                CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '1 hour'),
    (5, 3, 7, 'Bora tomar um café essa semana?',                    CURRENT_TIMESTAMP - INTERVAL '1 day'),
    (6, 9, 7, 'Amei suas fotos! Qual câmera você usa?',             CURRENT_TIMESTAMP - INTERVAL '5 hours'),
    (7, 14, 7, 'Madi, me manda aquela playlist que você comentou?', CURRENT_TIMESTAMP - INTERVAL '40 minutes');

-- -----------------------------------------------------------------------------
-- Ajusta as sequences, já que os IDs acima foram informados manualmente
-- -----------------------------------------------------------------------------
SELECT setval(pg_get_serial_sequence('usuario', 'id'),    (SELECT MAX(id) FROM usuario));
SELECT setval(pg_get_serial_sequence('amizade', 'id'),    (SELECT MAX(id) FROM amizade));
SELECT setval(pg_get_serial_sequence('post', 'id'),       (SELECT MAX(id) FROM post));
SELECT setval(pg_get_serial_sequence('curtida', 'id'),    (SELECT MAX(id) FROM curtida));
SELECT setval(pg_get_serial_sequence('comentario', 'id'), (SELECT MAX(id) FROM comentario));
SELECT setval(pg_get_serial_sequence('mensagem', 'id'),   (SELECT MAX(id) FROM mensagem));

-- =============================================================================
-- MAIS DADOS PARA A MADI (id 7)
-- Sem IDs fixos (exceto usuários), para poder rodar também num banco já em uso.
-- =============================================================================

-- 13 usuários novos: 18-24 mandam solicitação para a Madi, 25-30 viram amigos
INSERT INTO usuario (id, nome_completo, email, apelido, data_nascimento, senha, imagem_perfil, role)
VALUES
    (18, 'Rafaela Gomes',    'rafa@konecta.com',     'rafa',     '1999-02-14',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=26', 'USER'),
    (19, 'Samuel Ribeiro',   'samuel@konecta.com',   'samuca',   '1996-06-01',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=52', 'USER'),
    (20, 'Tatiane Lopes',    'tati@konecta.com',     'tati',     '2002-09-19',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=29', 'USER'),
    (21, 'Vinícius Barros',  'vini@konecta.com',     'vini',     '1994-12-25',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=53', 'USER'),
    (22, 'Yasmin Carvalho',  'yasmin@konecta.com',   'yas',      '2001-01-30',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=31', 'USER'),
    (23, 'Lucas Fernandes',  'lucas@konecta.com',    'lucão',    '1993-04-08',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=59', 'USER'),
    (24, 'Beatriz Cunha',    'bia@konecta.com',      'bia',      '1998-10-12',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=32', 'USER'),
    (25, 'Caio Monteiro',    'caio@konecta.com',     'caio',     '1997-03-03',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=60', 'USER'),
    (26, 'Débora Santos',    'debora@konecta.com',   'debs',     '1995-08-27',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=36', 'USER'),
    (27, 'Eduardo Prado',    'edu@konecta.com',      'edu',      '1992-11-16',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=57', 'USER'),
    (28, 'Fernanda Rezende', 'fe@konecta.com',       'fe',       '2000-07-07',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=38', 'USER'),
    (29, 'Gustavo Araújo',   'gustavo@konecta.com',  'guga',     '1999-05-22',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=68', 'USER'),
    (30, 'Helena Castro',    'helena@konecta.com',   'lena',     '1996-02-02',
     '$2a$10$6ceSE380BqqpQXVwhyo.yOsMwObeaFDhRzuj43eW423iz4BegCI0y', 'https://i.pravatar.cc/300?img=41', 'USER');

-- 7 solicitações de amizade pendentes para a Madi
INSERT INTO amizade (solicitante_id, destinatario_id, status, data_solicitacao, data_resposta)
VALUES
    (18, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '3 days',     NULL),
    (19, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '2 days',     NULL),
    (20, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '1 day',      NULL),
    (21, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '20 hours',   NULL),
    (22, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '8 hours',    NULL),
    (23, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '2 hours',    NULL),
    (24, 7, 'PENDENTE', CURRENT_TIMESTAMP - INTERVAL '15 minutes', NULL);

-- Mais 6 amigos da Madi
INSERT INTO amizade (solicitante_id, destinatario_id, status, data_solicitacao, data_resposta)
VALUES
    (25, 7, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '25 days', CURRENT_TIMESTAMP - INTERVAL '24 days'),
    (7, 26, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '22 days', CURRENT_TIMESTAMP - INTERVAL '21 days'),
    (27, 7, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '18 days', CURRENT_TIMESTAMP - INTERVAL '18 days'),
    (7, 28, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '12 days', CURRENT_TIMESTAMP - INTERVAL '11 days'),
    (29, 7, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '9 days',  CURRENT_TIMESTAMP - INTERVAL '8 days'),
    (30, 7, 'ACEITA', CURRENT_TIMESTAMP - INTERVAL '5 days',  CURRENT_TIMESTAMP - INTERVAL '4 days');

-- Mais 7 mensagens da Madi com amigos
INSERT INTO mensagem (remetente_id, destinatario_id, conteudo, data_envio)
VALUES
    (25, 7, 'Madi, topa um cinema na sexta? 🎬',                    CURRENT_TIMESTAMP - INTERVAL '6 hours'),
    (7, 25, 'Topo! Qual filme?',                                    CURRENT_TIMESTAMP - INTERVAL '5 hours 30 minutes'),
    (26, 7, 'Vi que você curtiu minha receita, quer o passo a passo?', CURRENT_TIMESTAMP - INTERVAL '4 hours'),
    (7, 26, 'Quero muito! Manda aí 😋',                             CURRENT_TIMESTAMP - INTERVAL '3 hours 45 minutes'),
    (28, 7, 'Feliz por termos nos reencontrado aqui!',              CURRENT_TIMESTAMP - INTERVAL '2 hours'),
    (11, 7, 'Amanhã tem aula de yoga, vamos?',                      CURRENT_TIMESTAMP - INTERVAL '1 hour'),
    (30, 7, 'Oi Madi, obrigada por aceitar o convite 💜',           CURRENT_TIMESTAMP - INTERVAL '10 minutes');

-- 10 publicações de amigos da Madi
INSERT INTO post (autor_id, conteudo, imagem, visibilidade, data_postagem)
VALUES
    (25, 'Maratona de filmes do Studio Ghibli no fim de semana 🍿', NULL,                                     'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '9 days'),
    (26, 'Bolo de cenoura com cobertura de chocolate saindo agora!', 'https://picsum.photos/id/292/800/600',  'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '7 days'),
    (27, 'Primeira pedalada de 50 km completa 🚴',                  'https://picsum.photos/id/146/800/600',  'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '6 days'),
    (8,  'Alguém aí joga xadrez? Bora uma partida online ♟️',       NULL,                                     'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '5 days'),
    (28, 'Plantinhas novas na varanda 🌱',                         'https://picsum.photos/id/106/800/600',  'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '4 days'),
    (9,  'Show incrível ontem à noite, ainda sem voz 🎤',           NULL,                                     'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (29, 'Finalmente passei na prova de Java! ☕',                  NULL,                                     'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '2 days'),
    (13, 'Domingo de feira e pastel 🥟',                            'https://picsum.photos/id/431/800/600',  'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '1 day'),
    (30, 'Começando um livro novo hoje, aceito indicações 📚',      NULL,                                     'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '10 hours'),
    (15, 'Vista da janela do escritório hoje 🌧️',                  'https://picsum.photos/id/1015/800/600', 'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '3 hours');

-- Tags dessas publicações
INSERT INTO post_tag (post_id, tag)
SELECT p.id, t.tag
FROM (VALUES
    (25, 'Maratona de filmes%', 'filmes'),
    (26, 'Bolo de cenoura%',    'receita'),
    (27, 'Primeira pedalada%',  'bike'),
    (8,  'Alguém aí joga%',     'xadrez'),
    (28, 'Plantinhas novas%',   'plantas'),
    (9,  'Show incrível%',      'música'),
    (29, 'Finalmente passei%',  'java'),
    (13, 'Domingo de feira%',   'comida'),
    (30, 'Começando um livro%', 'livros'),
    (15, 'Vista da janela%',    'chuva')
) AS t(autor_id, inicio, tag)
JOIN post p ON p.autor_id = t.autor_id AND p.conteudo LIKE t.inicio;

-- Comentários nessas publicações (inclusive da Madi)
INSERT INTO comentario (post_id, autor_id, conteudo, data_comentario)
SELECT p.id, c.autor_id, c.conteudo, p.data_postagem + c.depois
FROM (VALUES
    (25, 'Maratona de filmes%', 7,  'A Viagem de Chihiro é o melhor! 💜',        INTERVAL '1 hour'),
    (25, 'Maratona de filmes%', 26, 'Me chama na próxima!',                      INTERVAL '3 hours'),
    (26, 'Bolo de cenoura%',    7,  'Que delícia, quero a receita!',             INTERVAL '30 minutes'),
    (26, 'Bolo de cenoura%',    9,  'Guarda um pedaço pra mim 😂',               INTERVAL '2 hours'),
    (26, 'Bolo de cenoura%',    25, 'Parece perfeito.',                          INTERVAL '5 hours'),
    (27, 'Primeira pedalada%',  29, 'Mandou bem demais!',                        INTERVAL '1 hour'),
    (27, 'Primeira pedalada%',  7,  'Parabéns, Edu! 🚴',                         INTERVAL '4 hours'),
    (8,  'Alguém aí joga%',     14, 'Jogo! Me manda o convite.',                 INTERVAL '45 minutes'),
    (28, 'Plantinhas novas%',   7,  'Que varanda linda 🌿',                      INTERVAL '2 hours'),
    (28, 'Plantinhas novas%',   11, 'Qual é essa da esquerda?',                  INTERVAL '3 hours'),
    (9,  'Show incrível%',      7,  'Foi demais mesmo!!',                        INTERVAL '1 hour'),
    (9,  'Show incrível%',      13, 'Morri de inveja 😭',                        INTERVAL '6 hours'),
    (29, 'Finalmente passei%',  7,  'Arrasou, Guga! 🎉',                         INTERVAL '20 minutes'),
    (29, 'Finalmente passei%',  12, 'Bem-vindo ao clube do café ☕',              INTERVAL '2 hours'),
    (29, 'Finalmente passei%',  10, 'Parabéns!',                                 INTERVAL '3 hours'),
    (13, 'Domingo de feira%',   16, 'Pastel de queijo é o melhor.',              INTERVAL '1 hour'),
    (13, 'Domingo de feira%',   7,  'Agora fiquei com fome 🤤',                  INTERVAL '2 hours'),
    (30, 'Começando um livro%', 7,  'Lê "A Hora da Estrela", você vai amar!',    INTERVAL '30 minutes'),
    (30, 'Começando um livro%', 17, 'Qualquer um do Machado de Assis.',          INTERVAL '1 hour'),
    (15, 'Vista da janela%',    7,  'Que clima gostoso pra trabalhar.',          INTERVAL '40 minutes'),
    (15, 'Vista da janela%',    28, 'Aqui também está chovendo!',                INTERVAL '1 hour')
) AS c(post_autor_id, inicio, autor_id, conteudo, depois)
JOIN post p ON p.autor_id = c.post_autor_id AND p.conteudo LIKE c.inicio;

-- Algumas curtidas da Madi nessas publicações
INSERT INTO curtida (post_id, usuario_id, data_curtida)
SELECT p.id, 7, p.data_postagem + INTERVAL '15 minutes'
FROM post p
WHERE (p.autor_id, split_part(p.conteudo, ' ', 1)) IN
      ((26, 'Bolo'), (27, 'Primeira'), (29, 'Finalmente'), (30, 'Começando'), (13, 'Domingo'))
ON CONFLICT DO NOTHING;

-- -----------------------------------------------------------------------------
-- Fotos dos gatos da Madi (arquivos em app/public/gatos, servidos pelo front)
-- -----------------------------------------------------------------------------
INSERT INTO post (autor_id, conteudo, imagem, visibilidade, data_postagem)
VALUES
    (7, 'Segunda-feira chegou e ele já sabe 😴',                         '/gatos/bocejo.jpg',         'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '6 days 14 hours'),
    (7, 'Banho de sol da tarde, posando como se fosse o dono da casa ☀️', '/gatos/banho-de-sol.jpg',   'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '4 days 6 hours'),
    (7, 'Acordei ela sem querer e esse foi o recado 😾',                  '/gatos/bocejo-noturno.jpg', 'PRIVADO', CURRENT_TIMESTAMP - INTERVAL '2 days 3 hours'),
    (7, 'Ela decidiu que a cama agora é dela. Eu só moro aqui 🛏️',       '/gatos/cama.jpg',           'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '7 hours');

INSERT INTO post_tag (post_id, tag)
SELECT p.id, t.tag
FROM (VALUES
    ('Segunda-feira chegou%', 'gatos'), ('Segunda-feira chegou%', 'preguiça'), ('Segunda-feira chegou%', 'segunda'),
    ('Banho de sol da tarde%', 'gatos'), ('Banho de sol da tarde%', 'fotografia'), ('Banho de sol da tarde%', 'sol'),
    ('Acordei ela sem querer%', 'gatos'), ('Acordei ela sem querer%', 'madrugada'),
    ('Ela decidiu que a cama%', 'gatos'), ('Ela decidiu que a cama%', 'homeoffice'), ('Ela decidiu que a cama%', 'preguiça')
) AS t(inicio, tag)
JOIN post p ON p.autor_id = 7 AND p.conteudo LIKE t.inicio;

-- Curtidas de amigos (quantidades diferentes em cada foto)
INSERT INTO curtida (post_id, usuario_id, data_curtida)
SELECT p.id, u.id, p.data_postagem + make_interval(mins => u.id * 7)
FROM (VALUES
    ('Segunda-feira chegou%',   ARRAY[2, 3, 5, 9, 11, 14, 26, 28]),
    ('Banho de sol da tarde%',  ARRAY[2, 3, 4, 6, 8, 9, 10, 12, 13, 15, 25, 27, 30]),
    ('Acordei ela sem querer%', ARRAY[3, 9, 16, 29]),
    ('Ela decidiu que a cama%', ARRAY[2, 5, 8, 11, 12, 17, 26])
) AS c(inicio, usuarios)
JOIN post p ON p.autor_id = 7 AND p.conteudo LIKE c.inicio
CROSS JOIN LATERAL unnest(c.usuarios) AS u(id)
ON CONFLICT DO NOTHING;

-- Comentários (inclusive respostas da Madi)
INSERT INTO comentario (post_id, autor_id, conteudo, data_comentario)
SELECT p.id, c.autor_id, c.conteudo, p.data_postagem + c.depois
FROM (VALUES
    ('Segunda-feira chegou%',   2,  'Eu toda segunda-feira 😂',                       INTERVAL '25 minutes'),
    ('Segunda-feira chegou%',   9,  'Olha esses dentinhos!!',                          INTERVAL '1 hour'),
    ('Segunda-feira chegou%',   7,  'Ele boceja assim umas 30 vezes por dia 🙃',       INTERVAL '1 hour 20 minutes'),
    ('Segunda-feira chegou%',   26, 'Representa meu humor hoje.',                      INTERVAL '3 hours'),
    ('Banho de sol da tarde%',  3,  'Que olhos amarelos lindos 😍',                    INTERVAL '15 minutes'),
    ('Banho de sol da tarde%',  12, 'Essa foto merecia um prêmio.',                    INTERVAL '50 minutes'),
    ('Banho de sol da tarde%',  27, 'Pose de modelo profissional!',                    INTERVAL '2 hours'),
    ('Banho de sol da tarde%',  7,  'Ele sabe que é bonito, é isso 😌',                INTERVAL '2 hours 30 minutes'),
    ('Banho de sol da tarde%',  30, 'Quero um desses!',                                INTERVAL '5 hours'),
    ('Acordei ela sem querer%', 16, 'Ela está brava ou cantando? 🎤',                  INTERVAL '40 minutes'),
    ('Acordei ela sem querer%', 7,  'As duas coisas 😂',                               INTERVAL '1 hour'),
    ('Ela decidiu que a cama%', 11, 'A cama tem dona e não é você 🤣',                 INTERVAL '30 minutes'),
    ('Ela decidiu que a cama%', 17, 'Ela parece tão confortável.',                     INTERVAL '1 hour 30 minutes'),
    ('Ela decidiu que a cama%', 5,  'Melhor colega de home office.',                   INTERVAL '2 hours')
) AS c(inicio, autor_id, conteudo, depois)
JOIN post p ON p.autor_id = 7 AND p.conteudo LIKE c.inicio;

-- =============================================================================
-- COMUNIDADES
-- =============================================================================
INSERT INTO comunidade (id, nome, descricao, imagem, capa, data_criacao)
VALUES
    (1, 'Amantes de Gatos',  'Fotos, dúvidas e histórias dos nossos bichanos 🐱',
     '/gatos/banho-de-sol.jpg',                 '/gatos/cama.jpg',                          CURRENT_TIMESTAMP - INTERVAL '40 days'),
    (2, 'Clube do Livro',    'Uma leitura por mês e muita conversa sobre ela 📚',
     'https://picsum.photos/id/24/400/400',     'https://picsum.photos/id/1073/1600/500',   CURRENT_TIMESTAMP - INTERVAL '35 days'),
    (3, 'Pedal & Trilha',    'Rotas, encontros e fotos de quem gosta de bike e natureza 🚴',
     'https://picsum.photos/id/146/400/400',    'https://picsum.photos/id/1018/1600/500',   CURRENT_TIMESTAMP - INTERVAL '30 days'),
    (4, 'Receitas de Casa',  'Receitas testadas e aprovadas pela galera 🍰',
     'https://picsum.photos/id/292/400/400',    'https://picsum.photos/id/431/1600/500',    CURRENT_TIMESTAMP - INTERVAL '20 days');

INSERT INTO comunidade_membro (comunidade_id, usuario_id, data_entrada)
SELECT m.comunidade_id, u.id, CURRENT_TIMESTAMP - make_interval(days => 30 - u.id)
FROM (VALUES
    (1, ARRAY[7, 2, 5, 9, 11, 26, 28]),
    (2, ARRAY[7, 30, 17, 4, 12, 13]),
    (3, ARRAY[27, 10, 8, 3, 29]),
    (4, ARRAY[26, 13, 16, 2, 7, 25])
) AS m(comunidade_id, usuarios)
CROSS JOIN LATERAL unnest(m.usuarios) AS u(id);

-- Publicações dentro das comunidades (sempre públicas)
INSERT INTO post (autor_id, comunidade_id, conteudo, imagem, visibilidade, data_postagem)
VALUES
    (7,  1, 'Alguém mais tem um gato que só dorme em cima do notebook? 💻🐈',  NULL,                                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '5 days'),
    (11, 1, 'Dica: arranhador de papelão salvou meu sofá!',                    NULL,                                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (2,  1, 'Apresento a Pipoca, nova moradora aqui de casa 🧡',               'https://picsum.photos/id/40/800/600',   'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '20 hours'),
    (30, 2, 'Leitura de dezembro: "A Hora da Estrela". Quem topa?',            NULL,                                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '6 days'),
    (17, 2, 'Terminei o livro do mês, sem spoilers mas que final! 😱',         NULL,                                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '2 days'),
    (27, 3, 'Encontro no sábado às 7h no parque, rota de 30 km 🚴',            'https://picsum.photos/id/1036/800/600', 'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '4 days'),
    (10, 3, 'Trilha nova descoberta, vista lá de cima vale cada passo ⛰️',     'https://picsum.photos/id/1015/800/600', 'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '1 day'),
    (26, 4, 'Pão de queijo de frigideira em 10 minutos, receita nos comentários!', 'https://picsum.photos/id/225/800/600', 'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (16, 4, 'Qual o segredo de um brigadeiro que não açucara?',                NULL,                                    'PUBLICO', CURRENT_TIMESTAMP - INTERVAL '8 hours');

INSERT INTO comentario (post_id, autor_id, conteudo, data_comentario)
SELECT p.id, c.autor_id, c.conteudo, p.data_postagem + c.depois
FROM (VALUES
    ('Alguém mais tem um gato%',  9,  'O meu deita no teclado bem na hora da reunião 😂', INTERVAL '1 hour'),
    ('Apresento a Pipoca%',       7,  'Que fofura!! Bem-vinda, Pipoca 💜',               INTERVAL '30 minutes'),
    ('Leitura de dezembro%',      7,  'Topo! Já comprei o meu.',                          INTERVAL '2 hours'),
    ('Pão de queijo de frigideira%', 13, 'Fiz hoje e ficou perfeito!',                    INTERVAL '5 hours'),
    ('Qual o segredo de um brigadeiro%', 26, 'Não deixa ferver demais e mexe sempre.',    INTERVAL '1 hour')
) AS c(inicio, autor_id, conteudo, depois)
JOIN post p ON p.comunidade_id IS NOT NULL AND p.conteudo LIKE c.inicio;

INSERT INTO curtida (post_id, usuario_id, data_curtida)
SELECT p.id, u.id, p.data_postagem + make_interval(mins => (u.id * 5)::int)
FROM post p
JOIN comunidade_membro m ON m.comunidade_id = p.comunidade_id
JOIN usuario u ON u.id = m.usuario_id AND u.id <> p.autor_id AND u.id % 2 = p.id % 2
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('comunidade', 'id'),        (SELECT MAX(id) FROM comunidade));
SELECT setval(pg_get_serial_sequence('comunidade_membro', 'id'), (SELECT MAX(id) FROM comunidade_membro));

SELECT setval(pg_get_serial_sequence('usuario', 'id'), (SELECT MAX(id) FROM usuario));
