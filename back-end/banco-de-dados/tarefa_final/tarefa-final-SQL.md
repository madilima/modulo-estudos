# Tarefa Final — Consultas SQL

> Consultas utilizadas na investigação do roubo da carga de vinho 🍷. Cada seção corresponde a um dos dados requisitados pelo investigador, com o código SQL e o resultado obtido no Postbird.

---

## 1. Maiores compradores de vinho

Todos que realizaram **mais de 1 compra nos últimos 6 meses** — tabela `investigacao_compra`.

```sql
SELECT
  pessoa_id,
  nome_pessoa,
  tipo_pessoa,                       -- F = pessoa física, J = pessoa jurídica (empresa)
  COUNT(*)         AS qtd_compras,
  SUM(qtde)        AS total_garrafas,
  SUM(valor_item)  AS total_gasto
FROM investigacao_compra
WHERE data_compra >= DATE '2024-11-18' - INTERVAL '6 months'   -- 6 meses antes do crime
GROUP BY pessoa_id, nome_pessoa, tipo_pessoa
HAVING COUNT(*) > 1                                            -- mais de 1 compra
ORDER BY total_gasto DESC;
```

No topo aparece **Costela Comércio** (7 compras, R$ 263.833), a receptadora.

![Consulta dos maiores compradores de vinho no Postbird](imagens/1-compradores.png)

---

## 2. Pessoas envolvidas na entrega

Todo o fluxo — carregamento, transporte e recebimento — tabela `investigacao_pessoa_transporte`.

```sql
SELECT
  t.pessoa_id,
  p.nome,
  t.papel,                       -- motorista, ajudante, carregador, operador, sócio, colaborador
  t.local_trabalho,
  t.onde_estava_turno_crime,
  t.depoimento
FROM investigacao_pessoa_transporte t
JOIN pessoa p ON p.id = t.pessoa_id
ORDER BY t.id;
```

![Consulta das pessoas envolvidas na entrega no Postbird](imagens/2-pessoas-transporte.png)

---

## 3. Veículos com características suspeitas

Descrição das vítimas: **Ford, azul escuro, caminhonete / caminhão de pequeno porte** — tabela `veiculo`.

```sql
SELECT
  v.placa,
  v.cor,
  v.ano,
  m.fabricante,
  m.nome AS modelo,
  m.tipo                          -- caminhonete / vuc (caminhão pequeno) / caminhao
FROM veiculo v
JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE m.fabricante = 'Ford'
  AND v.cor = 'azul escuro'
  AND m.tipo IN ('caminhonete', 'vuc', 'caminhao')
ORDER BY m.tipo, v.placa;
```

![Consulta dos veículos com características suspeitas no Postbird](imagens/3-veiculos.png)

---

## 4. Pedágio dos veículos com características do suspeito

O pedágio registra o sentido **Relva → Santa Maria** (rota de fuga) — tabela `investigacao_pedagio`. Duas visões úteis:

### (a) O que passou no sentido da fuga, no dia do crime, após 09:50

Com os dados do veículo:

```sql
SELECT
  pg.data_hora,
  pg.placa,
  pg.sentido_trajeto,
  v.cor,
  m.fabricante,
  m.nome AS modelo,
  m.tipo
FROM investigacao_pedagio pg
LEFT JOIN veiculo v        ON v.placa = pg.placa
LEFT JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE pg.sentido_trajeto = 'Relva->Santa_Maria'
  AND pg.data_hora::date  = DATE '2024-11-18'
  AND pg.data_hora::time >= TIME '09:50'
ORDER BY pg.data_hora;
```

A 1ª placa após o crime, às **09:51:57**, é a caminhonete Ford F-150 **ZIJ-7419**.

### (b) Só os pedágios de veículos com o perfil suspeito

Ford caminhonete / pequeno porte:

```sql
SELECT
  pg.data_hora,
  pg.sentido_trajeto,
  pg.placa,
  v.cor,
  m.nome AS modelo,
  m.tipo
FROM investigacao_pedagio pg
JOIN veiculo v        ON v.placa = pg.placa
JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE m.fabricante = 'Ford'
  AND m.tipo IN ('caminhonete', 'vuc', 'caminhao')
ORDER BY pg.data_hora;
```

![Consultas de pedágio no Postbird](imagens/4-pedagio.png)

---

## 5. Ligações telefônicas das pessoas investigadas

No dump a tabela chama-se `investigacao_telefone` (o enunciado a chama de `investigacao_ligacao_telefone`). O campo `tipo_dado`: **V = voz** (com `duracao` em segundos), **T = texto**.

Primeiro uma *view* que liga **pessoa → telefone** (usada nas duas pontas da ligação):

```sql
CREATE OR REPLACE VIEW v_pessoa_tel AS
SELECT p.id AS pessoa_id, p.nome, t.id AS telefone_id, t.identificador
FROM pessoa p
JOIN proprietario_pessoa_fisica ppf ON ppf.pessoa_id      = p.id
JOIN proprietario pr                ON pr.id              = ppf.proprietario_id
JOIN proprietario_telefone ptf      ON ptf.proprietario_id = pr.id
JOIN telefone t                     ON t.id              = ptf.telefone_id;
```

Ligações das pessoas investigadas (equipe de transporte + suspeitos), com nome e número nas duas pontas:

```sql
WITH investigados AS (
  SELECT pessoa_id FROM investigacao_pessoa_transporte      -- os 9 do transporte
  UNION
  SELECT id FROM pessoa WHERE id IN (                       -- suspeitos-alvo
    '066ba2eb-d189-4536-9e6a-69d3702a7622',                 -- Heinz-Walter Juan
    '3c7ccbbc-a628-46a6-a00f-40f6e702e37c',                 -- Traute Clara
    '034cc8ae-d90b-4685-9705-c1c70cd15701'                  -- Lavínia
  )
)
SELECT
  it.data_hora,
  it.tipo_dado,                                             -- V = voz, T = texto
  it.duracao,
  o.nome AS origem_nome,  o.identificador AS origem_num,
  d.nome AS destino_nome, d.identificador AS destino_num
FROM investigacao_telefone it
LEFT JOIN v_pessoa_tel o ON o.telefone_id = it.origem_telefone_id
LEFT JOIN v_pessoa_tel d ON d.telefone_id = it.destino_telefone_id
WHERE it.origem_telefone_id  IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigados))
   OR it.destino_telefone_id IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigados))
ORDER BY it.data_hora;
```

![View v_pessoa_tel e consulta das ligações telefônicas no Postbird](imagens/5-telefone.png)
