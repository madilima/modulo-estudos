# Konecta — App

Front-end do Konecta feito com Angular 22.

## Tecnologias

- Angular 22 (standalone components, zoneless, roteamento)
- `HttpClient` configurado em `src/app/app.config.ts`, com um interceptor que envia o token JWT
- Formulários com `FormsModule` (`[(ngModel)]`)
- Vitest para testes unitários

## Pré-requisitos

- Node.js 22 ou superior (`node -v`)
- npm 10 ou superior (`npm -v`)

## Como executar

1. Entre na pasta `app` e instale as dependências:

   ```bash
   cd app
   npm install
   ```

2. Suba o servidor de desenvolvimento:

   ```bash
   npm start
   ```

3. Abra `http://localhost:4200/`. A página recarrega sozinha quando um arquivo é alterado.

## Comunicação com a API

O `ng serve` usa o arquivo `proxy.conf.json`: toda requisição para `/api/...` é repassada para a API em `http://localhost:8080`, tirando o `/api` do caminho (`/api/posts/feed` chega na API como `/posts/feed`). Assim, no código basta chamar caminhos relativos, por exemplo:

```ts
this.http.get('/api/posts/feed');
```

Para isso funcionar, a API precisa estar rodando (veja `../api/README.md`).

## Outros comandos

| Comando                          | O que faz                                      |
|----------------------------------|------------------------------------------------|
| `npm run build`                  | Gera o build de produção em `dist/`            |
| `npm test`                       | Roda os testes unitários                       |
| `npx ng generate component nome` | Cria um novo componente                        |
