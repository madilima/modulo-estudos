# Mini Projeto 1: Quadro Kanban

Quadro de tarefas com três colunas (**A fazer**, **Fazendo**, **Feito**): crie e edite tarefas com prioridade, prazo e etiquetas, arraste entre as colunas (ou use os botões ← →), respeite o limite da coluna "Fazendo", filtre, desfaça uma remoção e exporte tudo em JSON. Os dados ficam salvos no navegador.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| Store com signals (`signal` privado + `asReadonly()` + `computed`) | `src/app/estado/quadro-store.ts` | [4](../../../front-end/angular/04-signals-e-estado.md), [5](../../../front-end/angular/05-servicos-di-http.md) |
| `effect` para salvar no `localStorage` | `quadro-store.ts` | [4](../../../front-end/angular/04-signals-e-estado.md) |
| `InjectionToken` para trocar o armazenamento e "a data de hoje" nos testes | `src/app/estado/tokens.ts` | [5](../../../front-end/angular/05-servicos-di-http.md) |
| Regras de negócio em **funções puras** | `src/app/utils/quadro.ts`, `utils/datas.ts` | [9](../../../front-end/angular/09-testes-qualidade-deploy.md) |
| **Signal Forms**: schema, validação que depende de outro serviço, `[formRoot]` com `submission` | `componentes/formulario-tarefa/` | [8](../../../front-end/angular/08-formularios.md) |
| `linkedSignal` como modelo de um formulário de edição | `formulario-tarefa.ts` | [4](../../../front-end/angular/04-signals-e-estado.md) |
| `model()` + `form()`: filtros com two-way binding | `componentes/barra-filtros/` | [3](../../../front-end/angular/03-componentes-e-templates.md), [8](../../../front-end/angular/08-formularios.md) |
| `provideSignalFormsConfig` para classes CSS de erro | `src/app/app.config.ts` | [8](../../../front-end/angular/08-formularios.md) |
| `input()`, `output()`, `host` com atributos ligados a signals | `componentes/cartao-tarefa/`, `componentes/coluna-quadro/` | [3](../../../front-end/angular/03-componentes-e-templates.md) |
| **CDK drag and drop**: `cdkDropListGroup`, `cdkDropList`, `cdkDrag`, `cdkDragPlaceholder`, `cdkDropListEnterPredicate` | `coluna-quadro.html`, `app.html` | [6](../../../front-end/angular/06-rxjs-pipes-diretivas.md) |
| **CDK a11y**: `cdkTrapFocus` no painel do formulário | `formulario-tarefa.html` | [9](../../../front-end/angular/09-testes-qualidade-deploy.md) |
| `effect` com limpeza (aviso "Desfazer" que some sozinho) | `componentes/aviso-desfazer/` | [4](../../../front-end/angular/04-signals-e-estado.md) |
| Pipe puro com argumento (`{{ prazo \| prazo: hoje }}`) | `src/app/pipes/prazo-pipe.ts` | [6](../../../front-end/angular/06-rxjs-pipes-diretivas.md) |
| Testes de funções puras, pipe, serviço e do fluxo completo | `*.spec.ts` | [9](../../../front-end/angular/09-testes-qualidade-deploy.md) |

## Como rodar

```bash
npm install
```

```bash
npm start
```

Na primeira vez, o quadro abre com tarefas de exemplo (com prazos relativos ao dia de hoje, então sempre há uma atrasada). Para voltar a elas, use **Restaurar exemplo**.

```bash
npm test
```

Os 28 testes cobrem as datas, as regras do quadro (mover, limite, filtros, etiquetas), o pipe de prazo, o store (salvar, limite, desfazer, editar) e o fluxo pela tela (criar com validação, mover pelos botões, remover e desfazer, filtrar, limpar concluídas).

---

## Regras do quadro

| Regra | Onde é garantida |
|---|---|
| "Fazendo" aceita no máximo **3** tarefas ao mesmo tempo (limite WIP) | `colunaAceita()` em `utils/quadro.ts`, usada pelo store, pelo formulário e pelo arraste |
| Título com 3 a 80 caracteres; descrição até 300 | Schema do formulário |
| Tarefa **nova** não pode ter prazo no passado (uma tarefa antiga pode estar atrasada) | `validate` no formulário |
| Etiquetas: separadas por vírgula, minúsculas, sem repetir | `lerEtiquetas()` |
| "Atrasada" = prazo antes de hoje e tarefa ainda não concluída | `situacaoPrazo()` e `contarAtrasadas()` |

## Decisão importante: datas sem hora como texto

O prazo é guardado como texto `"2026-10-17"`, o mesmo formato do `<input type="date">`. Parece um detalhe, mas evita um bug clássico:

```ts
new Date('2026-10-17') // meia-noite em UTC = 16/10 às 21h no Brasil! O prazo "voltaria" um dia
new Date(2026, 9, 17)  // meia-noite no horário local ✅
```

Por isso `utils/datas.ts` monta as datas sempre no horário local (`deISODia`, `paraISODia`, `diasAte`), e a data de "hoje" é injetada (`RELOGIO`), para os testes poderem fixá-la. Para exibir, o pipe `date` do Angular já trata o formato `AAAA-MM-DD` como data local.

---

## Estrutura

```
src/app/
├── app.ts / .html / .css         cabeçalho, filtros, quadro, formulário, aviso de desfazer
├── app.config.ts                 pt-BR e classes CSS do Signal Forms
├── modelos.ts                    Tarefa, Coluna, Filtros, COLUNAS (com o limite)
├── dados/exemplo.ts              tarefas iniciais (prazos relativos a hoje)
├── estado/
│   ├── quadro-store.ts           o estado do quadro (signals) + localStorage
│   └── tokens.ts                 ARMAZENAMENTO e RELOGIO (injetáveis)
├── utils/
│   ├── datas.ts                  datas "AAAA-MM-DD" no horário local
│   └── quadro.ts                 mover, agrupar, filtrar, limite (funções puras)
├── pipes/prazo-pipe.ts           "Vence hoje", "Atrasada há 2 dias"
└── componentes/
    ├── barra-filtros/            busca, prioridade, só atrasadas (model + form)
    ├── coluna-quadro/            uma coluna: cdkDropList + cartões
    ├── cartao-tarefa/            um cartão: prioridade, prazo, etiquetas, ações
    ├── formulario-tarefa/        criar/editar (Signal Forms) num painel modal
    └── aviso-desfazer/           "Tarefa removida · Desfazer"
```

### Fluxo dos dados

```
                 QuadroStore (signal de tarefas + effect → localStorage)
                        │ tarefas(), porColuna(), adicionar, mover, remover...
                        ▼
App ── estado da tela: filtros, formulário aberto, tarefa em edição, aviso
 │     derivados: visiveis (filtradas e agrupadas), atrasadas, % concluído
 ├── BarraFiltros         [(filtros)] two-way (model)
 ├── ColunaQuadro × 3     recebe as tarefas visíveis; avisa mover/editar/remover
 │    └── CartaoTarefa    recebe a tarefa; avisa editar/remover/mover
 ├── FormularioTarefa     recebe a tarefa (ou null); avisa salvar/cancelar
 └── AvisoDesfazer        recebe a última removida; avisa desfazer/fechar
```

Só o store altera as tarefas. Os componentes de baixo só **mostram** e **avisam** (com `output()`), o que os deixa simples e fáceis de testar.

### Como o arrastar e soltar decide a posição

Com filtros ligados, a coluna mostra só parte das tarefas. Por isso a coluna não usa o índice do CDK direto: ela pega a lista **visível** sem o cartão arrastado e descobre **antes de qual tarefa** ele foi solto (`antesDe`). O store então move a tarefa para antes dessa (ou para o fim da coluna), com a função pura `moverTarefa()`.

---

## Problemas encontrados ao testar (e como foram resolvidos)

- **Esc não fechava o painel:** o atalho estava em `(keydown.escape)` no próprio componente, então só funcionava com o foco dentro dele. Passou a ser `(document:keydown.escape)`.
- **O jsdom não tem `<dialog>.showModal()`:** os testes rodam no jsdom, que não implementa o modal nativo. O painel virou um componente com `role="dialog"`, `aria-modal` e `cdkTrapFocus`, que prende o foco e o devolve ao botão "+ Nova tarefa" ao fechar.
- **Classes de erro nos campos:** o Signal Forms não coloca `ng-invalid` nos campos por padrão; os campos com erro não ficavam vermelhos. Resolvido com `provideSignalFormsConfig` criando a classe `campo-invalido`.
- **Celular:** arrastar começava assim que o dedo tocava o cartão, e a página não rolava. Agora o arraste por toque espera 300 ms (`cdkDragStartDelay`).

---

## Desafios para evoluir

1. **Subtarefas:** uma lista de itens marcáveis dentro de cada tarefa, com uma barra de progresso no cartão.
2. **Colunas configuráveis:** criar, renomear e reordenar colunas (arrastando os títulos com `cdkDropList` na horizontal) e definir o limite de cada uma.
3. **Importar JSON:** o inverso do "Exportar", com `<input type="file">`, validando o conteúdo antes de trocar o quadro.
4. **Atualizar à meia-noite:** hoje "hoje" é lido uma vez ao abrir. Faça os prazos se atualizarem sozinhos com um `signal` de data e um timer.
5. **Filtros na URL:** adicione o Router e guarde os filtros em query params (capítulo 7).
6. **Backend:** troque o `localStorage` por uma API (o Projeto 2 mostra como simular uma). Os componentes não precisam mudar: só o store.
