# Mini projeto: gerenciador de tarefas (CLI) em TypeScript

Um programa de linha de comando para anotar tarefas com prioridade e prazo, grava tudo num `tarefas.json`. Junta o que a [trilha de TypeScript](../README.md) ensina: unions de literais, interfaces, utility types, classes, type guards, validação de dados de fora, módulos ESM, `async`/`await` e testes.

Sem dependências de execução: só o Node 22 e a biblioteca padrão (`node:fs`, `node:util`, `node:test`).

## Rodando

```bash
cd front-end/typescript/projeto-tarefas
npm install
```

```bash
npm test
```

```bash
npm run tarefas -- adicionar Estudar generics -p alta --prazo 2026-12-10
```

## Uso (saídas reais)

```
$ npm run tarefas -- adicionar Estudar generics -p alta --prazo 2026-12-10
adicionada: [ ] #1 !!! Estudar generics  (até 2026-12-10)
$ npm run tarefas -- adicionar Fazer o projeto de TS --prazo 2026-12-20
adicionada: [ ] #2 !!  Fazer o projeto de TS  (até 2026-12-20)
$ npm run tarefas -- adicionar Ler sobre decorators -p baixa
adicionada: [ ] #3 !   Ler sobre decorators
$ npm run tarefas -- listar
[ ] #1 !!! Estudar generics  (até 2026-12-10)
[ ] #2 !!  Fazer o projeto de TS  (até 2026-12-20)
[ ] #3 !   Ler sobre decorators
$ npm run tarefas -- concluir 2
concluída: [x] #2 !!  Fazer o projeto de TS  (até 2026-12-20)
$ npm run tarefas -- listar -f atrasadas
[ ] #1 !!! Estudar generics  (até 2026-12-10)
$ npm run tarefas -- resumo
total: 3 | pendentes: 2 | concluídas: 1
pendentes por prioridade: alta 1, média 0, baixa 1
$ npm run tarefas -- concluir 9
erro: não existe tarefa com id 9
$ npm run tarefas -- adicionar x -p urgente
erro: prioridade inválida: urgente
```

## Como está organizado

| Arquivo | Papel | O que estudar nele |
|---------|-------|--------------------|
| [`src/tipos.ts`](src/tipos.ts) | os tipos do domínio | `as const` → union, `Pick` + `Partial`, classe de erro própria |
| [`src/tarefas.ts`](src/tarefas.ts) | as regras, sem entrada e saída | type guard `ehPrioridade`, `Record<Prioridade, number>`, `switch` exaustivo, relógio injetado |
| [`src/armazenamento.ts`](src/armazenamento.ts) | ler e gravar o JSON | `unknown` → validação → `Tarefa[]`, erro `ENOENT` na primeira execução |
| [`src/cli.ts`](src/cli.ts) | o terminal | `parseArgs` do Node, `switch` de comandos, códigos de saída |
| [`test/tarefas.test.ts`](test/tarefas.test.ts) | 9 testes | `node:test`, `assert/strict`, dados em memória |

Leia nessa ordem. O [capítulo 10](../10-typescript-na-pratica.md#4-organizando-um-projeto) explica por que as regras não sabem de onde vêm os dados.

## Decisões que valem a pena notar

- **`exactOptionalPropertyTypes`** está ligado no `tsconfig`: `prazo?: string` significa "pode não existir", e não "pode ser `undefined`". Por isso a tarefa é montada com `...(nova.prazo !== undefined && { prazo: nova.prazo })`, sem gravar `"prazo": undefined`.
- **O id é calculado** como o maior existente + 1, e não pelo tamanho da lista: depois de remover uma tarefa, o próximo id não repete um antigo.
- **Datas como texto ISO** (`2026-12-16`): comparar `"2026-12-10" < "2026-12-16"` como texto funciona, porque o formato vai do maior para o menor (ano, mês, dia).
- **Erro de negócio × erro inesperado:** `ErroDeTarefa` vira uma mensagem amigável e código de saída 1; qualquer outro erro é relançado e mostra a pilha completa, porque é um bug.

## Melhorias para praticar

1. Comando `editar <id> --titulo ... --prioridade ...` usando `Partial<NovaTarefa>`.
2. Etiquetas (`--tag estudo`) e filtro por etiqueta.
3. Comando `exportar` que gera um Markdown com a lista.
4. Trocar a validação manual por um schema Zod e comparar o tamanho do código.
5. Criar uma interface `Armazenamento { carregar(); salvar() }` e uma versão em memória para os testes da CLI.
