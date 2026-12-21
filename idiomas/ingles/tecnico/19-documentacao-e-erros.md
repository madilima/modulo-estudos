# Lendo Documentação e Mensagens de Erro

Como se organiza uma documentação, o vocabulário da referência de API e como entender mensagens de erro e *stack traces*.

## 1. A estrutura de uma documentação

| Seção | O que tem |
|---|---|
| **Getting started / Quickstart** | primeiros passos, o mínimo para rodar |
| **Installation / Setup** | como instalar e configurar |
| **Usage** | como usar, com exemplos |
| **API reference** | lista de funções, parâmetros e retornos |
| **Guides / Tutorials** | passo a passo de casos de uso |
| **Examples** | código pronto para copiar |
| **FAQ / Troubleshooting** | perguntas frequentes / solução de problemas |
| **Changelog / Release notes** | o que mudou em cada versão |
| **Migration guide** | como atualizar de uma versão para outra |
| **Contributing** | como contribuir com o projeto |

## 2. Vocabulário da referência de API

| Termo | Significado |
|---|---|
| **Parameters** / **Arguments** | o que a função recebe |
| **Returns** | o que ela devolve |
| **Throws / Raises** | erros que pode lançar |
| **required / optional** | obrigatório / opcional |
| **default** | valor padrão (*Defaults to `false`*) |
| **deprecated** | obsoleto, não use mais |
| **experimental / beta** | instável, pode mudar |
| **breaking change** | mudança que quebra compatibilidade |
| **backward compatible** | compatível com versões anteriores |
| **Note / Warning / Caution / Tip** | observação / aviso / cuidado / dica |
| **e.g.** | por exemplo (*exempli gratia*) — *e.g., `"utf-8"`* |
| **i.e.** | isto é (*id est*) |
| **etc.** | etc. |
| **TBD / WIP** | a definir / em andamento |

### Frases típicas e como entender

| Na documentação | Quer dizer |
|---|---|
| *This function **accepts** an optional callback.* | Pode receber uma função de retorno, mas não é obrigatório. |
| *If omitted, **defaults to** 30 seconds.* | Se não passar nada, usa 30 s. |
| ***Must be** a positive integer.* | Tem que ser inteiro positivo (regra). |
| ***Should not be** used in production.* | Não é recomendado em produção. |
| *Returns `null` **if no match is found**.* | Devolve `null` quando não achar. |
| ***As of** version 4.0, this option **has been removed**.* | A partir da 4.0, a opção não existe mais. |
| ***Prior to** v2, ...* | Antes da v2, ... |
| *See **below** / **above** for details.* | Veja abaixo / acima. |
| *This is **out of scope** for this guide.* | Não é o assunto deste guia. |
| ***Under the hood**, it uses...* | Por baixo dos panos, usa... |

Note o uso do **presente simples** (*accepts, returns*), da **voz passiva** (*is required, has been removed*) e dos **modais** (*must, should, may*) — tudo o que você viu nas aulas anteriores.

## 3. Mensagens de erro

Uma mensagem de erro geralmente diz **o quê**, **onde** e às vezes **por quê**. Os padrões se repetem:

| Mensagem | Tradução / o que fazer |
|---|---|
| `Cannot read properties of undefined (reading 'name')` | Tentou ler `.name` de algo `undefined`: o objeto não existe. |
| `File not found` / `No such file or directory` | O caminho está errado ou o arquivo não existe. |
| `Permission denied` | Sem permissão (arquivo, pasta, porta). |
| `Connection refused` | Nada está ouvindo nesse host/porta. |
| `Connection timed out` | Demorou demais e desistiu. |
| `Unexpected token` | Erro de sintaxe: apareceu algo que o parser não esperava. |
| `is not defined` / `is not a function` | Nome não existe / não é uma função. |
| `Invalid argument` / `Type mismatch` | O valor passado é do tipo errado. |
| `Out of memory` | Faltou memória. |
| `Address already in use` | Outra coisa já está usando essa porta. |
| `Unauthorized (401)` / `Forbidden (403)` | Não autenticado / autenticado mas sem permissão. |
| `Not Found (404)` / `Internal Server Error (500)` | Não encontrado / erro no servidor. |
| `Deprecation warning` | Funciona, mas vai deixar de funcionar no futuro. |
| `Segmentation fault` | Acesso indevido à memória (C, C++). |
| `Stack overflow` | Recursão infinita ou profunda demais. |

### Lendo um *stack trace*

```
TypeError: Cannot read properties of null (reading 'id')
    at getUserId (src/users.js:12:18)
    at handleRequest (src/server.js:40:5)
```

- **Primeira linha:** o **tipo** do erro e a **mensagem**.
- **Linhas com *at*:** a pilha de chamadas — a de **cima** é onde quebrou (*users.js*, linha 12, coluna 18); as de baixo, quem chamou.
- *Caused by:* (Java) indica o erro original, que gerou o atual.

## 4. Pesquisando o erro

- Copie a parte **genérica** da mensagem (sem caminhos e IDs seus): `"Cannot read properties of null" react`
- Palavras úteis na busca: ***how to**, **fix**, **vs**, **example**, **not working**, **best practice***.
- Em fóruns, procure **accepted answer** e veja a **data** — respostas antigas podem estar desatualizadas (*outdated*).

> **🇧🇷 Dica:** leia a mensagem inteira antes de pesquisar. *Expected `string`, got `number`* já diz tudo: esperava texto, recebeu número.

## 5. Exercícios

### A. O que significa?

1. *Defaults to `true`.*
2. *This parameter is required.*
3. *This method is deprecated as of v5.*
4. *Breaking change: the `id` field is now a string.*
5. *e.g., `en-US`*

### B. Explique o erro em português

1. `Error: listen EADDRINUSE: address already in use :::3000`
2. `ModuleNotFoundError: No module named 'pandas'`
3. `SyntaxError: Unexpected token '}'`
4. `403 Forbidden`

### C. Traduza para o estilo de documentação

1. Esta função retorna uma lista de usuários.
2. Se não for informado, o valor padrão é 10.
3. Este campo é obrigatório.

<details>
<summary>Ver respostas</summary>

**A.**
1. O valor padrão é `true`.
2. Este parâmetro é obrigatório.
3. Este método está obsoleto a partir da v5.
4. Mudança incompatível: o campo `id` agora é texto.
5. Por exemplo, `en-US`.

**B.**
1. A porta 3000 já está em uso por outro processo.
2. O módulo `pandas` não está instalado (no ambiente atual).
3. Erro de sintaxe: há um `}` sobrando ou fora do lugar.
4. Você está autenticado, mas não tem permissão para acessar o recurso.

**C.**
1. This function returns a list of users.
2. If omitted (not provided), defaults to 10.
3. This field is required.

</details>
