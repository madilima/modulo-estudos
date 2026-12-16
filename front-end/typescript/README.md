# TypeScript: do básico ao intermediário

Material de estudo de TypeScript com teoria, exemplos que compilam e rodam, as mensagens de erro do compilador traduzidas e um **mini projeto** de linha de comando com testes: um gerenciador de tarefas que grava em JSON.

Versões usadas: **TypeScript 6.0** e **Node.js 22**. Todos os exemplos compilam com `strict` ligado (e com `noUncheckedIndexedAccess`, que pega ainda mais erros). As saídas mostradas nos textos são as **saídas reais**. O projeto tem 9 testes, todos passando.

> Pré-requisito: JavaScript. TypeScript **é** JavaScript com tipos; tudo o que você sabe de JS continua valendo. Se precisar revisar, o [resumo de JavaScript](../javascript/resumo.md) responde as dúvidas mais comuns.

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é TypeScript, o que ele faz e o que **não** faz, onde é usado | [01-o-que-e-typescript.md](01-o-que-e-typescript.md) |
| 2 | Instalação, `tsc`, `tsconfig.json` explicado, rodar TS no Node, editor | [02-ambiente-e-tsconfig.md](02-ambiente-e-tsconfig.md) |
| 3 | Tipos primitivos, inferência, arrays, tuplas, `any` × `unknown`, `null`/`undefined`, literais | [03-tipos-basicos.md](03-tipos-basicos.md) |
| 4 | Funções: parâmetros, opcionais, padrão, rest, `void`, `never`, callbacks, sobrecarga | [04-funcoes.md](04-funcoes.md) |
| 5 | Objetos: `interface` × `type`, opcionais, `readonly`, extensão, `Record`, tipagem estrutural, `as const` | [05-objetos-interfaces-e-types.md](05-objetos-interfaces-e-types.md) |
| 6 | **Unions e narrowing**: `typeof`, `in`, `instanceof`, unions discriminadas, `never`, type guards | [06-unions-e-narrowing.md](06-unions-e-narrowing.md) |
| 7 | **Generics**: funções, restrições com `extends`, `keyof`, tipos e classes genéricas | [07-generics.md](07-generics.md) |
| 8 | Classes, modificadores de acesso, `abstract`, `implements`, enums, módulos `import`/`export` | [08-classes-enums-e-modulos.md](08-classes-enums-e-modulos.md) |
| 9 | Tipos avançados: `keyof`, `typeof`, indexed access, mapped, conditional, template literal, `satisfies`, utility types | [09-tipos-avancados.md](09-tipos-avancados.md) |
| 10 | TypeScript na prática: dados de fora (JSON, API), DOM, `async`, organização de projeto | [10-typescript-na-pratica.md](10-typescript-na-pratica.md) |
| 11 | 🧰 Coisas úteis: erros do compilador traduzidos, pegadinhas, glossário e perguntas de entrevista | [11-coisas-uteis-e-entrevista.md](11-coisas-uteis-e-entrevista.md) |
| 📄 | Resumo: `map`, `filter`, `reduce` e utility types | [typescript-resumo.md](typescript-resumo.md) |
| 🛠️ | **Mini projeto: gerenciador de tarefas (CLI)** | [projeto-tarefas/](projeto-tarefas/README.md) |
| 🏋️ | Exercícios: biblioteca virtual | [type-project/](type-project/) |

Legenda: ✅ certo · ❌ errado · ⚠️ cuidado · 💡 dica.

---

## Preparando o ambiente

Você precisa do **Node.js 22** ou mais novo:

```bash
node -v
```

Os exemplos ficam em [`exemplos/`](exemplos/). Para compilar todos e rodar um deles:

```bash
cd front-end/typescript/exemplos
./rodar.sh ex01-tipos-basicos
```

Para rodar todos em sequência:

```bash
./rodar.sh todos
```

| Arquivo | Capítulo |
|---------|----------|
| `ex01-tipos-basicos.ts` | 3 |
| `ex02-funcoes.ts` | 4 |
| `ex03-objetos.ts` | 5 |
| `ex04-unions-narrowing.ts` | 6 |
| `ex05-generics.ts` | 7 |
| `ex06-classes.ts` | 8 |
| `ex07-tipos-avancados.ts` | 9 |
| `ex08-dados-de-fora.ts` | 10 |

## Como estudar

1. Leia o capítulo e rode o exemplo dele.
2. **Quebre o exemplo de propósito**: tire uma anotação, troque um tipo, apague um `if`. Ver o erro do compilador ensina mais do que ver o código funcionando.
3. Passe o mouse sobre as variáveis no VS Code: o editor mostra o tipo que o TypeScript deduziu.
4. Ao terminar o capítulo 10, faça o [mini projeto](projeto-tarefas/README.md) sem olhar a solução, usando o README como enunciado.
