# Planejamento — UniMatrícula

Sistema de matrícula e atendimento ao aluno · Desafio da Atividade Acadêmica de Programação Front-end

## 1. Contexto e objetivo

Uma universidade precisa de um sistema web em que:

- a **instituição** (secretaria acadêmica) monte a oferta de turmas do semestre;
- os **alunos** se matriculem nessas turmas e façam pedidos à secretaria.

Cada **turma** reúne **uma disciplina, um professor, um ou mais horários, uma sala e um número de vagas**, além dos **alunos** matriculados. O horário segue o código *dia + turno* (ex.: **21** = segunda de manhã, **33** = terça à noite).

O foco do trabalho é o **front-end** (React + Bootstrap). Para guardar os dados foi feita uma API REST simples (Express + arquivo JSON).

## 2. Atores

| Ator | Descrição |
|------|-----------|
| **Secretaria acadêmica** | Representa a instituição. Mantém o catálogo (disciplinas, professores, alunos), oferta turmas e atende solicitações. |
| **Aluno** | Escolhe as turmas do semestre, acompanha a própria grade e abre solicitações. |

> No protótipo o acesso é simulado: na tela inicial a pessoa escolhe o perfil (sem senha).

## 3. Requisitos funcionais

| Código | Requisito | Ator |
|--------|-----------|------|
| RF01 | Cadastrar, editar, listar e excluir **disciplinas** (código, nome, créditos, ementa e pré-requisitos) | Secretaria |
| RF02 | Cadastrar, editar, listar e excluir **professores** (área, carga máxima em créditos e disciplinas que pode lecionar) | Secretaria |
| RF03 | Cadastrar, editar, listar e excluir **alunos** (matrícula, curso e histórico de disciplinas concluídas) | Secretaria |
| RF04 | **Ofertar turmas**: escolher disciplina, horários, professor, sala e vagas | Secretaria |
| RF05 | Mostrar, durante a oferta, os conflitos de horário (professor e sala) e a carga do professor | Secretaria |
| RF06 | **Sugerir o professor** habilitado, livre no horário e com a menor ocupação (equilíbrio de carga) | Secretaria |
| RF07 | Ver os alunos de uma turma, remover matrículas e imprimir a lista | Secretaria |
| RF08 | Ver a **grade de horários** de todas as turmas, com filtro por professor e por sala | Secretaria |
| RF09 | Painel com indicadores: turmas, matrículas, ocupação, solicitações pendentes, carga docente e disciplinas sem oferta | Secretaria |
| RF10 | **Fazer matrícula** em turmas, vendo para cada uma se está disponível ou o motivo de não estar | Aluno |
| RF11 | Ver as próprias matrículas em lista e em **grade semanal** e cancelar matrícula | Aluno |
| RF12 | Emitir **comprovante de matrícula** para impressão/PDF | Aluno |
| RF13 | Abrir **solicitações** (declaração, quebra de pré-requisito, aumento de vagas...) e acompanhar a resposta | Aluno |
| RF14 | **Responder solicitações**, mudando o status (Aberta → Em análise → Deferida/Indeferida) | Secretaria |
| RF15 | Uma quebra de pré-requisito **deferida** libera a matrícula do aluno naquela turma | Sistema |

## 4. Requisitos não funcionais

| Código | Requisito |
|--------|-----------|
| RNF01 | Aplicação de página única (SPA) em React, sem renderização no servidor |
| RNF02 | Interface com Bootstrap, responsiva (celular, tablet e computador) e com tema claro/escuro |
| RNF03 | Comunicação com o back-end por API REST em JSON (`fetch`) |
| RNF04 | As regras de negócio são validadas **no front-end** (aviso imediato) **e na API** (segurança dos dados), usando o mesmo arquivo `shared/regras.js` |
| RNF05 | Mensagens de erro claras, em português, e indicação de carregamento |
| RNF06 | Usar apenas tecnologias vistas na Atividade Acadêmica |

## 5. Regras de negócio

| Código | Regra |
|--------|-------|
| RN01 | O código de horário tem 2 dígitos: dia (2 a 7 = segunda a sábado) + turno (1 manhã, 2 tarde, 3 noite) |
| RN02 | Um professor não pode ter duas turmas no mesmo horário |
| RN03 | Uma sala não pode ter duas turmas no mesmo horário |
| RN04 | A soma dos créditos das turmas de um professor não pode passar da sua carga máxima |
| RN05 | O professor só pode lecionar disciplinas para as quais está habilitado |
| RN06 | As vagas de uma turma não podem ficar abaixo do número de alunos já matriculados |
| RN07 | O aluno só se matricula se houver vaga |
| RN08 | O aluno precisa ter concluído todos os pré-requisitos da disciplina (exceto com quebra de pré-requisito deferida para aquela turma) |
| RN09 | O aluno não pode ter duas turmas no mesmo horário |
| RN10 | O aluno não pode se matricular em disciplina já concluída nem em duas turmas da mesma disciplina |
| RN11 | Limite de **20 créditos** por aluno no semestre |
| RN12 | Uma disciplina não pode ser pré-requisito dela mesma, nem formar ciclo (A exige B que exige A) |
| RN13 | Não é possível excluir: disciplina com turmas ou que é pré-requisito; professor com turmas; aluno com matrículas; turma com alunos |
| RN14 | Solicitação de quebra de pré-requisito ou aumento de vagas precisa indicar a turma; a descrição tem de 10 a 500 caracteres |
| RN15 | Para deferir ou indeferir uma solicitação, a secretaria precisa escrever uma resposta |
| RN16 | Professor só pode ter a carga máxima reduzida até a carga já atribuída e não pode perder a habilitação de uma disciplina que está lecionando |

## 6. Casos de uso detalhados

### UC01 — Ofertar turma (Secretaria)

**Pré-condição:** existem disciplinas e professores cadastrados.

**Fluxo principal**
1. A secretaria abre *Turmas → Nova turma*.
2. Escolhe a **disciplina**; o sistema mostra ementa e pré-requisitos.
3. Marca os **horários** na grade (dia × turno).
4. O sistema lista os **professores habilitados** com a carga atual, a carga com a nova turma e a situação (*Disponível*, *Choque de horário* ou *Excede a carga*), e indica uma **sugestão** (habilitado, livre e com menor ocupação).
5. A secretaria escolhe o professor (ou clica em *Sugerir professor*), informa **sala** e **vagas**.
6. O painel "Verificação da oferta" mostra "Tudo certo" e o botão *Ofertar turma* fica ativo.
7. A turma é salva na API e o sistema abre a página da turma.

**Fluxos alternativos**
- 3a/5a. O horário escolhido já está ocupado pelo professor ou pela sala → o horário fica vermelho na grade, a pendência aparece na verificação e o botão fica desativado (RN02, RN03).
- 4a. Nenhum professor habilitado está livre → o sistema avisa que não há sugestão.
- 7a. A API recusa (ex.: outra pessoa ocupou a sala ao mesmo tempo) → os motivos aparecem no formulário.

### UC02 — Realizar matrícula (Aluno)

**Pré-condição:** o aluno entrou no sistema.

**Fluxo principal**
1. O aluno abre *Fazer matrícula*.
2. O sistema mostra a barra de créditos (ex.: 4/20) e um cartão por turma com disciplina, professor, horários, sala, vagas e pré-requisitos (✓ cumprido / ✗ pendente).
3. O aluno filtra por nome, dia, turno ou situação.
4. Em uma turma disponível, clica em **Matricular-se**.
5. O sistema mostra a confirmação com horário, professor, sala e como os créditos vão ficar.
6. O aluno confirma; a API valida e grava a matrícula; aparece a notificação de sucesso e a tela é atualizada.

**Fluxos alternativos**
- 2a. A turma não está disponível → o cartão lista os motivos (lotada, pré-requisito, choque de horário, já cursada, limite de créditos) e o botão não aparece (RN07–RN11).
- 2b. O único problema é o pré-requisito → aparece o botão *Pedir quebra de pré-requisito*, que abre o UC04 já preenchido. Se o pedido já existe, aparece "pedido em análise".
- 2c. O único problema é a falta de vagas → aparece *Pedir aumento de vagas*.
- 6a. A vaga acabou enquanto a tela estava aberta → a API recusa, o aluno vê o motivo e a lista é recarregada.

### UC03 — Consultar e cancelar matrículas (Aluno)

1. O aluno abre *Minhas matrículas*.
2. O sistema mostra a **grade semanal** e a tabela de turmas com o total de créditos.
3. O aluno clica em **Cancelar** em uma turma e confirma.
4. A matrícula é excluída e a vaga volta a ficar livre.

**Extensão:** *Emitir comprovante* (UC11) abre o documento com as turmas, total de créditos e um código de verificação, pronto para imprimir ou salvar em PDF.

### UC04 — Abrir solicitação (Aluno)

1. O aluno abre *Solicitações* e escolhe o **tipo**.
2. Se o tipo for *Quebra de pré-requisito* ou *Aumento de vagas*, escolhe a **turma**.
3. Descreve o pedido (10 a 500 caracteres, com contador).
4. Envia; a solicitação aparece na lista com o status **Aberta**.

**Alternativo:** campos inválidos → as mensagens aparecem no topo do formulário (RN14).

### UC05 — Atender solicitação (Secretaria)

1. A secretaria abre *Solicitações*; a aba **Pendentes** mostra as abertas e em análise.
2. Clica em **Responder**, escolhe o novo status e escreve a resposta.
3. Salva; o aluno passa a ver o status e a resposta.

**Regras:** resposta obrigatória para deferir/indeferir (RN15). Ao deferir uma quebra de pré-requisito, o aluno consegue se matricular na turma (RN08).

### UC06 a UC08 — Manter disciplinas, professores e alunos (Secretaria)

1. A secretaria abre a lista, pode buscar/filtrar.
2. *Novo* ou *Editar* abre um formulário em janela (modal).
3. O formulário valida os dados (RN12, RN16 e campos obrigatórios) e envia para a API.
4. *Excluir* pede confirmação; a API recusa se houver dependências (RN13) e o motivo aparece numa notificação.

## 7. Modelo de dados

```
Disciplina                     Professor                        Aluno
-----------                    ---------                        -----
id                             id                               id
codigo        "INF101"         nome                             nome
nome                           email                            matricula   "2025100123"
creditos      4                area                             email
ementa                         cargaMaxima   16 (créditos)      curso
preRequisitos [ids]  ─┐        habilitacoes  [ids de disciplina] concluidas [ids de disciplina]
                      └─> Disciplina

Turma                          Matricula                        Solicitacao
-----                          ---------                        -----------
id                             id                               id
disciplinaId  ──> Disciplina   alunoId  ──> Aluno               alunoId   ──> Aluno
professorId   ──> Professor    turmaId  ──> Turma               turmaId   ──> Turma (opcional)
horarios      ["21", "41"]     criadaEm                         tipo
sala          "Lab 2"                                           descricao
vagas         30                                                status    Aberta | Em análise | Deferida | Indeferida
                                                                resposta
```

- Uma **turma** tem 1 disciplina, 1 professor e N alunos (através de **Matricula**).
- **Créditos do aluno** = soma dos créditos das disciplinas das turmas em que está matriculado.
- **Carga do professor** = soma dos créditos das disciplinas das turmas que leciona.

## 8. Arquitetura

```
 Navegador (React SPA - porta 5180)                     API Express (porta 3333)
 ┌────────────────────────────────────┐   fetch /api   ┌──────────────────────────┐
 │ pages/  ← telas                     │ ─────────────> │ server.js  rotas REST     │
 │ components/  ← peças reutilizáveis  │  JSON          │   valida com regras.js    │
 │ hooks/useColecoes  ← busca dados    │ <───────────── │ banco.js  lê/grava JSON   │
 │ services/api.js  ← fetch            │                │ db.json   (dados)         │
 └───────────────┬────────────────────┘                └───────────┬──────────────┘
                 └──────────── shared/regras.js (mesmas regras) ────┘
```

O Vite repassa (proxy) as chamadas `/api` do front-end para a porta 3333, então o front-end não precisa saber o endereço da API.

## 9. Mapa de telas e rotas

| Rota | Tela | Perfil |
|------|------|--------|
| `/` | Entrada: escolher Secretaria ou aluno | — |
| `/secretaria` | Painel com indicadores | Secretaria |
| `/secretaria/turmas` | Lista de turmas com filtros | Secretaria |
| `/secretaria/turmas/nova` | Ofertar turma | Secretaria |
| `/secretaria/turmas/:id` | Detalhe da turma e alunos matriculados | Secretaria |
| `/secretaria/turmas/:id/editar` | Editar turma | Secretaria |
| `/secretaria/grade` | Grade de horários | Secretaria |
| `/secretaria/disciplinas` | Disciplinas (CRUD em modal) | Secretaria |
| `/secretaria/professores` | Professores e carga (CRUD em modal) | Secretaria |
| `/secretaria/alunos` | Alunos e histórico (CRUD em modal) | Secretaria |
| `/secretaria/solicitacoes` | Atendimento das solicitações | Secretaria |
| `/aluno` | Início: créditos, grade da semana, histórico | Aluno |
| `/aluno/matricula` | Fazer matrícula | Aluno |
| `/aluno/matriculas` | Minhas matrículas | Aluno |
| `/aluno/comprovante` | Comprovante de matrícula | Aluno |
| `/aluno/solicitacoes` | Abrir e acompanhar solicitações | Aluno |
| `*` | Página não encontrada (404) | — |

As rotas da secretaria e do aluno são **protegidas**: sem entrar, o usuário volta para `/`; com o perfil errado, vai para a área do seu perfil.

## 10. Wireframes (protótipo de baixa fidelidade)

### Entrada

```
┌──────────────────────────────────────────────────────────────┐
│                      🎓  UniMatrícula                         │
│      Sistema de matrícula e atendimento · Período 2027/1      │
│ ┌──────────────────────────┐  ┌──────────────────────────┐   │
│ │ 🏢 Secretaria acadêmica  │  │ 👤 Portal do aluno        │   │
│ │ • Ofertar turmas         │  │ • Escolher turmas         │   │
│ │ • Pré-requisitos e carga │  │ • Comprovante             │   │
│ │ • Solicitações           │  │ Quem é você? [Júlia   ▼]  │   │
│ │ [ Entrar como secretaria]│  │ [  Entrar como aluno   ]  │   │
│ └──────────────────────────┘  └──────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

### Ofertar turma (secretaria)

```
┌ Ofertar nova turma ───────────────────────────────────────────────────┐
│ ┌ 1. Disciplina ─────────────────────────┐ ┌ Verificação da oferta ─┐ │
│ │ [INF201 · Estruturas de Dados       ▼] │ │ ⚠ Selecione o professor │ │
│ │ Pré-requisitos: INF101                 │ │ ⚠ Sala Lab 2 ocupada    │ │
│ ├ 2. Horários ───────────────────────────┤ │   no horário 23         │ │
│ │       Seg Ter Qua Qui Sex Sáb          │ │─────────────────────────│ │
│ │ Manhã [21][31][41][51][61][71]         │ │ Disciplina INF201       │ │
│ │ Tarde [22][32][42][52][62][72]         │ │ Horários  23 (seg noite)│ │
│ │ Noite [23][33][43][53][63][73]         │ │ Professor —             │ │
│ ├ 3. Professor ────── [✨ Sugerir] ──────┤ │                         │ │
│ │ ( ) Gustavo Nunes  4/8 → 8   Disponível│ │ [Cancelar] [Ofertar ✓]  │ │
│ │ ( ) Ana Souza    12/16 → 16  Choque    │ └─────────────────────────┘ │
│ ├ 4. Sala e vagas ───────────────────────┤                             │
│ │ Sala [Lab 2    ]   Vagas [30 ]         │                             │
│ └────────────────────────────────────────┘                             │
└────────────────────────────────────────────────────────────────────────┘
```

### Fazer matrícula (aluno)

```
┌ Fazer matrícula ───────────────────────────────────────────────────┐
│ Créditos ▓▓▓░░░░░░░ 4/20     3 turmas disponíveis   [Ver minha grade]│
│ Buscar [          ] Dia [Todos▼] Turno [Todos▼] Mostrar [Todas▼] ☑   │
│ ┌ INF202 ───────────────┐ ┌ INF301 ───────────────┐ ┌ INF401 ───────┐│
│ │ Prog. Orientada a Obj.│ │ Programação Front-end │ │ Intelig. Artif.││
│ │ Fernanda · Lab 3      │ │ Ana · Lab 4           │ │ Gustavo · C303 ││
│ │ (43 · Qua · Noite)    │ │ (33 · Ter · Noite)    │ │ (53 · Qui)     ││
│ │ Pré: ✓ INF101         │ │ Pré: ✗ INF202         │ │ Pré: ✗ INF201  ││
│ │ Vagas ▓░░░░ 1/30      │ │ Vagas ▓▓▓▓▓ 2/2       │ │ Vagas ░░ 1/30  ││
│ │ [ + Matricular-se ]   │ │ ⊘ Turma lotada        │ │ ⊘ Falta INF201 ││
│ │                       │ │ ⊘ Falta INF202        │ │ [Pedir quebra] ││
│ └───────────────────────┘ └───────────────────────┘ └────────────────┘│
└─────────────────────────────────────────────────────────────────────┘
```

### Fluxo de navegação

```
Entrada ──> Secretaria: Painel ─┬─> Turmas ─┬─> Nova turma ─> Detalhe da turma
                                │           └─> Detalhe ─> Editar
                                ├─> Grade ─> Detalhe da turma
                                ├─> Disciplinas / Professores / Alunos (modais)
                                └─> Solicitações (modal de resposta)

Entrada ──> Aluno: Início ─┬─> Fazer matrícula ─> (confirmação) ─> Minhas matrículas
                           │        └─> Pedir quebra/vagas ─> Solicitações
                           ├─> Minhas matrículas ─> Comprovante
                           └─> Solicitações
```

## 11. Dados de exemplo (para a demonstração)

- 14 disciplinas com cadeia de pré-requisitos, 6 professores, 5 alunos, 15 turmas.
- A turma **INF301 (#10)** tem 2 vagas e está **lotada**.
- A professora **Beatriz Rocha** está com a carga **cheia** (12/12).
- A aluna **Júlia Fernandes** tem situações de todos os tipos: turmas disponíveis, choque de horário (INF203), pré-requisito pendente e um pedido de quebra de pré-requisito aberto (INF401).
