# Exemplos de Angular

App com um exemplo de cada capítulo do [material de Angular](../README.md).

```bash
npm install
```

```bash
npm start
```

O menu lateral lista os exemplos. Cada um é uma rota (ex.: `http://localhost:4200/cap04-contador`), carregada sob demanda, e o caminho do arquivo de código aparece no topo da página. O menu é montado a partir da própria configuração de rotas ([app.routes.ts](src/app/app.routes.ts)).

| Comando | O que faz |
|---|---|
| `npm test` | Roda os 23 testes (os arquivos `.spec.ts` ao lado de cada exemplo) |
| `npm run lint` | Linter (angular-eslint), com as regras de acessibilidade dos templates |
| `npm run build` | Build de produção. Repare num arquivo `.js` separado para cada exemplo e outro para o `cap07-grafico-pesado` (carregado com `@defer`) |

## Onde está cada coisa

```
src/app/
├── app.ts                  menu lateral + <router-outlet>
├── app.routes.ts           uma rota por exemplo (com os dados do menu)
├── app.config.ts           rotas, HTTP + interceptor, pt-BR, classes do Signal Forms
├── compartilhado/          pipes (cpf, iniciais), diretivas (destaque, autoFoco), validador de CPF
└── exemplos/
    ├── cap02-ola-mundo.ts
    ├── cap03-templates.ts + .html
    ├── cap03-componentes.ts
    ├── cap04-contador.ts
    ├── cap04-lista-tarefas.ts
    ├── cap05-servicos.ts + carrinho.ts
    ├── cap05-http-cep.ts + cap05-registro-interceptor.ts
    ├── cap06-rxjs-busca.ts
    ├── cap06-pipes-diretivas.ts
    ├── cap07-rotas/        layout, lista, detalhe, guard, resolver, rotas.ts
    ├── cap07-defer.ts + cap07-grafico-pesado.ts
    ├── cap08-reactive-forms.ts + .html
    └── cap08-signal-forms.ts + .html
```

O exemplo de CEP (`cap05-http-cep`) usa a API pública [ViaCEP](https://viacep.com.br) e precisa de internet. Os testes dele não precisam: usam respostas falsas (`HttpTestingController`).

## Testes

| Arquivo | O que testa |
|---|---|
| `app.spec.ts` | O menu é montado a partir das rotas; o título do exemplo aberto |
| `compartilhado/pipes.spec.ts` | Pipes `cpf` e `iniciais` (sem TestBed) |
| `compartilhado/validadores.spec.ts` | Validação de CPF (função pura e validador do Reactive Forms) |
| `exemplos/carrinho.spec.ts` | Serviço com signals |
| `exemplos/cap04-contador.spec.ts` | Componente: cliques, `computed` e `linkedSignal` |
| `exemplos/cap05-http-cep.spec.ts` | `httpResource` com `HttpTestingController` |
| `exemplos/cap07-rotas/rotas.spec.ts` | Resolver, redirecionamento e guard com `RouterTestingHarness` |
| `exemplos/cap08-signal-forms.spec.ts` | Erros só depois de tocar, validação entre campos, campo condicional |
