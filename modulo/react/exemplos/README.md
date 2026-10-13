# Exemplos de React

App com um exemplo de cada capítulo do [material de React](../README.md).

```bash
npm install
```

```bash
npm run dev
```

O menu lateral lista os exemplos. A escolha fica no `#` da URL (ex.: `http://localhost:5173/#cap04-contador`), e o caminho do arquivo de código aparece no topo de cada exemplo.

| Comando | O que faz |
|---|---|
| `npm test` | Roda os 9 testes de `src/exemplos/cap08-testes.test.tsx` |
| `npm run lint` | Linter (Oxlint) com as regras do React |
| `npm run build` | Build de produção (repare no arquivo separado do `cap06-relatorio-pesado`, carregado com `lazy`) |

O exemplo de CEP (`cap05-efeitos`) usa a API pública [ViaCEP](https://viacep.com.br) e precisa de internet.
