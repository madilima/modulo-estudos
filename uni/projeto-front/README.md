# UniMatrícula — Sistema de Matrícula e Atendimento ao Aluno

Front-end de um sistema universitário de matrícula, feito em **React + Bootstrap**, com uma **API REST simples em Express** para guardar os dados.

O sistema tem duas visões:

- **Secretaria acadêmica (instituição):** cadastra disciplinas, professores e alunos, **oferta turmas** (disciplina + professor + horário + sala + vagas), acompanha a ocupação, a carga dos professores e responde às solicitações dos alunos.
- **Aluno:** escolhe turmas (**matrícula**), monta a grade da semana, cancela matrículas, emite comprovante e abre **solicitações** (quebra de pré-requisito, aumento de vagas, declarações...).

> Documento de planejamento (requisitos, casos de uso, regras, modelo de dados, telas e wireframes): [docs/planejamento.md](docs/planejamento.md)
> Roteiro sugerido para o vídeo de 3 a 5 minutos: [docs/roteiro-video.md](docs/roteiro-video.md)

## Integrantes do grupo

| Nome | Matrícula |
|------|-----------|
| _preencher_ | _preencher_ |
| _preencher_ | _preencher_ |

## Como executar

Pré-requisito: **Node.js 20 ou mais novo** (`node -v`).

```bash
npm install
npm run dev
```

O comando `npm run dev` sobe **as duas partes ao mesmo tempo**:

| Parte | Endereço | O que é |
|-------|----------|---------|
| Front-end (Vite + React) | http://localhost:5180 | A aplicação. **Abra este endereço no navegador.** |
| API (Express) | http://localhost:3333/api | O back-end. Ex.: http://localhost:3333/api/turmas |

Também dá para rodar cada parte num terminal: `npm run api` e `npm run web`.

**Como entrar:** a tela inicial deixa escolher entre **Secretaria** e um dos **alunos** cadastrados (o acesso é simulado, sem senha).

**Dados de exemplo:** ficam em `server/db.seed.json`. Na primeira execução a API copia esse arquivo para `server/db.json`, que é onde as alterações são salvas. Para voltar ao início, use o botão **"Restaurar dados de exemplo"** no Painel da secretaria (ou `npm run reset-db` com a API parada).

### Roteiro rápido para testar

1. Entre como **Secretaria** → **Turmas → Nova turma**. Escolha *INF201*, marque o horário **23**, digite a sala **Lab 2**: o sistema avisa o choque de sala e mostra que a professora Ana já dá aula nesse horário. Clique em **Sugerir professor** (escolhe o professor livre com menor carga), troque a sala para **C303** e salve.
2. Saia e entre como **Júlia Fernandes** → **Fazer matrícula**. Cada turma mostra se está disponível ou o motivo de não estar (lotada, pré-requisito, choque de horário, limite de créditos). Matricule-se em *INF202*.
3. Em *INF401*, falta o pré-requisito e já existe um pedido de quebra em análise. Entre como **Secretaria → Solicitações**, defira o pedido #2 com uma resposta. Volte como Júlia: agora *INF401* aparece como disponível.
4. Como Júlia, abra **Minhas matrículas → Emitir comprovante** para ver o documento pronto para imprimir.

## Funcionalidades (casos de uso)

| # | Caso de uso | Ator | Onde |
|---|-------------|------|------|
| UC01 | **Ofertar turma** com verificação em tempo real de choque de horário do professor e da sala, carga máxima, habilitação do professor e sugestão de professor para equilibrar a carga | Secretaria | Turmas → Nova turma |
| UC02 | **Realizar matrícula** conferindo vagas, pré-requisitos, choque de horário, disciplina já cursada e limite de 20 créditos | Aluno | Fazer matrícula |
| UC03 | **Consultar/cancelar matrículas** e ver a grade semanal | Aluno | Minhas matrículas |
| UC04 | **Abrir solicitação** e acompanhar a resposta | Aluno | Solicitações |
| UC05 | **Atender solicitação** (a quebra de pré-requisito deferida libera a matrícula na turma) | Secretaria | Solicitações |
| UC06 | **Manter disciplinas** e pré-requisitos (bloqueia pré-requisito circular) | Secretaria | Disciplinas |
| UC07 | **Manter professores** (carga máxima e disciplinas habilitadas) | Secretaria | Professores |
| UC08 | **Manter alunos** e histórico de disciplinas concluídas | Secretaria | Alunos |
| UC09 | **Ver alunos de uma turma**, remover matrícula e imprimir a lista | Secretaria | Turmas → ícone de pessoas |
| UC10 | **Grade de horários** de todas as ofertas, com filtro por professor e sala | Secretaria | Grade |
| UC11 | **Emitir comprovante de matrícula** para impressão/PDF | Aluno | Minhas matrículas → Emitir comprovante |
| UC12 | **Painel** com ocupação das vagas, carga docente e disciplinas sem oferta | Secretaria | Painel |

### O código de horário

Cada turma acontece em um ou mais horários. O código tem 2 dígitos: **dia da semana + turno**.

| Dia | 2 = segunda · 3 = terça · 4 = quarta · 5 = quinta · 6 = sexta · 7 = sábado |
|-----|------|
| **Turno** | **1 = manhã · 2 = tarde · 3 = noite** |

Exemplos: **21** = segunda de manhã · **33** = terça à noite · **62** = sexta à tarde.

## Conteúdos da Atividade Acadêmica aplicados

| Semana / conteúdo | Onde aparece no projeto |
|-------------------|-------------------------|
| **Renderização de elementos e JSX** | `src/main.jsx` (`createRoot(...).render`) e todos os componentes `.jsx` |
| **Propriedades (props)** | `src/components/Interface.jsx` (`CabecalhoPagina`, `BarraProgresso`, `Modal`...), `GradeHorarios` recebe a função `aoClicarTurma`, formulários recebem `aoSalvar` / `aoCancelar` |
| **Estado (`useState`)** | filtros das listas, modal aberto (`emEdicao`), formulários controlados (`src/hooks/useFormulario.js`) |
| **Ciclo de vida** | `useEffect` com limpeza em `src/hooks/useColecoes.js` (busca na API), `Modal` (tecla Esc), `Layout` (volta ao topo), `useTema`; componente de **classe** `ErrorBoundary` com `getDerivedStateFromError` e `componentDidCatch` |
| **Eventos** | `onClick`, `onChange`, `onSubmit`, `keydown`, `beforeprint` |
| **Renderização condicional** | carregando/erro/conteúdo em todas as páginas, `{aberto && <Modal/>}`, status de cada turma em `src/pages/aluno/Ofertas.jsx` |
| **Listas e `key`** | tabelas e cartões com `.map()` em todas as páginas |
| **Formulários** | formulários controlados com validação: `FormularioTurma`, `DisciplinaForm`, `ProfessorForm`, `AlunoForm`, `SolicitacoesAluno` |
| **Recursos avançados** | Context API (`AuthContext`, `ToastContext`), hooks personalizados (`useColecoes`, `useFormulario`, `useTema`, `useDadosDoAluno`), rotas com React Router (`src/App.jsx`), rotas protegidas por perfil |
| **Integração com back-end** | `src/services/api.js` (`fetch` com GET/POST/PUT/DELETE e tratamento de erro) e a API em `server/server.js` |
| **Biblioteca de interface** | Bootstrap 5.3 (grid, cards, tabelas, formulários, modais, toasts, tema escuro) + Bootstrap Icons |

## Tecnologias

- **React 19** (com JavaScript/JSX) e **Vite 8**
- **React Router 8** para as rotas
- **Bootstrap 5.3** e **Bootstrap Icons**
- **Express 5** (API) com os dados num arquivo JSON
- **concurrently** para subir front-end e API com um comando só

## Estrutura de pastas

```
projeto-front/
├── docs/                     planejamento e roteiro do vídeo
├── server/                   back-end (API)
│   ├── server.js             rotas REST e validação
│   ├── banco.js              leitura/gravação do db.json
│   └── db.seed.json          dados de exemplo
├── shared/
│   └── regras.js             REGRAS DE NEGÓCIO usadas pelo front-end e pela API
└── src/                      front-end (React)
    ├── main.jsx              ponto de entrada
    ├── App.jsx               rotas
    ├── services/api.js       chamadas à API
    ├── contexts/             usuário logado e notificações
    ├── hooks/                hooks personalizados
    ├── components/           componentes reutilizáveis (layout, grade, modal...)
    ├── pages/secretaria/     telas da instituição
    ├── pages/aluno/          telas do aluno
    └── utils/                funções auxiliares
```

## API

Todas as coleções (`disciplinas`, `professores`, `alunos`, `turmas`, `matriculas`, `solicitacoes`) têm as mesmas rotas:

| Método | Rota | Ação |
|--------|------|------|
| GET | `/api/:colecao` | Lista (aceita filtros, ex.: `/api/matriculas?alunoId=1`) |
| GET | `/api/:colecao/:id` | Busca um registro |
| POST | `/api/:colecao` | Cria (responde `422` com a lista de problemas se alguma regra for violada) |
| PUT | `/api/:colecao/:id` | Atualiza (mesma validação) |
| DELETE | `/api/:colecao/:id` | Exclui (responde `409` se houver dependências, ex.: turma com alunos) |
| POST | `/api/restaurar` | Volta aos dados de exemplo |

As regras ficam em `shared/regras.js` e são **as mesmas** no front-end (que avisa antes de enviar) e na API (que garante que nada inválido seja salvo, mesmo se alguém chamar a API direto).

## Entrega (arquivo ZIP)

O ZIP deve conter o código-fonte **sem** a pasta `node_modules` (ela é recriada com `npm install`). No macOS/Linux, de dentro da pasta do projeto:

```bash
zip -r ../unimatricula.zip . -x "node_modules/*" "dist/*" "server/db.json" ".DS_Store"
```

No Windows, apague (ou mova) a pasta `node_modules` e use *Enviar para → Pasta compactada*.
