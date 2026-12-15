# 8. Testes, qualidade e deploy

## Testes com Vitest + Testing Library

| Ferramenta | Papel |
|---|---|
| **Vitest** | Roda os testes (`describe`, `it`, `expect`), integrado ao Vite |
| **jsdom** | Simula um navegador dentro do Node |
| **@testing-library/react** | Renderiza componentes e encontra elementos como uma pessoa encontraria |
| **@testing-library/user-event** | Simula cliques e digitação de verdade |
| **@testing-library/jest-dom** | `expect(...).toBeInTheDocument()`, `.toHaveValue()`, `.toBeDisabled()`... |

### Configuração

```bash
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
```

```ts
// vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] },
})
```

```ts
// src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  localStorage.clear()
})
```

```json
// package.json
"scripts": { "test": "vitest run", "test:watch": "vitest" }
```

### A filosofia

> Teste o que a **pessoa** vê e faz (textos, rótulos, botões), não os detalhes internos (nomes de estado, classes CSS).

Assim, você pode refatorar o componente à vontade e os testes continuam válidos.

### Encontrando elementos (por ordem de preferência)

| Consulta | Exemplo |
|---|---|
| `getByRole` | `screen.getByRole('button', { name: 'Cadastrar' })` |
| `getByLabelText` | `screen.getByLabelText('E-mail')` |
| `getByPlaceholderText` | `screen.getByPlaceholderText('0,00')` |
| `getByText` | `screen.getByText('E-mail inválido')` |
| `getByTestId` | `screen.getByTestId('saldo')` (último recurso) |

`getBy...` falha se não encontrar; `queryBy...` devolve `null` (para testar que algo **não** está na tela); `findBy...` espera aparecer (para coisas assíncronas).

> 💡 Usar `getByRole`/`getByLabelText` testa a **acessibilidade** de graça. No Projeto 1, um teste falhou porque havia **dois** campos chamados "Categoria" (o do formulário e o do filtro): o mesmo problema que uma pessoa usando leitor de tela teria. Os filtros ganharam nomes próprios ("Filtrar por categoria").

### Exemplo: testando um formulário

Do arquivo [cap08-testes.test.tsx](exemplos/src/exemplos/cap08-testes.test.tsx):

```tsx
it('envia os dados válidos e limpa o formulário', async () => {
  const usuario = userEvent.setup()
  const aoCadastrar = vi.fn() // função "espiã"
  render(<FormularioCadastro onCadastrar={aoCadastrar} />)

  await usuario.type(screen.getByLabelText('Nome'), 'Maria')
  await usuario.type(screen.getByLabelText('E-mail'), 'maria@exemplo.com')
  await usuario.selectOptions(screen.getByLabelText('Plano'), 'premium')
  await usuario.click(screen.getByLabelText('Aceito os termos'))
  await usuario.click(screen.getByRole('button', { name: 'Cadastrar' }))

  expect(aoCadastrar).toHaveBeenCalledWith({
    nome: 'Maria', email: 'maria@exemplo.com', plano: 'premium', aceite: true,
  })
  expect(screen.getByLabelText('Nome')).toHaveValue('')
})
```

### O que testar

| Tipo | O que é | Exemplo neste material |
|---|---|---|
| **Funções puras** | Regras de negócio sem React | `carrinhoReducer`, `calcularResumo`, `paraCentavos`, `calcularFrete` |
| **Componentes** | Renderizar, interagir, conferir a tela | Contador, Formulário, página do Carrinho |
| **Hooks** | `renderHook(() => useLocalStorage(...))` | `useLocalStorage` |
| **Integração** | Várias partes juntas (app + provider) | `App.test.tsx` do Projeto 1 (adiciona, edita, remove, desfaz) |
| **Ponta a ponta (E2E)** | Navegador real, app rodando | Playwright ou Cypress (fora do escopo deste material) |

> 💡 Tirar as regras de negócio dos componentes e colocá-las em **funções puras** (`utils/calculos.ts`, `carrinhoReducer.ts`) é o que mais facilita testar. A maior parte dos testes dos projetos nem renderiza nada.

### Testes que acharam bugs de verdade neste material

- **Projeto 2:** o campo numérico de quantidade no carrinho, quando apagado para digitar outro número, virava `0` e **removia o item**. O teste pegou isso; o campo foi trocado por botões − / +.
- **Projeto 1:** os rótulos duplicados descritos acima.

### Rodando

```bash
npm test
```

| Projeto | Testes |
|---|---|
| exemplos | 9 |
| projeto-1-controle-gastos | 21 |
| projeto-2-loja | 10 |

---

## Error Boundaries

Um erro durante a renderização derruba **a árvore inteira** (tela branca). Um *Error Boundary* captura o erro e mostra uma tela alternativa só naquela parte. Ele ainda precisa ser um **componente de classe**:

```tsx
export class ErrorBoundary extends Component<Props, Estado> {
  state: Estado = { erro: null }

  static getDerivedStateFromError(erro: Error): Estado {
    return { erro }
  }

  componentDidCatch(erro: Error, info: ErrorInfo) {
    // enviar para um serviço de monitoramento (Sentry, por exemplo)
  }

  render() {
    if (this.state.erro) return this.props.fallback(this.state.erro, this.tentarDeNovo)
    return this.props.children
  }
}
```

Exemplo: [cap08-error-boundary.tsx](exemplos/src/exemplos/cap08-error-boundary.tsx). Na prática, muita gente usa a biblioteca **react-error-boundary**, ou o `ErrorBoundary` das rotas do React Router (cap. 7).

> Error boundaries **não** pegam erros em handlers de evento nem em código assíncrono: esses você trata com `try/catch` e estado.

---

## Acessibilidade (checklist rápido)

- [ ] Todo `<input>` tem um `<label>` (ou `aria-label`)
- [ ] Botões são `<button>`, links são `<a>`/`<Link>` (nada de `<div onClick>`)
- [ ] Botão só com ícone tem `aria-label` ("Remover Cinema", e não "🗑️")
- [ ] Imagens têm `alt` (vazio `alt=""` se forem decorativas)
- [ ] Mensagens que aparecem sozinhas usam `role="status"` ou `role="alert"`
- [ ] Dá para usar tudo pelo teclado (Tab, Enter, Espaço) com o foco visível
- [ ] Contraste suficiente (inclusive no modo escuro)

---

## Organização de pastas

Para projetos pequenos e médios, separar **por tipo** funciona bem (é o que os projetos usam):

```
src/
├── componentes/      peças de interface reutilizáveis
├── paginas/          uma por rota (com os loaders ao lado)
├── hooks/            hooks personalizados
├── estado/ ou carrinho/   reducers, contextos e providers
├── api/              funções que falam com o servidor
├── utils/            funções puras (cálculos, formatação)
└── tipos.ts          tipos compartilhados
```

Em projetos grandes, é comum agrupar **por funcionalidade** (`features/carrinho/`, `features/catalogo/`), cada uma com seus componentes, hooks e testes.

---

## Boas práticas

- [ ] Componentes pequenos e puros; regras de negócio em funções puras
- [ ] Estado mínimo: o que dá para calcular, calcule
- [ ] Sem `useEffect` para o que não é sincronização externa
- [ ] Nunca altere estado diretamente (spread, `map`, `filter`)
- [ ] `key` estável nas listas
- [ ] Dinheiro em **centavos** (inteiros), formatado só na hora de mostrar
- [ ] Busca de dados com tratamento de carregando, erro e cancelamento
- [ ] TypeScript estrito e linter sem avisos
- [ ] Testes nas regras de negócio e nos fluxos principais

---

## Build e deploy

```bash
npm run build      # gera a pasta dist/ (HTML, JS e CSS otimizados)
npm run preview    # serve o dist/ para conferir antes de publicar
```

O `dist/` é um site **estático**: pode ser publicado em **Vercel**, **Netlify**, **GitHub Pages**, **Cloudflare Pages** ou qualquer servidor de arquivos.

### ⚠️ A pegadinha das SPAs com rotas

Ao abrir `https://seusite.com/produto/42` direto (ou dar F5 nela), o servidor procura um arquivo `produto/42` que não existe e devolve **404**. É preciso configurar o servidor para devolver o `index.html` em qualquer caminho, e deixar o React Router decidir:

```json
// vercel.json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

```
# Netlify: public/_redirects
/*  /index.html  200
```

### Variáveis de ambiente no Vite

```bash
# .env
VITE_URL_API=https://api.exemplo.com
```

```ts
const url = import.meta.env.VITE_URL_API
```

Só variáveis com prefixo `VITE_` chegam ao navegador, e **tudo que chega ao navegador é público**: nunca coloque senhas ou chaves secretas num app React puro. Segredos ficam no servidor (por exemplo, nas rotas de API do Next.js).

---

## Exercícios

1. Qual a diferença entre `getByText`, `queryByText` e `findByText`?
2. Escreva um teste que confere que o botão "Zerar" do Contador fica desabilitado no valor inicial e habilitado depois de um clique em "+".
3. Por que testar o `carrinhoReducer` direto, em vez de só pela tela?
4. Seu app publicado funciona ao navegar pelos links, mas dá 404 ao dar F5 em `/carrinho`. Por quê, e como resolver?
5. Você pode guardar a chave secreta de uma API de pagamentos em `VITE_CHAVE_PAGAMENTO`? Por quê?

<details>
<summary>Ver respostas</summary>

1. `getByText` lança erro se não encontrar; `queryByText` devolve `null` (bom para verificar que **não** existe); `findByText` devolve uma promessa e **espera** o elemento aparecer (para conteúdo assíncrono).
2. ```tsx
   it('habilita o Zerar depois de mudar o valor', async () => {
     const usuario = userEvent.setup()
     render(<Contador />)
     const zerar = screen.getByRole('button', { name: 'Zerar' })
     expect(zerar).toBeDisabled()
     await usuario.click(screen.getByRole('button', { name: 'aumentar' }))
     expect(zerar).toBeEnabled()
   })
   ```
3. Porque é uma função pura: o teste é mais rápido, mais simples e cobre casos difíceis de provocar pela tela (limite de estoque, quantidade zero). Os testes de tela cobrem o fluxo principal.
4. O servidor procura um arquivo no caminho `/carrinho`, que não existe. Configure um *rewrite* para que qualquer caminho devolva o `index.html` (no Vercel, `vercel.json`; no Netlify, o `_redirects`).
5. Não. Tudo que tem prefixo `VITE_` é embutido no JavaScript enviado ao navegador, e qualquer pessoa consegue ler. Chaves secretas só podem ficar no servidor.

</details>

---

⬅️ Anterior: [7. Rotas e estilos](07-rotas-e-estilos.md) · ➡️ Próximo: [9. Glossário, entrevista e próximos passos](09-glossario-e-entrevista.md)
