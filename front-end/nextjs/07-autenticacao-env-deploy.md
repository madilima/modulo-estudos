# 7. Autenticação, variáveis de ambiente, testes e deploy

## Variáveis de ambiente

```bash
# .env.local  (NUNCA vai para o Git)
ADMIN_SENHA=...
SEGREDO_SESSAO=...
NEXT_PUBLIC_SITE_URL=https://meusite.com
```

| Arquivo | Uso |
|---|---|
| `.env` | Valores padrão |
| `.env.local` | Seus valores locais e segredos (ignorado pelo Git) |
| `.env.development` / `.env.production` | Valores por ambiente |
| `.env.example` | **Modelo** sem segredos, que vai para o Git e mostra quais variáveis existem |

| Prefixo | Onde fica disponível |
|---|---|
| (nenhum) | **Só no servidor**: Server Components, Server Actions, Route Handlers, `proxy.ts` |
| `NEXT_PUBLIC_` | Servidor **e navegador** (é colado no JavaScript no build): **nunca** use para segredos |

> ⚠️ O `.gitignore` do `create-next-app` ignora `.env*`, o que inclui o `.env.example`. O Projeto 2 acrescentou a linha `!.env.example` para que o modelo vá para o Git.

---

## Autenticação

A regra mais importante:

> **Não invente o seu sistema de login para um produto de verdade.** Use uma biblioteca (Auth.js, Better Auth, Clerk, Supabase Auth...) que já resolve senhas, sessões, login social, recuperação de senha e os ataques conhecidos.

Dito isso, entender as peças é essencial. O [Projeto 2](../../projetos/prontos/nextjs-encurtador/README.md) tem um login **mínimo e didático** (uma senha de administradora):

### 1) Cookie de sessão assinado

```ts
// lib/token.ts: "validade.assinatura"
export function criarToken(segredo: string, agora = Date.now()) {
  const validade = String(agora + DURACAO_SESSAO_MS);
  return `${validade}.${assinar(validade, segredo)}`; // HMAC SHA-256
}
```

Quem alterar a validade no cookie invalida a assinatura, porque só o servidor conhece o segredo.

```ts
// lib/sessao.ts
(await cookies()).set("sessao", criarToken(segredo()), {
  httpOnly: true,                                    // o JavaScript do navegador não lê
  secure: process.env.NODE_ENV === "production",     // só por HTTPS
  sameSite: "lax",                                   // não vai em requisições de outros sites
  path: "/",
  maxAge: 8 * 60 * 60,                               // 8 horas
});
```

No teste no navegador, `document.cookie` **não** mostrava o cookie `sessao`: é o efeito do `httpOnly`.

### 2) Verificar em camadas

| Camada | O que faz | Por quê |
|---|---|---|
| `proxy.ts` | Sem cookie → redireciona para `/entrar` | Rápido, evita renderizar à toa. **Otimista**: não confere a assinatura |
| Página (`exigirLogin()`) | Confere assinatura e validade; senão, `redirect("/entrar")` | A proteção de verdade para **ler** dados |
| Cada Server Action | `await exigirLogin()` no começo | Actions podem ser chamadas diretamente, sem passar pela página |
| Route Handler | `if (!(await estaLogada())) return 401` | O mesmo para a API |

### 3) Outros cuidados que o projeto aplica

- Comparar senha e assinatura com `timingSafeEqual` (tempo constante: não "vaza" quantos caracteres batem).
- Atrasar a resposta de senha errada (dificulta tentar milhares de senhas).
- `robots: { index: false }` no login e no painel.
- Segredo com pelo menos 32 caracteres, gerado aleatoriamente.

---

## Testes

O Next.js não vem com uma ferramenta de testes. Combinação comum:

| Tipo | Ferramenta | No material |
|---|---|---|
| Funções puras (validação, cálculos, camada de dados) | **Vitest** | Blog: frontmatter e posts (8 testes). Encurtador: validação, token e banco em memória (14 testes) |
| Componentes React | Vitest + Testing Library | No [material de React](../react/08-testes-qualidade-deploy.md) |
| Fluxo completo no navegador (E2E) | **Playwright** ou Cypress | Desafio dos projetos |

Duas técnicas usadas nos testes:

```ts
// 1) "server-only" só existe dentro do Next.js: no teste, vira um módulo vazio
vi.mock("server-only", () => ({}));

// 2) Banco descartável: o lib/db.ts lê ENCURTADOR_DB e abre o SQLite em memória
process.env.ENCURTADOR_DB = ":memory:";
```

> ⚠️ Ao instalar o Vitest 5 num projeto criado pelo `create-next-app`, o `npm install` falhou com um conflito de versões: o template usa os tipos do **Node 20** (`@types/node@20`) e o Vitest pede os do **Node 22**. Como o Node instalado é o 22, a solução foi `npm install -D @types/node@22 vitest@5`.

---

## Build e deploy

```bash
npm run build   # gera .next/ e valida o projeto
npm start       # roda em produção (porta 3000)
```

### Onde publicar

| Opção | Como | Bom para |
|---|---|---|
| **Vercel** | Conectar o repositório do GitHub; cada push vira um deploy | O caminho mais simples (a Vercel é a criadora do Next.js) |
| **Servidor Node** (VPS, Railway, Render, Fly.io) | `npm run build && npm start` | Controle total; apps com banco local |
| **Docker** | `output: "standalone"` no `next.config.ts` gera um servidor enxuto em `.next/standalone` | Kubernetes, nuvens com contêiner |
| **Exportação estática** | `output: "export"` gera só HTML/CSS/JS em `out/` | Sites 100% estáticos (sem Server Actions, sem `cookies()`) |
| Outras plataformas (Netlify, Cloudflare...) | Adaptadores de build | Quem já usa essas plataformas |

### ⚠️ Banco em arquivo + plataforma serverless = dados perdidos

O encurtador grava num arquivo SQLite (`dados/encurtador.db`). Em plataformas **serverless** (como a Vercel), o sistema de arquivos é temporário e cada requisição pode cair numa máquina diferente: **os links sumiriam**. Para publicar o Projeto 2:
- num **servidor Node com disco persistente** (VPS, Railway/Render com volume), funciona como está; ou
- troque o SQLite por um banco gerenciado (Postgres na Neon/Supabase, Turso, que é um SQLite na nuvem...). Como todo acesso ao banco está em `lib/links.ts`, **só esse arquivo** muda.

### Checklist de produção

- [ ] `npm run build` sem erros nem avisos
- [ ] Variáveis de ambiente configuradas na plataforma (nunca no código)
- [ ] `NEXT_PUBLIC_SITE_URL` com o domínio real (metadados, sitemap, RSS)
- [ ] Segredos fortes e diferentes dos de desenvolvimento
- [ ] Banco persistente
- [ ] Páginas de erro (`error.tsx`, `not-found.tsx`) amigáveis
- [ ] Monitoramento de erros (o `digest` do `error.tsx` ajuda a achar o erro nos logs)

---

## Exercícios

1. Por que `NEXT_PUBLIC_API_KEY=abc123` é um problema?
2. O proxy do encurtador redireciona quem não tem cookie. Por que a página do painel ainda chama `exigirLogin()`?
3. O que fazem as opções `httpOnly`, `secure` e `sameSite` de um cookie?
4. Você publicou o encurtador na Vercel e, no dia seguinte, os links criados sumiram. Por quê?
5. Quando usar `output: "export"`?

<details>
<summary>Ver respostas</summary>

1. Variáveis com `NEXT_PUBLIC_` são coladas no JavaScript enviado ao navegador: qualquer pessoa consegue ler a chave.
2. Porque o proxy só verifica se o cookie **existe**, não se ele é válido (assinatura e validade). Um cookie inventado passaria. A checagem real fica na página e em cada action.
3. `httpOnly`: o JavaScript da página não consegue ler o cookie (protege contra roubo por XSS). `secure`: o cookie só trafega por HTTPS. `sameSite: "lax"`: o cookie não é enviado em requisições originadas de outros sites (protege contra CSRF).
4. Porque o SQLite grava num arquivo local, e em plataformas serverless o disco é temporário e não é compartilhado entre as máquinas. É preciso um banco externo ou um servidor com disco persistente.
5. Quando o site é 100% estático (blog, documentação, portfólio) e vai ser hospedado num servidor de arquivos simples. Não funciona com Server Actions, `cookies()` ou dados por requisição.

</details>

---

⬅️ Anterior: [6. SEO, metadados, imagens e fontes](06-seo-metadados-imagens-fontes.md) · ➡️ Próximo: [8. Glossário, entrevista e próximos passos](08-glossario-e-entrevista.md)
