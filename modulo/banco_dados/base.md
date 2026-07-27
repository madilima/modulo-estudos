# Aula 3 — Conhecendo as Bases de Dados

> As duas bases usadas no curso: **Montergio** (exemplos das aulas) e **Vestuário** (desafios práticos), e como funcionam os exercícios.

---

## Base de exemplo: Montergio

A base **Montergio** é fictícia e serve para demonstrar os conceitos durante as aulas. Ela contém várias tabelas que representam informações do mundo real. Duas se destacam:

- **Pessoa** → nome, sobrenome, apelido, profissão, CPF, sexo, data de nascimento e status de vida.
- **Empresa** → nome fantasia, ramo de atuação, data de abertura, status de encerramento e faturamento anual.

### Tabela `Pessoa`

- Possui **cerca de 45 mil registros**.
- Cada registro é identificado por um **ID único** (chave primária), garantindo que não haja duplicidades.
- Os dados são **sintéticos** — não correspondem a pessoas reais, sendo usados apenas para aprendizado.

### Tabela `Pessoa Característica`

Complementa a tabela `Pessoa` com dados adicionais:

- Uso de óculos
- Cor do cabelo
- Altura
- Peso

Manter essas informações em uma tabela separada preserva a **organização dos dados** e dá mais flexibilidade nas consultas e análises.

### Relacionamentos entre tabelas

As tabelas foram estruturadas para simular relações do mundo real. Por exemplo:

- Uma empresa pode ter **vários proprietários**.
- Um proprietário pode ser uma **pessoa física ou jurídica**.

Esses relacionamentos são o que permite **conectar dados** entre tabelas diferentes (base para os futuros JOINs).

---

## Base de prática: Vestuário

Para os desafios práticos, usamos um banco que simula o sistema de uma **loja de vestuário**. A ideia é aplicar os conceitos em um cenário novo e treinar a exploração de tabelas desconhecidas.

### O modelo de dados

| Tabela | O que ela guarda |
|---|---|
| `cliente` | Dados dos clientes (nome, CPF, telefone, cidade, status) |
| `produto` | Catálogo de produtos (datas de criação/exclusão e referências) |
| `marca` / `linha` / `cor` | Características e atributos dos produtos |
| `produto_preco` | Histórico de valores (custo, venda e período de vigência) |
| `pedido` / `pedido_item` | Registro das vendas e quais produtos foram comprados |
| `canal_venda` | Onde a venda ocorreu (loja física, site, aplicativo, etc.) |
| `cidade` / `estado` / `municipio` | Dados geográficos |

---

## Como funcionam os exercícios

Após os módulos teóricos, você encontra **blocos de prática**, onde precisa escrever o comando SQL que resolve o problema proposto.

- O sistema de validação (*test case*) espera que a consulta traga **exatamente** o resultado solicitado.
- Por isso, atenção aos **nomes das colunas**, aos **filtros exigidos** e à **ordenação** (`ORDER BY`) — a plataforma verifica a exatidão dos dados.

Veja os primeiros desafios resolvidos em [exercicio-1](exercicio-1.md), [exercicio-2](exercicio-2.md) e [exercicio-3](exercicio-3.md).
