# 5. Server Actions, Route Handlers e proxy

Este capítulo é sobre **escrever** dados e sobre o "lado backend" do Next.js.

## Server Actions

Um **Server Action** é uma função `async` que roda **no servidor**, mas que um formulário (ou um botão) do navegador consegue chamar diretamente. Por baixo, o Next.js cria uma requisição `POST`.

```ts
// app/acoes/actions.ts (do app de exemplos)
"use server"; // tudo o que este arquivo exporta vira Server Action

const esquema = z.object({
  nome: z.string().trim().min(2, "Escreva pelo menos 2 letras").max(40),
  mensagem: z.string().trim().min(3, "Mensagem muito curta").max(280),
});

export async function enviarRecado(_anterior: EstadoRecado, formData: FormData): Promise<EstadoRecado> {
  const valores = {
    nome: String(formData.get("nome") ?? ""),
    mensagem: String(formData.get("mensagem") ?? ""),
  };

  const resultado = esquema.safeParse(valores);
  if (!resultado.success) {
    return { ok: false, erros: z.flattenError(resultado.error).fieldErrors, valores };
  }

  await salvarRecado(resultado.data);
  updateTag("recados"); // a lista (em cache) atualiza na hora
  return { ok: true };
}
```

Usando num formulário (Client Component, para ter o estado):

```tsx
"use client";
import { useActionState } from "react";
import { enviarRecado } from "./actions";

export function FormularioRecado() {
  const [estado, acao, enviando] = useActionState(enviarRecado, { ok: false });
  return (
    <form action={acao}>
      <input name="nome" defaultValue={estado.valores?.nome} />
      {estado.erros?.nome && <p>{estado.erros.nome[0]}</p>}
      <textarea name="mensagem" defaultValue={estado.valores?.mensagem} />
      <button disabled={enviando}>{enviando ? "Enviando…" : "Deixar recado"}</button>
    </form>
  );
}
```

É o mesmo `useActionState` do [capítulo 6 de React](../react/06-hooks-avancados-react19.md), só que agora a função roda no servidor.

### As regras de ouro

1. **Valide tudo no servidor.** Qualquer pessoa pode chamar um Server Action com um POST feito à mão, sem passar pela sua tela. O **Zod** é a ferramenta mais usada: um esquema descreve os dados e `safeParse` devolve os erros prontos.
2. **Confira a permissão dentro de cada action.** No encurtador, `excluirLink` começa com `await exigirLogin()`, mesmo que o botão só apareça no painel protegido.
3. **Erros esperados viram valor de retorno** (`{ erros: ... }`), não exceções. Exceções são para o inesperado (e vão para o `error.tsx`).
4. **Devolva o que foi digitado** quando há erro e use em `defaultValue`. O React limpa o formulário depois da action.
5. **Atualize a tela:** `updateTag`/`revalidatePath` se os dados estão em cache; `refresh()` se não estão ([capítulo 4](04-dados-cache-streaming.md)).
6. `redirect("/painel")` **lança** um "erro" especial que o Next.js entende: nada depois dele roda. Chame **depois** de gravar e revalidar.

### Formulário sem Client Component

Num Server Component, um Server Action pode ir direto no `action`. O formulário funciona **até sem JavaScript** (*progressive enhancement*):

```tsx
// app/painel/page.tsx (Projeto 2)
<form action={excluirLink}>
  <input type="hidden" name="id" value={link.id} />
  <button>Excluir</button>
</form>
```

> 💡 No terminal do `npm run dev`, cada Server Action aparece no log, com os argumentos: `└─ ƒ entrar({"erro":"Senha incorreta"}, {}) in 2ms`. Ótimo para depurar.

---

## Route Handlers (`route.ts`): sua API

Para responder a **outros sistemas** (um app de celular, um script, um webhook), use um **Route Handler**: um arquivo `route.ts` que exporta funções com os nomes dos métodos HTTP.

```ts
// app/api/links/route.ts (Projeto 2)
export async function POST(request: Request) {
  const corpo = await request.json().catch(() => null);   // JSON inválido vira null
  const resultado = esquemaNovoLink.safeParse(corpo ?? {});
  if (!resultado.success) {
    return Response.json({ erros: z.flattenError(resultado.error).fieldErrors }, { status: 400 });
  }
  const link = criarLink(resultado.data.url, resultado.data.codigo);
  return Response.json(link, { status: 201 });
}

export async function GET() {
  if (!(await estaLogada())) return Response.json({ erro: "Faça login no painel" }, { status: 401 });
  return Response.json(listarLinks());
}
```

- Usam as APIs Web padrão: `Request` e `Response` (o Next.js acrescenta `NextRequest` e `NextResponse`).
- Parâmetros de rota: `contexto.params` (também uma promessa), tipado com o helper global `RouteContext<"/api/links/[codigo]">`.
- Um `route.ts` **não pode** ficar na mesma pasta que um `page.tsx`.
- Com Cache Components, um `GET` que não lê nada da requisição é **gerado no build** (estático), como o feed RSS do blog. Para responder algo novo a cada chamada, use `await connection()` (veja `exemplos/app/api/hora/route.ts`).

### Server Action ou Route Handler?

| | Server Action | Route Handler |
|---|---|---|
| Quem chama | Formulários e botões do **seu** app | **Qualquer** cliente HTTP (outros apps, scripts, webhooks) |
| Formato | `FormData` / argumentos | Qualquer: JSON, XML, arquivos... |
| Métodos | Só POST (automático) | GET, POST, PUT, PATCH, DELETE... |
| Exemplo no Projeto 2 | Encurtar pelo formulário, excluir, login | `POST /api/links`, `GET /api/links/{codigo}` |
| Redirecionamento de link curto | — | `app/[codigo]/route.ts` (responde só um 307, sem HTML) |

O encurtador usa **as mesmas regras** (o mesmo esquema Zod e a mesma camada de dados) nos dois caminhos.

---

## `proxy.ts` (o antigo `middleware.ts`)

O `proxy.ts`, na raiz do projeto, roda **antes** de cada requisição chegar às rotas. No Next.js 16, o antigo `middleware.ts` foi renomeado para `proxy.ts`, e a função passou a se chamar `proxy`.

```ts
// proxy.ts (do app de exemplos)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/inicio") {
    return NextResponse.redirect(new URL("/", request.url));      // endereço antigo
  }
  const resposta = NextResponse.next();
  resposta.headers.set("x-exemplo-proxy", "passou-pelo-proxy");    // cabeçalho extra
  return resposta;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],     // não roda em arquivos estáticos
};
```

Bom para: redirecionamentos, reescritas de URL, cabeçalhos, testes A/B e **checagens rápidas e otimistas** de login.

Não serve para: buscar dados lentos, nem como **única** proteção de uma área logada. No encurtador, o proxy só confere se **existe** um cookie de sessão; a validação de verdade (assinatura e validade) fica em `exigirLogin()`, dentro da página e de cada action. Foi testado: com um cookie **falsificado**, o proxy deixa passar, mas a página manda para o login sem mostrar nenhum dado.

---

## Exercícios

1. Por que validar no servidor se o `<input>` já tem `required` e `type="email"`?
2. Um Server Action exclui um registro. O botão só aparece para administradores. Isso basta como segurança?
3. Seu app de celular precisa criar links no encurtador. Server Action ou Route Handler?
4. Escreva o esquema Zod para um cadastro com `email` válido, `idade` inteira de 18 a 120 e `newsletter` opcional (booleano).
5. Para que serve o `matcher` no `proxy.ts`?

<details>
<summary>Ver respostas</summary>

1. Porque a validação do navegador pode ser desligada ou contornada (é só fazer o POST à mão). O servidor é o único lugar confiável.
2. Não. Qualquer pessoa pode chamar o Server Action diretamente. É preciso conferir a permissão dentro da própria action (ex.: `await exigirLogin()`).
3. Route Handler (por exemplo, `POST /api/links` recebendo JSON): Server Actions são feitos para os formulários do próprio app.
4. ```ts
   const esquema = z.object({
     email: z.email("E-mail inválido"),
     idade: z.coerce.number().int().min(18).max(120),
     newsletter: z.boolean().optional(),
   });
   ```
5. Para dizer em quais caminhos o proxy roda. Sem ele, roda em **toda** requisição, inclusive arquivos estáticos e imagens, o que deixa tudo mais lento e pode bloquear CSS e JavaScript por engano.

</details>

---

⬅️ Anterior: [4. Dados, cache e streaming](04-dados-cache-streaming.md) · ➡️ Próximo: [6. SEO, metadados, imagens e fontes](06-seo-metadados-imagens-fontes.md)
