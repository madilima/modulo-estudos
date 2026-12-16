# 2. Ambiente, `tsc` e `tsconfig.json`

**Resposta direta:** instale o TypeScript como dependência de desenvolvimento do projeto (`npm install -D typescript`), crie um `tsconfig.json` com `strict: true` e compile com `npx tsc`. Para só conferir os tipos sem gerar arquivos: `npx tsc --noEmit`.

## Criando um projeto do zero

```bash
mkdir meu-projeto-ts
cd meu-projeto-ts
npm init -y
npm install -D typescript @types/node
npx tsc --init
```

- `typescript` traz o compilador `tsc`.
- `@types/node` traz os **tipos** do Node (`process`, `fs`, `Buffer`…). Pacotes `@types/*` só contêm declarações de tipo, nenhum código.
- `tsc --init` cria um `tsconfig.json` com tudo comentado.

💡 Instale por projeto, não global (`npm i -g`): cada projeto fixa a sua versão no `package.json`, e quem clonar o repositório usa a mesma.

## Primeiro programa

`src/ola.ts`:

```ts
const nome: string = "Maria";
console.log(`Olá, ${nome}!`);
```

```bash
npx tsc
node dist/ola.js
```

```
Olá, Maria!
```

## O `tsconfig.json` que vale a pena usar

Este é o usado nos exemplos e no projeto deste material:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "outDir": "dist",
    "rootDir": ".",
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

| Opção | O que faz |
|-------|-----------|
| `target` | Para qual versão de JavaScript gerar. `ES2022` roda em qualquer Node ou navegador atual. |
| `module` / `moduleResolution` | Como `import`/`export` funcionam. `NodeNext` segue as regras do Node (ESM com `"type": "module"` no `package.json`). Em projeto com Vite, Next ou Angular, use `"Bundler"`. |
| `strict` | Liga o pacote de checagens rigorosas. **Sempre ligado** em projeto novo. |
| `noUncheckedIndexedAccess` | `lista[0]` passa a ser `T \| undefined`. Pega o clássico "índice que não existe". |
| `outDir` / `rootDir` | Onde fica o `.js` gerado e de onde partem os `.ts`. |
| `skipLibCheck` | Não confere os `.d.ts` das bibliotecas (compila mais rápido). |
| `include` | Quais arquivos fazem parte do projeto. |

O que o `strict` liga, entre outras:

- `strictNullChecks`: `null` e `undefined` deixam de caber em qualquer tipo. É a checagem que mais evita bugs.
- `noImplicitAny`: parâmetro sem tipo e sem como deduzir vira erro, em vez de `any` silencioso.
- `strictPropertyInitialization`: campo de classe precisa ser inicializado.

## Import com `.js` no Node

⚠️ Com `module: "NodeNext"`, os imports relativos levam a extensão **`.js`**, mesmo o arquivo sendo `.ts`:

```ts
import { ListaDeTarefas } from "./tarefas.js"; // ✅ aponta para o arquivo que vai existir depois de compilar
import { ListaDeTarefas } from "./tarefas"; // ❌ Relative import paths need explicit file extensions...
```

Parece estranho, mas faz sentido: o `import` é copiado como está para o `.js`, e o Node exige a extensão. Com bundler (Vite, Next, Angular) a extensão é opcional.

## Rodar TypeScript sem compilar antes

| Jeito | Comando | Observação |
|-------|---------|------------|
| Node 22.18+ e 23.6+ | `node arquivo.ts` | Só **remove** os tipos; não confere nada. Não aceita `enum` nem parameter properties. |
| `tsx` | `npx tsx arquivo.ts` | Rápido, aceita tudo, ótimo para scripts. Também não confere tipos. |
| Deno / Bun | `deno run arquivo.ts` | Rodam `.ts` direto. |
| `tsc` + `node` | `npx tsc && node dist/arquivo.js` | O caminho clássico; confere e gera. |

💡 Na prática: use `tsx` ou o Node para rodar durante o desenvolvimento e `tsc --noEmit` (no editor, no `npm test` e no CI) para conferir os tipos.

## Editor

O VS Code já vem com TypeScript embutido. O que vale configurar:

- **Passe o mouse** em qualquer variável para ver o tipo deduzido.
- `F12` vai para a definição; `F2` renomeia em todos os arquivos.
- `Ctrl + .` (ou `Cmd + .`) oferece correções rápidas: adicionar import, implementar interface, declarar propriedade.
- Comando **TypeScript: Restart TS Server** resolve quando o editor "não enxerga" um tipo novo.

## Scripts no `package.json`

```json
{
  "type": "module",
  "scripts": {
    "build": "tsc",
    "verificar": "tsc --noEmit",
    "dev": "tsx watch src/main.ts",
    "test": "tsc && node --test \"dist/test/**/*.test.js\""
  }
}
```

## Resumo

- `npm install -D typescript`, `npx tsc --init`, `strict: true`.
- `tsc` confere **e** gera `.js`; `tsc --noEmit` só confere.
- No Node com ESM, o import relativo leva `.js`.
- Para rodar rápido: `tsx` ou `node arquivo.ts`; para garantir os tipos: `tsc`.
