# 1. O que é TypeScript

**Resposta direta:** TypeScript é JavaScript com **tipos**. Você escreve `.ts`, o compilador (`tsc`) confere se os tipos batem e gera `.js` comum. Os tipos **somem** na compilação: no navegador ou no Node, roda JavaScript puro.

```ts
function dobrar(numero: number): number {
  return numero * 2;
}

dobrar(21); // ✅ 42
dobrar("21"); // ❌ Argument of type 'string' is not assignable to parameter of type 'number'.
```

Em JavaScript, `dobrar("21")` roda e devolve `42` (o `*` converte o texto), mas `"21" + 1` daria `"211"`. Esse tipo de surpresa só aparece rodando, às vezes em produção. O TypeScript aponta o problema **antes**, no editor.

## Um pouco de história

- **2012**: a Microsoft lança o TypeScript, liderado por Anders Hejlsberg (o mesmo criador do C#).
- **2016**: o Angular 2 adota TypeScript como linguagem padrão.
- **Hoje**: é o padrão de fato em projetos JavaScript sérios. React, Next.js, Angular, Vue, Node.js, Deno e Bun trabalham com TypeScript de primeira. A maioria das vagas de front-end pede TS.
- **2025–2026**: o compilador foi reescrito em Go (o "TypeScript nativo", versão 7) para ficar cerca de 10 vezes mais rápido. A linguagem é a mesma; muda só a velocidade da ferramenta.

## O que o TypeScript faz

| Faz | Exemplo |
|-----|---------|
| Pega erro de digitação | `usuario.nmoe` → `Property 'nmoe' does not exist` |
| Pega chamada com argumento errado | `dobrar("21")` |
| Pega o esquecido `undefined` | `lista.find(...)` pode não achar nada |
| Dá autocompletar de verdade | o editor sabe quais campos um objeto tem |
| Documenta o código | a assinatura `(id: number) => Promise<Usuario>` diz o que a função faz |
| Torna refatorar seguro | renomeou um campo? O compilador lista cada lugar que quebrou |

## O que o TypeScript **não** faz

⚠️ Esta é a parte que mais confunde quem está começando:

1. **Não valida dados em tempo de execução.** Se uma API devolver `{ "idade": "vinte" }` e você disse que `idade` é `number`, o TypeScript acredita em você. Dados que vêm de fora precisam ser conferidos com código (capítulo 10).
2. **Não deixa o código mais rápido.** O JavaScript gerado é praticamente o que você escreveu, sem os tipos.
3. **Não muda o comportamento do JavaScript.** `0.1 + 0.2` continua sendo `0.30000000000000004`.
4. **Não impede tudo.** `any`, `as` e `!` desligam a checagem. Use pouco e com motivo.

## Tipagem estática, gradual e estrutural

- **Estática:** os tipos são conferidos antes de rodar (em Java também; em Python e JavaScript, não).
- **Gradual:** dá para adotar aos poucos. Um projeto JS pode renomear um arquivo para `.ts` por vez.
- **Estrutural:** o que importa é a **forma** do objeto, não o nome da classe. Se uma função pede `{ nome: string }`, qualquer objeto com `nome` texto serve. Em Java, que é **nominal**, o objeto precisaria ser daquela classe.

```ts
interface ComNome {
  nome: string;
}

function cumprimentar(alguem: ComNome) {
  return `Oi, ${alguem.nome}`;
}

const cachorro = { nome: "Rex", raca: "vira-lata" };
cumprimentar(cachorro); // ✅ tem nome: string, então serve
```

## TypeScript × outras linguagens

| | JavaScript | TypeScript | Java |
|--|-----------|-----------|------|
| Tipos conferidos | rodando | compilando | compilando |
| Tipagem | dinâmica | estática, estrutural | estática, nominal |
| Precisa compilar | não | sim (ou um runtime que remove os tipos) | sim |
| Tipos existem rodando | — | não | sim |
| Onde roda | navegador, Node | onde JS roda | JVM |

## Onde usar (e onde não)

✅ Use em: qualquer projeto que vai durar mais de uma semana, ter mais de uma pessoa ou crescer. Aplicações React/Angular/Next, APIs em Node, bibliotecas.

⚠️ Pode ser exagero em: um script de 20 linhas que roda uma vez, um protótipo jogável que vai para o lixo amanhã. Mesmo nesses casos, o editor já usa o TypeScript por baixo para dar dicas em arquivos `.js`.

## Resumo

- TypeScript = JavaScript + tipos conferidos **antes** de rodar.
- Os tipos somem na compilação; nada é validado em tempo de execução.
- A tipagem é **estrutural**: vale a forma, não o nome.
- Próximo capítulo: instalar, compilar e configurar.
