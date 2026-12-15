# Investigação — Roubo da carga de vinhos (Montérgio)

**Ocorrência:** 18/11/2024, ~09:50, Rua 48 x Rua 49, bairro Relva, cidade Vale da Erva.
**Objeto:** 900 garrafas de vinho, avaliadas em R$ 299.359,50 (nota fiscal).
**Modo:** caminhonete/caminhão pequeno *azul escuro*, marca *Ford*, fecha a via; 3 elementos, 2 armados.

Este documento descreve a linha de raciocínio, o SQL utilizado e a conclusão (lista de suspeitos em `lista-suspeitos.csv`).

---

## 0. Ambiente e restauração da base

O arquivo `base_montergio.bak` é um **dump PostgreSQL em formato custom** (assinatura `PGDMP`, banco `montergio`). Foi restaurado no PostgreSQL do `docker-compose.yml` do projeto:

```bash
# subir o Postgres do projeto
docker compose up -d postgres           # usuário: admin / senha: admin

# copiar o backup para dentro do container e restaurar
docker cp base_montergio.bak investigacao-montergio-postgres-1:/tmp/montergio.bak
docker exec investigacao-montergio-postgres-1 \
  psql -U admin -d postgres -c "CREATE DATABASE montergio;"
docker exec investigacao-montergio-postgres-1 \
  pg_restore -U admin -d montergio --no-owner --no-privileges /tmp/montergio.bak
```

Base carregada: **45.000 pessoas**, 22.950 veículos, 43.875 telefones, além das *views* de investigação
(`investigacao_compra`, `investigacao_pedagio`, `investigacao_pessoa_transporte`, `investigacao_telefone`).

Modelo de dados essencial: `pessoa` (+ `pessoa_caracteristica`, `pessoa_relacao`) e os ativos
(`empresa`, `imovel`, `telefone`, `veiculo`) ligados às pessoas via `proprietario` →
`proprietario_pessoa_fisica` / `proprietario_pessoa_juridica` → `proprietario_<ativo>`.

---

## Parte 1 — Dados requisitados pelo investigador (5 consultas)

As 5 consultas abaixo são SQL puro (PostgreSQL) — rodam direto no cliente conectado ao banco `montergio`.

### 1.1 Maiores compradores de vinho (> 1 compra nos últimos 6 meses) — `investigacao_compra`
```sql
SELECT
  pessoa_id,
  nome_pessoa,
  tipo_pessoa,                       -- F = pessoa física, J = pessoa jurídica (empresa)
  COUNT(*)         AS qtd_compras,
  SUM(qtde)        AS total_garrafas,
  SUM(valor_item)  AS total_gasto
FROM investigacao_compra
WHERE data_compra >= DATE '2024-11-18' - INTERVAL '6 months'
GROUP BY pessoa_id, nome_pessoa, tipo_pessoa
HAVING COUNT(*) > 1
ORDER BY total_gasto DESC;
```
→ 1º lugar disparado: **Costela Comércio** (7 compras, R$ 263.833) — a receptadora.

### 1.2 Pessoas envolvidas na entrega (carregamento, transporte, recebimento) — `investigacao_pessoa_transporte`
```sql
SELECT
  t.pessoa_id, p.nome, t.papel,
  t.local_trabalho, t.onde_estava_turno_crime, t.depoimento
FROM investigacao_pessoa_transporte t
JOIN pessoa p ON p.id = t.pessoa_id
ORDER BY t.id;
```

### 1.3 Veículos com características suspeitas (Ford, azul escuro, caminhonete/pequeno porte) — `veiculo`
```sql
SELECT
  v.placa, v.cor, v.ano,
  m.fabricante, m.nome AS modelo, m.tipo
FROM veiculo v
JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE m.fabricante = 'Ford'
  AND v.cor = 'azul escuro'
  AND m.tipo IN ('caminhonete', 'vuc', 'caminhao')
ORDER BY m.tipo, v.placa;
```

### 1.4 Pedágio dos veículos com características do suspeito — `investigacao_pedagio`
O pedágio registra o sentido da fuga (`Relva->Santa_Maria`). Consulta principal — o que passou no dia do crime, após 09:50, com os dados do veículo:
```sql
SELECT
  pg.data_hora, pg.placa, pg.sentido_trajeto,
  v.cor, m.fabricante, m.nome AS modelo, m.tipo
FROM investigacao_pedagio pg
LEFT JOIN veiculo v        ON v.placa = pg.placa
LEFT JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE pg.sentido_trajeto = 'Relva->Santa_Maria'
  AND pg.data_hora::date  = DATE '2024-11-18'
  AND pg.data_hora::time >= TIME '09:50'
ORDER BY pg.data_hora;
```
→ 1ª placa após o crime, às **09:51:57**: caminhonete **Ford F-150 `ZIJ-7419`**.

### 1.5 Ligações telefônicas das pessoas investigadas — `investigacao_telefone`
> `tipo_dado`: **V** = voz (`duracao` em segundos), **T** = texto.

Primeiro a *view* que liga pessoa → telefone (rodar uma vez; fica salva no banco):
```sql
CREATE OR REPLACE VIEW v_pessoa_tel AS
SELECT p.id AS pessoa_id, p.nome, t.id AS telefone_id, t.identificador
FROM pessoa p
JOIN proprietario_pessoa_fisica ppf ON ppf.pessoa_id       = p.id
JOIN proprietario pr                ON pr.id               = ppf.proprietario_id
JOIN proprietario_telefone ptf      ON ptf.proprietario_id = pr.id
JOIN telefone t                     ON t.id               = ptf.telefone_id;
```
Depois, as ligações da equipe de transporte + suspeitos-alvo, com nome/número nas duas pontas:
```sql
WITH investigados AS (
  SELECT pessoa_id FROM investigacao_pessoa_transporte
  UNION
  SELECT id FROM pessoa WHERE id IN (
    '066ba2eb-d189-4536-9e6a-69d3702a7622',   -- Heinz-Walter Juan
    '3c7ccbbc-a628-46a6-a00f-40f6e702e37c',   -- Traute Clara
    '034cc8ae-d90b-4685-9705-c1c70cd15701'    -- Lavínia
  )
)
SELECT
  it.data_hora, it.tipo_dado, it.duracao,
  o.nome AS origem_nome,  o.identificador AS origem_num,
  d.nome AS destino_nome, d.identificador AS destino_num
FROM investigacao_telefone it
LEFT JOIN v_pessoa_tel o ON o.telefone_id = it.origem_telefone_id
LEFT JOIN v_pessoa_tel d ON d.telefone_id = it.destino_telefone_id
WHERE it.origem_telefone_id  IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigados))
   OR it.destino_telefone_id IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigados))
ORDER BY it.data_hora;
```
→ revela o triângulo **Pomponio ↔ Traute ↔ Heinz-Walter** (incl. texto às 07:09 da manhã do crime).

---

## 1. Reconstrução dos passos do crime (ordem dos fatos)

1. **Origem (Porto):** a carga é carregada no porto. Envolvidos no fluxo (`investigacao_pessoa_transporte`):
   carregadores *Valentim* e *Dom Francesco* e o operador de sistema *Greco Dierk* — todos com álibi "Porto".
2. **Transporte:** motorista **Ermes** (40+ anos de estrada), com os ajudantes **Pomponio Gustavo** e **Aldo Enno**.
   O dono da loja é **Gianpaolo** (sócio da loja, estava na empresa). *Riccardo Karsten* e *Emanuelly Ivonne*
   são colaboradores da loja e estavam em casa.
3. **Emboscada (18/11 ~09:50):** na Rua 48, próximo à Rua 49 (Relva), uma **caminhonete Ford azul escuro**
   fecha a rodovia. 2 homens armados descem; há um 3º elemento. A carga é levada.
4. **Fuga:** o veículo **ingressa na Rua 49** rumo a Santa Maria, passando pelo **pedágio na ponte do Rio Relva**
   (sentido `Relva->Santa_Maria`), onde as placas são registradas.
5. **Escoamento:** a carga (majoritariamente vinho premium *Barca Velha*) é destinada à revenda pela
   **receptadora Costela Comércio**.

O ponto-chave do mapa: o pedágio só registra o sentido **Relva → Santa Maria**, exatamente a rota de fuga.

---

## 2. Perfil físico do(s) assaltante(s) — `perfil pessoa`

Cruzando os depoimentos (Ermes + Aldo), o assaltante armado tinha: **cabelo vermelho**, **cabelo longo**,
**barba** e **bigode**, **pele laranja**, **alto**, **óculos escuros**, e — segundo Ermes — sotaque/origem **"urban"**
("pessoal do morro alto"). Aldo confirma cabelo vermelho/longo, barba e pele laranja.

```sql
SELECT p.id, p.nome, c.bigode, c.oculos, c.altura
FROM pessoa p JOIN pessoa_caracteristica c ON c.pessoa_id = p.id
WHERE p.sexo='M'
  AND c.cor_cabelo='vermelho' AND c.formato_cabelo='longo'
  AND c.barba='Sim' AND c.cor_pele='laranja'
  AND c.altura IN ('alto','muito alto') AND c.raca='urban';
```

Resultado: **4 pessoas** em 45.000 batem com o perfil completo:

| pessoa_id | nome | óculos | obs |
|---|---|---|---|
| 066ba2eb-d189-4536-9e6a-69d3702a7622 | **Heinz-Walter Juan** | não | *confirmado por outras provas (abaixo)* |
| 9ca63ed0-cad4-41ba-b519-1e75347a0015 | Marcos Vinicius Lucas | **sim** | óculos batem com "óculos escuro" |
| 64b7cfad-8780-4063-9bf4-cf2736660de6 | Gioele | não | sem profissão |
| 41ecc8f8-54b3-40ab-82e8-37a084396177 | Vladimir Dionigi | não | sem profissão |

Todos com **bigode**. Três são "Sem Profissão". Este conjunto é o pool físico dos 2–3 homens armados.

---

## 3. Veículo de fuga e pedágio — `veiculo`

Descrição: **Ford**, **azul escuro**, tipo **caminhonete / caminhão pequeno**. O crime foi às 09:50 e a fuga
foi no sentido `Relva->Santa_Maria`. Buscamos o pedágio logo após o crime:

```sql
SELECT pg.data_hora, pg.placa, v.cor, m.fabricante, m.nome, m.tipo
FROM investigacao_pedagio pg
LEFT JOIN veiculo v ON v.placa = pg.placa
LEFT JOIN modelo_veiculo m ON m.id = v.modelo_id
WHERE pg.sentido_trajeto='Relva->Santa_Maria'
  AND pg.data_hora::date='2024-11-18'
  AND pg.data_hora::time >= '09:50'
ORDER BY pg.data_hora;
```

O **primeiro** veículo a cruzar o pedágio depois do crime, às **09:51:57** (1min57s após), é uma
**caminhonete Ford F-150, placa `ZIJ-7419`**, sentido exato da fuga.

> Observação: a placa `ZIJ-7419` está registrada como cor **cinza**, e não *azul escuro*. Sob estresse a
> vítima pode errar a cor, ou a placa pode ter sido "clonada"/adulterada — nenhuma caminhonete Ford *azul escuro*
> cruzou o pedágio no sentido da fuga naquele dia (verificado). O forte indício aqui é o **tempo + rota + tipo**.

Proprietária do veículo:

```sql
SELECT p.id, p.nome, p.sexo, c.cor_cabelo, c.altura, c.raca
FROM veiculo v
JOIN proprietario_veiculo pv ON pv.veiculo_id=v.id
JOIN proprietario pr ON pr.id=pv.proprietario_id
JOIN proprietario_pessoa_fisica ppf ON ppf.proprietario_id=pr.id
JOIN pessoa p ON p.id=ppf.pessoa_id
JOIN pessoa_caracteristica c ON c.pessoa_id=p.id
WHERE v.placa='ZIJ-7419';
```

→ **Lavínia** (`034cc8ae-...`): mulher, cabelo **vermelho**, **muito alto**, raça **urban**. Não é o homem armado
descrito, mas casa com o "3º elemento" (quem ficou no veículo/dirigiu). Entra por **`veiculo`**.

---

## 4. Histórico telefônico — o elo interno — `historico telefone`

Mapeamento pessoa → telefone e busca de ligações envolvendo os 9 do transporte:

```sql
CREATE TEMP VIEW v_pessoa_tel AS
SELECT p.id AS pessoa_id, p.nome, t.id AS telefone_id, t.identificador
FROM pessoa p
JOIN proprietario_pessoa_fisica ppf ON ppf.pessoa_id=p.id
JOIN proprietario pr ON pr.id=ppf.proprietario_id
JOIN proprietario_telefone pt ON pt.proprietario_id=pr.id
JOIN telefone t ON t.id=pt.telefone_id;

SELECT it.data_hora, it.tipo_dado, it.duracao, o.nome origem, d.nome destino
FROM investigacao_telefone it
LEFT JOIN v_pessoa_tel o ON o.telefone_id=it.origem_telefone_id
LEFT JOIN v_pessoa_tel d ON d.telefone_id=it.destino_telefone_id
WHERE it.origem_telefone_id  IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigacao_pessoa_transporte))
   OR it.destino_telefone_id IN (SELECT telefone_id FROM v_pessoa_tel WHERE pessoa_id IN (SELECT pessoa_id FROM investigacao_pessoa_transporte));
```

**Descoberta central:** o ajudante **Pomponio Gustavo** (uma das "vítimas") ligou/mandou mensagem para
**Heinz-Walter Juan** (o suspeito do perfil físico). Expandindo o grafo, forma-se um **triângulo** que se
comunica intensamente nos dias anteriores ao crime:

| data/hora | tipo | origem → destino |
|---|---|---|
| 15/11 19:06 | voz 289s | Pomponio → **Traute Clara** |
| 15/11 19:19 | voz 242s | Pomponio → **Heinz-Walter** |
| 16/11 21:48 | voz 295s | Traute → Heinz-Walter |
| 17/11 10:45 | voz 86s | Heinz-Walter → Traute |
| 17/11 17:55 | voz 110s | Traute → Pomponio |
| 17/11 19:00 | voz 16s | Pomponio → Heinz-Walter |
| **18/11 07:09** | **texto** | **Pomponio → Heinz-Walter** (manhã do crime, ~2h40 antes) |
| **18/11 10:55** | **texto** | **Heinz-Walter → Traute** (~1h após o crime) |

Ou seja: **Pomponio (informante interno) ↔ Traute (coordenadora) ↔ Heinz-Walter (executor)**. O texto de
07:09 (avisando que a carga sairia) e o texto de 10:55 (confirmando o êxito) emolduram o roubo das 09:50.

> Curiosidade investigativa: o depoimento apontava para "os urban / pessoal do morro alto" e o comportamento
> de **Aldo** parecia suspeito (mora no trajeto, pega carona, foi o 1º a descer). Mas os **dados** inocentam
> Aldo (seus contatos — Detlev, Dom Mirko — não se ligam à quadrilha) e apontam **Pomponio** como o vazamento.

---

## 5. Motivação e receptador — `sócio empresa suspeita`

Maiores compradores de vinho, > 1 compra nos últimos 6 meses (referência 18/11/2024):

```sql
SELECT pessoa_id, nome_pessoa, tipo_pessoa, count(*) n_compras, sum(valor_item) total
FROM investigacao_compra
WHERE data_compra >= DATE '2024-11-18' - INTERVAL '6 months'
GROUP BY pessoa_id, nome_pessoa, tipo_pessoa
HAVING count(*) > 1
ORDER BY total DESC;
```

Disparado em 1º lugar: **Costela Comércio** (pessoa jurídica) — **7 compras, R$ 263.833** em 6 meses,
muito acima de todos. Suas compras são quase todas **Barca Velha** (o vinho premium que sozinho representava
R$ 228 mil = 76% do valor da carga roubada):

```sql
SELECT data_compra, descricao_produto, qtde, valor_item
FROM investigacao_compra WHERE pessoa_id='87df4c53-f705-4c08-82fa-6ef1a97fa277' ORDER BY data_compra;
```

| data | produto | qtde |
|---|---|---|
| 2024-04-20 | Barca Velha | 24 |
| 2024-08-19 | Barca Velha | 24 |
| 2024-09-24 | Barca Velha | 24 |
| 2024-10-19 | Barca Velha | 24 |
| **2024-11-25** | **Barca Velha** | **2** ← *após o roubo, praticamente para de comprar* |

Padrão de ~24 garrafas/mês que **despenca para 2** logo após o roubo de 18/11 → forte indício de que a carga
roubada (100 Barca Velha + 800 outros) supriu o estoque **sem compra**. **Motivação: interesse financeiro**
(deixar de pagar e revender), com a **Costela Comércio como receptadora**.

Sócios da empresa receptadora:

```sql
SELECT p.id, p.nome, pe.participacao
FROM proprietario_empresa pe
JOIN proprietario pr ON pr.id=pe.proprietario_id
JOIN proprietario_pessoa_fisica ppf ON ppf.proprietario_id=pr.id
JOIN pessoa p ON p.id=ppf.pessoa_id
WHERE pe.empresa_id='87df4c53-f705-4c08-82fa-6ef1a97fa277';
```

| pessoa_id | sócio | participação |
|---|---|---|
| 66fd6644-... | Alida Luisa | 42% |
| **3c7ccbbc-...** | **Traute Clara** | 20% → *o "hub" telefônico* |
| 9f6a3f36-... | Birgit Olav | 19% |
| **066ba2eb-...** | **Heinz-Walter Juan** | 19% → *o executor do perfil físico* |

**Fecho do caso:** 2 dos 4 sócios da receptadora são exatamente o executor (Heinz-Walter) e a coordenadora
(Traute). Nenhum integrante do transporte é sócio da Costela (verificado) — Pomponio é apenas o informante.

---

## 6. Conclusão — lista de suspeitos

`lista-suspeitos.csv` (`pessoa_id, motivo`). Justificativa por suspeito:

| # | pessoa_id | nome | motivo (CSV) | justificativa |
|---|---|---|---|---|
| 1 | 066ba2eb-d189-4536-9e6a-69d3702a7622 | **Heinz-Walter Juan** | perfil pessoa | **Suspeito nº1.** Bate 100% com o perfil físico do assaltante armado (homem, cabelo vermelho/longo, barba, bigode, pele laranja, alto, urban); **é sócio (19%) da receptadora Costela Comércio**; e recebeu ligações/texto do informante Pomponio, inclusive **texto na manhã do crime**. Reúne os 3 vetores. |
| 2 | 3c7ccbbc-a628-46a6-a00f-40f6e702e37c | **Traute Clara** | sócio empresa suspeita | Sócia (20%) da receptadora **Costela Comércio** e **elo central do telefone**, conversando com Pomponio (interno) e Heinz-Walter (executor); recebe texto de confirmação ~1h após o crime. Coordenadora. |
| 3 | 7c681882-9217-4ffd-946b-b1bff920e7e8 | **Pomponio Gustavo** | historico telefone | Ajudante do transporte (falsa "vítima"). **Informante interno**: ligou para Traute e Heinz-Walter nos dias anteriores e mandou **texto a Heinz-Walter às 07:09 do dia do crime**. Vazou a saída da carga. |
| 4 | 66fd6644-63c6-47ca-8892-cf31480d2f46 | **Alida Luisa** | sócio empresa suspeita | Sócia majoritária (42%) da receptadora Costela Comércio, que absorveu a carga roubada de Barca Velha. |
| 5 | 9f6a3f36-3320-4f3c-bfd8-743ab8981c8f | **Birgit Olav** | sócio empresa suspeita | Sócia (19%) da receptadora Costela Comércio. |
| 6 | 034cc8ae-d90b-4685-9705-c1c70cd15701 | **Lavínia** | veiculo | Proprietária da caminhonete **Ford F-150 `ZIJ-7419`** que cruzou o pedágio às **09:51:57** no sentido da fuga. Perfil parcial (cabelo vermelho, muito alto, urban) compatível com o 3º elemento/motorista. |
| 7 | 9ca63ed0-cad4-41ba-b519-1e75347a0015 | Marcos Vinicius Lucas | perfil pessoa | Bate com o perfil físico completo **e usa óculos** (bate com "óculos escuro"). Candidato ao 2º homem armado. *A confirmar.* |
| 8 | 64b7cfad-8780-4063-9bf4-cf2736660de6 | Gioele | perfil pessoa | Bate com o perfil físico completo; sem profissão. Candidato aos homens armados. *A confirmar.* |
| 9 | 41ecc8f8-54b3-40ab-82e8-37a084396177 | Vladimir Dionigi | perfil pessoa | Bate com o perfil físico completo; sem profissão. Candidato aos homens armados. *A confirmar.* |

### Grau de confiança
- **Alta (1–5):** núcleo do roubo + receptação. Heinz-Walter, Traute e Pomponio têm prova cruzada
  (perfil + telefone + sociedade). Alida e Birgit respondem como sócias da empresa receptadora.
- **Média (6):** Lavínia — dona do veículo compatível registrado no pedágio no minuto seguinte ao crime.
- **A confirmar (7–9):** batem com a descrição física dos assaltantes, mas sem (ainda) prova de telefone/veículo/sociedade.

### Empresa suspeita (receptadora)
**Costela Comércio** — `87df4c53-f705-4c08-82fa-6ef1a97fa277` (razão social *Garrison*). Não é uma pessoa
física (por isso não vai no `pessoa_id` do CSV), mas é a **empresa suspeita** que dá sentido às categorias
"sócio empresa suspeita": os suspeitos 2, 4 e 5 (e o nº1) são seus sócios.
