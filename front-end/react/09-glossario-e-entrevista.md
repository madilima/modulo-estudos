# 9. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **Action** (React 19) | Função (geralmente `async`) passada para `<form action>` ou `useActionState`; o React cuida do "enviando" e dos erros |
| **Batching** | O React junta várias atualizações de estado numa renderização só |
| **Children** | O conteúdo colocado entre as tags de um componente |
| **Code splitting** | Dividir o JavaScript em pedaços baixados sob demanda (`lazy`) |
| **Commit** | A fase em que o React aplica as mudanças no DOM |
| **Componente** | Função que recebe props e devolve JSX |
| **Componente controlado** | Campo cujo valor vem do estado (`value` + `onChange`) |
| **Context** | Forma de passar um valor para qualquer descendente, sem props |
| **CSS Modules** | Arquivos `.module.css` com classes de escopo local |
| **Efeito** | Código que sincroniza o componente com algo externo (`useEffect`) |
| **Error Boundary** | Componente que captura erros de renderização dos filhos |
| **Estado** | Dado que muda com o tempo e faz a tela renderizar de novo |
| **Estado derivado** | Valor calculado a partir de estado/props (não deve ser outro estado) |
| **Fragmento** | `<>...</>`: agrupa elementos sem criar um elemento no DOM |
| **Hook** | Função que começa com `use` e dá recursos do React a um componente |
| **Hidratação** | "Ligar" o React a um HTML que veio pronto do servidor |
| **Imutabilidade** | Criar objetos/arrays novos em vez de alterar os existentes |
| **JSX** | Sintaxe parecida com HTML dentro do JavaScript |
| **Key** | Identidade estável de um item numa lista |
| **Lifting state up** | Subir o estado para o ancestral comum de quem o usa |
| **Loader** | Função do React Router que busca os dados antes de mostrar a rota |
| **Memoização** | Guardar um resultado para não recalcular (`memo`, `useMemo`, `useCallback`) |
| **Prop drilling** | Passar uma prop por vários níveis que não a usam |
| **Props** | Os "parâmetros" de um componente (somente leitura) |
| **Race condition** | Respostas assíncronas chegando fora de ordem e mostrando dados errados |
| **React Compiler** | Ferramenta de build que aplica memoização automaticamente |
| **Reconciliação** | Comparar a renderização nova com a anterior para achar o que mudou |
| **Reducer** | Função pura `(estado, ação) => novoEstado` |
| **Ref** | Valor que persiste sem causar renderização; também acessa elementos do DOM |
| **Renderizar** | O React chamar o componente para calcular o JSX |
| **Server Components** | Componentes que rodam só no servidor (via frameworks como o Next.js) |
| **SPA** | *Single-page application*: uma página HTML, telas trocadas pelo JavaScript |
| **StrictMode** | Modo de desenvolvimento que renderiza e roda efeitos em dobro para achar bugs |
| **Suspense** | Mostra um *fallback* enquanto algo (código ou dados) carrega |
| **Transição** | Atualização marcada como não urgente (`useTransition`, Actions) |
| **Virtual DOM** | Representação em memória da interface usada na reconciliação |

---

## Perguntas comuns em entrevista

Tente responder antes de abrir.

<details>
<summary><b>1. O que é o Virtual DOM e por que ele existe?</b></summary>

É uma representação da interface em objetos JavaScript. A cada mudança, o React gera a nova representação, compara com a anterior (reconciliação) e aplica no DOM real só as diferenças. Mexer no DOM é caro; comparar objetos é barato. Além disso, permite escrever a interface de forma declarativa.
</details>

<details>
<summary><b>2. Qual a diferença entre props e estado?</b></summary>

Props vêm do componente pai e são somente leitura. Estado é interno do componente e muda com o tempo (via `setState`), fazendo-o renderizar de novo.
</details>

<details>
<summary><b>3. Por que não posso alterar o estado diretamente (ex.: `lista.push`)?</b></summary>

O React compara referências para saber se algo mudou. Alterando o mesmo objeto, a referência continua igual: a tela pode não atualizar, e recursos como `memo` deixam de funcionar. Sempre crie um objeto/array novo.
</details>

<details>
<summary><b>4. Para que serve a `key` em listas? Posso usar o índice?</b></summary>

Para o React identificar cada item entre renderizações. O índice só é seguro se a lista nunca muda de ordem e nunca tem itens inseridos/removidos; caso contrário o estado "pula" para o item errado. Use um id estável.
</details>

<details>
<summary><b>5. Explique o array de dependências do `useEffect`.</b></summary>

Sem array: roda depois de toda renderização. `[]`: só ao montar (limpeza ao desmontar). `[a, b]`: ao montar e sempre que `a` ou `b` mudarem, rodando antes a limpeza do efeito anterior. Deve conter tudo de props/estado que o efeito usa.
</details>

<details>
<summary><b>6. Quando NÃO usar `useEffect`?</b></summary>

Para calcular valores a partir de props/estado (calcule na renderização), para reagir a eventos do usuário (faça no handler) e para "zerar" estado quando uma prop muda (use `key`). Efeito é para sincronizar com sistemas externos.
</details>

<details>
<summary><b>7. Por que meus efeitos rodam duas vezes em desenvolvimento?</b></summary>

Por causa do `<StrictMode>`, que monta, desmonta e monta de novo para revelar efeitos sem limpeza. Não acontece em produção.
</details>

<details>
<summary><b>8. Qual a diferença entre `useMemo`, `useCallback` e `memo`?</b></summary>

`useMemo` guarda um valor calculado; `useCallback` guarda uma função; `memo` envolve um componente e pula renderizações quando as props não mudam. Com o React Compiler, quase não é preciso escrevê-los à mão.
</details>

<details>
<summary><b>9. Quando usar Context? E quando ele vira problema?</b></summary>

Para dados usados por muitos componentes em níveis diferentes (usuário, tema, carrinho). Vira problema com dados que mudam muito: todos os consumidores renderizam de novo. Aí se divide o contexto ou se usa uma biblioteca de estado.
</details>

<details>
<summary><b>10. O que é um hook personalizado?</b></summary>

Uma função que começa com `use` e usa outros hooks, para reaproveitar lógica com estado (ex.: `useLocalStorage`, `useBuscaCep`). Cada uso tem seu próprio estado.
</details>

<details>
<summary><b>11. Quais são as regras dos hooks?</b></summary>

Chamar só no topo do componente (nunca dentro de `if`, laços ou depois de `return`) e só em componentes ou em outros hooks. O React identifica os hooks pela ordem de chamada.
</details>

<details>
<summary><b>12. Componente controlado x não controlado?</b></summary>

Controlado: o valor do campo vem do estado (`value` + `onChange`). Não controlado: o DOM guarda o valor (`defaultValue`), lido no envio com `FormData` ou `ref`.
</details>

<details>
<summary><b>13. O que mudou no React 19?</b></summary>

Actions (`<form action>`, `useActionState`, `useFormStatus`, `useOptimistic`), `use()` para promessas e contextos, `ref` como prop, `<Contexto value>` como provider, metadados (`<title>`) em componentes e Server Components estáveis.
</details>

<details>
<summary><b>14. Como evitar uma race condition ao buscar dados?</b></summary>

Cancelando a requisição anterior na limpeza do efeito com `AbortController` (ou ignorando a resposta antiga com uma flag), ou usando loaders do roteador / bibliotecas como TanStack Query, que já fazem isso.
</details>

<details>
<summary><b>15. O que é uma SPA e qual o problema dela com SEO?</b></summary>

Um app com uma única página HTML, em que o JavaScript monta as telas. O HTML inicial vem quase vazio, o que atrapalha buscadores e deixa a primeira exibição mais lenta. Frameworks como o Next.js renderizam no servidor para resolver isso.
</details>

<details>
<summary><b>16. Como você testaria um formulário?</b></summary>

Com Testing Library: renderizar, preencher com `userEvent.type`, clicar em enviar, e verificar o que a pessoa vê (mensagens de erro, item na lista) e se a função de envio foi chamada com os dados certos (`vi.fn()`). As regras de validação, em funções puras, ganham testes próprios.
</details>

<details>
<summary><b>17. Como lidar com dinheiro no front-end?</b></summary>

Guardar valores em centavos (inteiros) para evitar erros de ponto flutuante (`0.1 + 0.2 !== 0.3`) e formatar só na exibição, com `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.
</details>

<details>
<summary><b>18. Onde guardar uma chave secreta de API num app React?</b></summary>

Em lugar nenhum do app: tudo que vai para o navegador é público. A chave fica num servidor (uma API própria, rotas de API do Next.js), que o app chama.
</details>

---

## Roteiro de estudos

| Etapa | O que fazer | Material |
|---|---|---|
| 1 | Entender o que é e como pensar em componentes | Cap. [1](01-o-que-e-react.md), [2](02-ambiente-jsx-typescript.md), [3](03-componentes-props-listas.md) |
| 2 | Estado, eventos e formulários | Cap. [4](04-estado-eventos-formularios.md) |
| 3 | Efeitos e busca de dados | Cap. [5](05-efeitos-refs-dados.md) |
| 4 | **Projeto 1** + desafios | [Controle de Gastos](../../projetos/prontos/react-controle-gastos/README.md) |
| 5 | Reducer, Context, desempenho, React 19 | Cap. [6](06-hooks-avancados-react19.md) |
| 6 | Rotas e estilos | Cap. [7](07-rotas-e-estilos.md) |
| 7 | **Projeto 2** + desafios | [Loja](../../projetos/prontos/react-loja/README.md) |
| 8 | Testes e deploy | Cap. [8](08-testes-qualidade-deploy.md): publique os dois projetos na Vercel ou Netlify |
| 9 | React no servidor | [Material de Next.js](../nextjs/README.md) |

### Ideias de próximos projetos

1. **Kanban de tarefas**: colunas com arrastar e soltar, `useReducer`, persistência.
2. **Painel com gráficos** consumindo uma API pública (IBGE, Banco Central), com TanStack Query.
3. **Chat em tempo real** com WebSocket (efeitos com limpeza, listas grandes).
4. **App de receitas** com busca, favoritos e rotas (React Router).

---

⬅️ Anterior: [8. Testes, qualidade e deploy](08-testes-qualidade-deploy.md) · 🏠 [Índice](README.md)
