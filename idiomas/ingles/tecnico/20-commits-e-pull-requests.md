# Commits, Pull Requests e Code Review

Mensagens de commit no imperativo, descrição de pull request e como comentar e responder num code review com educação.

## 1. Mensagens de commit

A convenção mais comum em inglês é o **imperativo** — a mensagem completa a frase *"If applied, this commit will..."*:

| ✅ Imperativo | ❌ Evite |
|---|---|
| *Add login page* | *Added login page* / *Adding login page* |
| *Fix null check in user service* | *Fixed bug* / *fixes* |
| *Remove unused imports* | *Removing some stuff* |
| *Update README with setup steps* | *README updated* |

Regras práticas:
- Título curto (até ~50 caracteres), **maiúscula** no início, **sem ponto** final.
- Diga **o quê**; no corpo, explique o **porquê**.
- Verbos mais usados: ***Add, Fix, Remove, Update, Refactor, Rename, Move, Improve, Bump*** (subir versão de dependência)***, Revert, Merge, Document, Handle, Prevent, Allow, Support***.

### Conventional Commits (padrão comum em projetos)

```
feat: add password reset flow
fix(api): handle empty response from payment service
docs: explain how to run tests locally
refactor: extract validation into a helper
test: cover edge case for negative amounts
chore: bump axios to 1.7.2
```

| Prefixo | Significa |
|---|---|
| `feat` | nova funcionalidade |
| `fix` | correção de bug |
| `docs` | documentação |
| `refactor` | mudança interna sem alterar comportamento |
| `test` | testes |
| `chore` | manutenção (dependências, build, configs) |
| `perf` / `style` | desempenho / formatação |

## 2. Pull requests (PRs)

Uma descrição de PR costuma ter:

```markdown
## What
Adds a retry mechanism to the payment client.

## Why
Payments were failing intermittently when the provider timed out (#123).

## How
- Wrap the request in a retry with exponential backoff (max 3 attempts)
- Log each failed attempt

## How to test
1. Run `npm test`
2. Set `PAYMENT_TIMEOUT=1` and try a checkout

## Notes
This doesn't cover refunds yet — I'll open a follow-up PR.
```

Frases úteis:
- *This PR **adds / fixes / removes**...*
- ***Closes** #42.* / ***Fixes** #42.* (fecha a issue automaticamente no GitHub)
- ***Depends on** #40.* / ***Follow-up to** #38.*
- ***Out of scope:** migrating old data.*
- *I'm not sure about X — **any thoughts?***
- ***Screenshots** below.* / ***Before / After***

## 3. Code review

### Comentando no código de alguém

Seja **gentil e claro**: sugira, pergunte, explique o motivo.

| Em vez de (soa rude) | Prefira |
|---|---|
| *This is wrong.* | *I think this **might** break when `user` is null. **What do you think?*** |
| *Change this.* | ***Could we** extract this into a function? **It would** make it easier to test.* |
| *Why did you do this?* | ***Just curious**: why did you choose a loop here instead of `map`?* |
| *Use const.* | ***Nit:** this could be a `const`.* |

Vocabulário de review:
| | |
|---|---|
| **LGTM** | *Looks good to me* — aprovado |
| **nit** / **nitpick** | detalhe pequeno, opcional |
| **suggestion** | sugestão (no GitHub, dá para aplicar com um clique) |
| **blocking** / **non-blocking** | impede o merge / não impede |
| **PTAL** | *Please take another look* — revise de novo |
| **WIP** | *Work in progress* — ainda não está pronto |
| **TL;DR** | *Too long; didn't read* — resumo |
| **IMO / IMHO** | *In my (humble) opinion* — na minha opinião |
| **FYI** | *For your information* — só para saber |
| **AFAIK** | *As far as I know* — até onde sei |
| **ship it! 🚀** | pode subir |

### Respondendo a comentários

- ***Good catch!** Fixed in 3f2a1c.* (Bem observado! Corrigido em...)
- ***Done.*** / ***Addressed.*** / ***Updated.***
- ***Fair point.** I'll change it.*
- *I'd rather keep it as is, **because**... — **happy to change** if you feel strongly.*
- ***Let's discuss** this in a follow-up.*
- *Thanks for the review!*

## 4. Git em inglês: o que os comandos dizem

| Comando / termo | Significa |
|---|---|
| *to commit / to push / to pull* | gravar / enviar / puxar |
| *to merge / to rebase* | mesclar / reaplicar commits sobre outra base |
| *to stash* | guardar alterações temporariamente |
| *to cherry-pick* | pegar um commit específico |
| *merge conflict* | conflito de merge |
| *working tree / staging area* | área de trabalho / área de preparo |
| *upstream / remote / origin* | repositório de origem / remoto |
| *ahead / behind* | à frente / atrás (em commits) |
| *Your branch is up to date with 'origin/main'.* | Sua branch está igual à remota. |
| *nothing to commit, working tree clean* | nada para gravar, sem alterações |

## 5. Exercícios

### A. Reescreva no imperativo

1. Fixed the typo in the header.
2. Adding tests for the parser.
3. The README was updated.
4. I removed the old endpoint.

### B. Associe o prefixo (*feat, fix, docs, refactor, chore*)

1. Atualizar a versão do TypeScript.
2. Criar a tela de perfil.
3. Corrigir o cálculo do frete.
4. Explicar as variáveis de ambiente no README.
5. Separar uma função grande em três menores.

### C. Reescreva de forma gentil

1. This is too slow.
2. Rename this variable.

### D. O que significam?

1. LGTM
2. nit
3. PTAL
4. Good catch!

<details>
<summary>Ver respostas</summary>

**A.**
1. Fix typo in header
2. Add tests for parser
3. Update README
4. Remove old endpoint

**B.**
1. chore
2. feat
3. fix
4. docs
5. refactor

**C.** (sugestões)
1. *This might be slow for large lists. Could we use a `Set` here?*
2. *Nit: could we rename this to something like `userCount`? It'd make it clearer.*

**D.**
1. Looks good to me — está aprovado.
2. Detalhe pequeno, não obrigatório.
3. Please take another look — revise de novo, por favor.
4. Bem observado! (agradecendo um problema encontrado)

</details>
