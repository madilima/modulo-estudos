# Mini Projeto 1: Controle de Gastos

App de finanças pessoais: registre entradas e saídas, filtre por mês, tipo, categoria e texto, veja o saldo e para onde foi o dinheiro, e exporte para CSV (abre direto no Excel). Os dados ficam salvos no navegador.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| `useReducer` com ações tipadas | `src/estado/transacoesReducer.ts` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| Context + provider + hook com aviso | `src/estado/contexto.ts`, `TransacoesProvider.tsx` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| Persistência com `useEffect` + `localStorage` | `TransacoesProvider.tsx` | [5](../../../front-end/react/05-efeitos-refs-dados.md) |
| Formulário controlado com validação, criar **e** editar | `src/componentes/FormularioTransacao.tsx` | [4](../../../front-end/react/04-estado-eventos-formularios.md) |
| `key` para recriar o formulário ao editar outra transação | `App.tsx` | [3](../../../front-end/react/03-componentes-props-listas.md) |
| Estado **derivado** (resumo, filtros, gráfico, sem `useState`) | `App.tsx`, `src/utils/calculos.ts` | [4](../../../front-end/react/04-estado-eventos-formularios.md) |
| Componente controlado pelo pai (filtros) | `src/componentes/Filtros.tsx` | [4](../../../front-end/react/04-estado-eventos-formularios.md) |
| Efeito com limpeza (aviso "desfazer" que some sozinho) | `App.tsx` | [5](../../../front-end/react/05-efeitos-refs-dados.md) |
| `useId` para ligar rótulos e campos | `FormularioTransacao.tsx` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| CSS Modules + variáveis CSS + modo escuro | `*.module.css`, `index.css` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| Testes de funções puras e de integração | `src/utils/regras.test.ts`, `src/App.test.tsx` | [8](../../../front-end/react/08-testes-qualidade-deploy.md) |

## Como rodar

```bash
npm install
```

```bash
npm run dev
```

Na primeira vez, o app abre com transações de exemplo. Para começar do zero, use **Limpar tudo**.

```bash
npm test
```

Os 21 testes cobrem a conversão de valores, os cálculos, o reducer, o CSV e o fluxo completo (adicionar, validar, editar, remover e desfazer).

---

## Decisão importante: dinheiro em centavos

```ts
/** Valor em CENTAVOS (número inteiro). R$ 12,34 é guardado como 1234. */
valorCentavos: number
```

Em JavaScript, `0.1 + 0.2` dá `0.30000000000000004`. Somando centavos inteiros (`10 + 20 = 30`), nunca há erro de arredondamento. É a mesma ideia da aritmética decimal exata do COBOL, a linguagem dos bancos. O texto digitado ("1.234,56") vira centavos em `paraCentavos()`, e os centavos só viram texto na hora de mostrar, em `formatarMoeda()`.

```ts
paraCentavos('1.234,56') // 123456
paraCentavos('0,1')      // 10
paraCentavos('abc')      // null (valor inválido)
formatarMoeda(123456)    // "R$ 1.234,56"
```

---

## Estrutura

```
src/
├── main.tsx                     <TransacoesProvider> em volta do <App>
├── App.tsx                      layout, filtros, valores derivados, "desfazer"
├── tipos.ts                     Transacao, Categoria, Filtros
├── estado/
│   ├── transacoesReducer.ts     todas as mudanças possíveis (função pura)
│   ├── contexto.ts              createContext + useTransacoes()
│   └── TransacoesProvider.tsx   useReducer + localStorage
├── componentes/
│   ├── FormularioTransacao.tsx  criar/editar com validação
│   ├── Filtros.tsx              mês, tipo, categoria, busca
│   ├── Resumo.tsx               entradas, saídas, saldo
│   ├── GraficoCategorias.tsx    barras com percentual
│   └── ListaTransacoes.tsx      tabela com editar/remover
├── utils/
│   ├── dinheiro.ts              centavos <-> texto
│   ├── calculos.ts              resumo, gastos por categoria, filtros, datas
│   └── csv.ts                   gerar e baixar o CSV
└── dados/exemplo.ts             transações iniciais
```

### Fluxo dos dados

```
            TransacoesProvider (useReducer + localStorage)
                          │  contexto: transacoes, adicionar, editar, remover...
                          ▼
App ── estado local: filtros, transação em edição, última removida
 │     derivados: meses, visíveis, resumo, gastos por categoria
 ├── FormularioTransacao  (chama adicionar/editar do contexto)
 ├── Filtros              (recebe filtros, devolve com onMudar)
 ├── Resumo               (recebe o resumo pronto)
 ├── GraficoCategorias    (recebe os dados prontos)
 └── ListaTransacoes      (avisa onEditar / onRemover)
```

Só **duas** coisas são estado de verdade: a lista de transações (no reducer) e o que a pessoa escolheu na tela (filtros, edição). Todo o resto é calculado.

---

## Problemas encontrados ao testar (e como foram resolvidos)

- **Rótulos repetidos:** o campo "Categoria" do formulário e o do filtro tinham o mesmo nome. Um teste falhou ao procurar por ele, o mesmo problema que um leitor de tela teria. Os filtros ganharam rótulos próprios ("Filtrar por categoria").
- **Fast Refresh:** o arquivo do contexto exportava um componente **e** um hook. Foi dividido em `contexto.ts` e `TransacoesProvider.tsx`.
- **Rolagem horizontal:** em telas estreitas, os filtros e a tabela empurravam a página para os lados. Os filtros passaram a usar `grid` com `auto-fit`, e a tabela ganhou uma área com rolagem própria (no celular, a coluna de categoria some).

---

## Desafios para evoluir

1. **Orçamento por categoria:** defina um limite mensal por categoria e mostre uma barra que fica vermelha ao passar dele.
2. **Transações recorrentes:** marque uma transação como mensal (aluguel, salário) e gere as próximas automaticamente.
3. **Importar CSV:** leia um arquivo (`<input type="file">` + `FileReader`) e adicione as transações.
4. **Gráfico de evolução:** saldo mês a mês nos últimos 6 meses.
5. **Filtros na URL:** troque o `useState` dos filtros por parâmetros da URL (com React Router), para dar para compartilhar um link já filtrado.
6. **Backend:** troque o `localStorage` por uma API (por exemplo, rotas de API do Next.js), mantendo o mesmo contexto: os componentes não precisam mudar.
