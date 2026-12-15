# Mini Projeto 2: Encurtador de links (Encurta)

Uma aplicação **full-stack** num projeto só: encurte links (com apelido opcional), compartilhe o endereço curto, e acompanhe os cliques num painel protegido por senha. Também tem uma **API JSON** para outros sistemas criarem links.

Banco de dados: **SQLite** pelo módulo `node:sqlite`, que já vem no Node.js (nada para instalar).

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| **Server Actions** com validação **Zod** e `useActionState` | `app/actions.ts`, `app/formulario-encurtar.tsx` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md) |
| Camada de acesso a dados (DAL) com SQL parametrizado | `lib/links.ts`, `lib/db.ts` | [4](../../../front-end/nextjs/04-dados-cache-streaming.md) |
| `connection()`: dados atualizados a cada acesso | `app/page.tsx`, `lib/sessao.ts` | [4](../../../front-end/nextjs/04-dados-cache-streaming.md) |
| `refresh()` depois de gravar | `app/actions.ts` | [4](../../../front-end/nextjs/04-dados-cache-streaming.md) |
| **Route Handler** que só redireciona (307) e conta o clique | `app/[codigo]/route.ts` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md) |
| **API REST** (POST/GET, 201/400/401/404/409) | `app/api/links/` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md) |
| Login com **cookie assinado** (HMAC), `httpOnly`, `sameSite` | `lib/token.ts`, `lib/sessao.ts` | [7](../../../front-end/nextjs/07-autenticacao-env-deploy.md) |
| **`proxy.ts`** como checagem otimista + verificação real na página e nas actions | `proxy.ts`, `app/painel/page.tsx` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md), [7](../../../front-end/nextjs/07-autenticacao-env-deploy.md) |
| Variáveis de ambiente (`.env.local` x `.env.example`) | raiz | [7](../../../front-end/nextjs/07-autenticacao-env-deploy.md) |
| Formulário com Server Action sem JavaScript (excluir) | `app/painel/page.tsx` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md) |
| `error.tsx`, página de "não encontrado", `robots: noindex` | `app/` | [2](../../../front-end/nextjs/02-projeto-e-rotas.md), [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| Testes com banco em memória | `lib/encurtador.test.ts` | [7](../../../front-end/nextjs/07-autenticacao-env-deploy.md) |

## Como rodar

```bash
npm install
```

Crie o arquivo de configuração a partir do modelo e troque os valores:

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

O banco é criado sozinho em `dados/encurtador.db` (fora do Git). Para apagar tudo e recomeçar, é só remover esse arquivo.

```bash
npm test
```

> O Node mostra *"ExperimentalWarning: SQLite is an experimental feature"* no terminal. É só um aviso: o `node:sqlite` ainda está marcado como experimental, mas funciona. Num projeto de produção, avalie `better-sqlite3`, Turso ou Postgres.

### Usando a API

Criar um link:

```bash
curl -X POST localhost:3000/api/links -H "Content-Type: application/json" -d '{"url":"https://github.com","codigo":"github"}'
```

Ver as estatísticas públicas de um link:

```bash
curl localhost:3000/api/links/github
```

| Rota | Método | Respostas |
|---|---|---|
| `/{codigo}` | GET | **307** para o destino (conta o clique) ou para `/nao-encontrado` |
| `/api/links` | POST | **201** criado · **400** dados inválidos · **409** apelido em uso |
| `/api/links` | GET | **200** lista (só logada) · **401** sem login |
| `/api/links/{codigo}` | GET | **200** estatísticas · **404** não existe |

---

## Regras

| Regra | Onde |
|---|---|
| Só endereços `http://` ou `https://` (recusa `javascript:alert(1)`, `ftp://`...) | `lib/validacao.ts` |
| Apelido: 3 a 30 caracteres, letras sem acento, números e hífen | `lib/validacao.ts` |
| Apelidos reservados (`painel`, `api`, `entrar`...) são recusados | `lib/validacao.ts` |
| Apelido único, **sem diferenciar maiúsculas** (`GitHub` = `github`) | `COLLATE NOCASE` no banco |
| Código sorteado: 6 caracteres, sem letras confusas (0/O, 1/l/I) | `gerarCodigo()` |
| Redirecionamento **307** (temporário): o navegador não guarda, então todo clique é contado | `app/[codigo]/route.ts` |
| Sessão de 8 horas, cookie `httpOnly` e `sameSite=lax` | `lib/sessao.ts` |

---

## Como foi verificado

Além dos 14 testes automáticos, no navegador e no terminal:

- endereço incompleto → mensagem do Zod; endereço válido com apelido → link criado e contador atualizado;
- `/cache-next` e `/CACHE-NEXT` → 307 para o destino, cliques contados (`/api/links/cache-next` mostrou 2);
- código inexistente → 307 para `/nao-encontrado`;
- API: 201 ao criar, 409 com apelido repetido (outra caixa), 400 com JSON inválido, 401 na listagem sem login;
- `/painel` sem login → o `proxy.ts` redireciona para `/entrar`;
- **cookie falsificado** → o proxy deixa passar (só confere se existe), mas a página verifica a assinatura e manda para o login **sem mostrar nenhum link**;
- senha errada → "Senha incorreta"; senha certa → painel com os links; o cookie **não** aparece em `document.cookie` (httpOnly);
- excluir e sair funcionando.

### Problemas encontrados (e como foram resolvidos)

1. **O contador da página inicial não atualizava** depois de criar um link. Os dados não usam cache, mas um Server Action não renderiza a página de novo sozinho: faltava `refresh()`.
2. **"Encountered the unstable value Date.now() while prerendering"** no painel. A checagem do token usa a hora atual, e o Next.js 16.4 pré-renderiza a casca do painel junto com o cookie (para navegação instantânea). Solução: `await connection()` antes da checagem.
3. **Mensagem do Zod em inglês** quando o campo `url` não vinha no JSON. Solução: mensagem própria em `z.string({ error: ... })`.

---

## Estrutura

```
projeto-2-encurtador/
├── .env.example                 modelo das variáveis (vai para o Git)
├── .env.local                   seus valores (NÃO vai para o Git)
├── proxy.ts                     checagem otimista do /painel
├── dados/encurtador.db          banco (criado sozinho, fora do Git)
├── lib/
│   ├── db.ts                    conexão SQLite + criação da tabela
│   ├── links.ts                 camada de dados (criar, buscar, clique, listar, remover)
│   ├── validacao.ts             esquemas Zod + gerador de código
│   ├── token.ts                 token de sessão assinado (funções puras)
│   ├── sessao.ts                cookies, login, exigirLogin()
│   └── encurtador.test.ts       testes
└── app/
    ├── page.tsx                 início (formulário + números)
    ├── formulario-encurtar.tsx  Client Component (useActionState, copiar)
    ├── actions.ts               Server Actions: encurtar, excluir, entrar, sair
    ├── [codigo]/route.ts        o redirecionamento
    ├── api/links/route.ts       POST e GET
    ├── api/links/[codigo]/route.ts
    ├── painel/page.tsx          lista protegida
    ├── entrar/                  login
    ├── nao-encontrado/page.tsx
    └── error.tsx
```

---

## Publicando

⚠️ O banco é um **arquivo**. Em plataformas serverless (como a Vercel), o disco é temporário e os links sumiriam. Opções:
- um **servidor Node com disco persistente** (VPS, Railway ou Render com volume): funciona como está;
- trocar o SQLite por um banco gerenciado (Turso, Neon/Supabase com Postgres). Só o `lib/links.ts` e o `lib/db.ts` mudam.

Configure `ADMIN_SENHA` e `SEGREDO_SESSAO` na plataforma, com valores diferentes dos de desenvolvimento.

---

## Desafios para evoluir

1. **QR Code** de cada link no painel (biblioteca `qrcode`).
2. **Validade:** links que expiram numa data escolhida (coluna `expira_em`, checada no redirecionamento).
3. **Histórico de cliques por dia:** uma tabela `cliques (link_id, data)` e um gráfico no painel.
4. **Limite de criação por IP** (*rate limiting*) na action e na API.
5. **Vários usuários:** troque a senha única por Auth.js ou Better Auth, e cada pessoa vê só os próprios links.
6. **Testes ponta a ponta** com Playwright: criar link, clicar, conferir o contador.
7. **Postgres:** migre o `lib/links.ts` para um banco gerenciado e publique na Vercel.
