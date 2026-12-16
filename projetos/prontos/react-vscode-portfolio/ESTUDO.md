# VSCode Portfolio: guia de estudo

Meu portfólio com a cara do editor VS Code: uma barra lateral, um explorador de arquivos, abas e, no lugar do código, os "arquivos" `me.md`, `contacts.json`, `projects.json` e `education.json`, com realce de sintaxe de verdade. Também troca entre português e inglês e tem o gato `oneko` correndo atrás do mouse.

O interessante aqui é a pergunta: **como vários componentes distantes compartilham o mesmo estado** (qual arquivo está aberto, quais abas existem) sem passar props por toda a árvore?

> **Pré-requisitos:** React com TypeScript (componentes, props, `useState`, `useEffect`).

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Estado global com uma *store* (TanStack Store) | `src/lib/app-store.ts` |
| Seletores: cada componente lê só o que precisa | `useStore(appStore, ...)` em `editor.tsx`, `explorer.tsx`, `tabs.tsx` |
| Atualização imutável de estado aninhado | `src/utils/close-file.ts` |
| Importar arquivos como texto (`?raw`) | `src/lib/app-store.ts` |
| Internacionalização com i18next | `src/i18n.ts`, `src/locales/` |
| Realce de sintaxe assíncrono (Shiki) | `src/components/code.tsx` |
| Tailwind CSS 4 | classes nos componentes, `src/index.css` |
| React Compiler | `vite.config.ts` |
| Deploy automático no GitHub Pages | `.github/workflows/deploy.yml` |

## 1. Uma store fora do React

O estado da "janela do editor" vive num objeto só, criado fora de qualquer componente:

```ts
export const appStore = new Store<AppStore>({
  isExplorerCollapsed: false,
  folders: buildFolders(initialLanguage)
})
```

Qualquer componente lê a store com um **seletor**:

```ts
const currentFile = useStore(appStore, store => {
  return store.folders
    .flatMap(folder => folder.files)
    .find(file => file.isCurrent)
})
```

O seletor é a vantagem sobre um Context comum: o componente só renderiza de novo quando **o valor que ele selecionou** muda. As abas, o explorador e o título da janela leem pedaços diferentes da mesma store.

| | Props | Context | Store com seletor |
|---|---|---|---|
| Alcance | Pai → filho | Qualquer descendente do Provider | Qualquer componente |
| Re-render | Quando a prop muda | Todo consumidor, a cada mudança | Só quem selecionou o que mudou |
| Bom para | Dados locais | Tema, usuário logado | Estado compartilhado que muda muito |

## 2. Atualização imutável

Nunca se altera o estado no lugar. Fechar um arquivo cria **cópias** das pastas e dos arquivos, mudando só o que precisa:

```ts
appStore.setState(prev => ({
  ...prev,
  folders: prev.folders.map(folder => ({
    ...folder,
    files: folder.files.map(f => {
      if (f.name === name) {
        return {
          ...f,
          isCurrent: false,
          isOpen: false
        }
      }
      return f
    })
  }))
}))
```

O padrão é sempre o mesmo: `...` (espalhar) para copiar, `map` para trocar um item da lista. Por que tanto trabalho? Porque o React (e a store) descobre que algo mudou comparando **referências**: se o objeto é o mesmo, "nada mudou".

> **Repare na repetição:** esse bloco de `map` dentro de `map` aparece no explorador, nas abas e no `close-file`. É um bom candidato a virar uma função `abrirArquivo(nome)` na store. Fica como desafio.

## 3. Conteúdo como arquivo

Os textos do portfólio não estão no código: são arquivos `.md` e `.json` em `src/assets/pt` e `src/assets/en`, importados **como texto** pelo Vite:

```ts
import projectsPt from '../assets/pt/projects.json?raw'
```

O `?raw` diz ao Vite "me dê o conteúdo cru, como string", em vez de interpretar o JSON. É exatamente o que o editor precisa: mostrar o arquivo como ele é. Para atualizar um projeto, edito o JSON, sem mexer em componente.

## 4. Dois idiomas com i18next

```ts
const savedLanguage = localStorage.getItem('lang')
const browserLanguage = navigator.language.toLowerCase().startsWith('pt')
  ? 'pt'
  : 'en'

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: en },
    pt: { common: pt }
  },
  defaultNS: 'common',
  fallbackLng: 'en',
  lng: savedLanguage ?? browserLanguage
})
```

A ordem de prioridade é: a escolha salva → o idioma do navegador → inglês. Nos componentes, `const { t } = useTranslation()` e `t('explorer.title')` buscam o texto no JSON do idioma atual. Trocar de idioma também troca o conteúdo dos "arquivos" (`setAppLanguage` reconstrói as pastas, mantendo quais arquivos estavam abertos).

## 5. Efeito assíncrono: o realce com Shiki

O Shiki usa as mesmas gramáticas do VS Code e carrega os temas de forma assíncrona. Por isso o realce mora num `useEffect`:

```tsx
useEffect(() => {
  async function process() {
    if (!content || !language) {
      setProcessedCode('')
      return
    }

    const highlighter = await getSingletonHighlighter({
      themes: ['github-dark-dimmed'],
      langs: [language]
    })

    const code = highlighter.codeToHtml(content, {
      lang: language,
      theme: 'github-dark-dimmed',
      transformers: [autolinks ()]
    })

    setProcessedCode(code)
  }

  process()
}, [content, language])
```

Dois detalhes: `getSingletonHighlighter` reaproveita o mesmo realçador entre chamadas (carregar gramáticas é caro), e o HTML pronto entra com `dangerouslySetInnerHTML`. O nome assusta de propósito: só é seguro porque o conteúdo vem dos meus próprios arquivos, nunca de quem visita o site.

## 6. Deploy automático

A cada `push` na `main`, o GitHub Actions instala com Bun, roda `bun run build` e publica a pasta `dist` no GitHub Pages. Ninguém precisa lembrar de subir os arquivos.

## Roteiro de leitura

1. `src/lib/app-store.ts`
2. `src/components/editor.tsx`
3. `src/components/explorer.tsx`, `tabs.tsx` e `src/utils/close-file.ts`
4. `src/components/code.tsx`
5. `src/i18n.ts` e `src/locales/`

## Desafios para evoluir

1. **Ações na store:** junte o código repetido de "abrir arquivo" numa função exportada da store.
2. **Ícone de pesquisa funcionando:** ao clicar na lupa, um campo que procura texto dentro dos arquivos.
3. **Arquivo novo:** acrescente um `skills.json`. Quantos lugares precisam mudar?
4. **Testes:** com Vitest e Testing Library, teste que fechar a aba atual torna a primeira aba aberta a atual.

## Perguntas para revisar

### 1. Qual é a vantagem de ler a store com um seletor?
- [ ] O estado fica salvo no navegador
- [x] O componente só renderiza de novo quando o valor selecionado muda
- [ ] Não precisa de TypeScript
- [ ] O estado vira imutável sozinho

**Explicação:** componentes que leem partes diferentes da store não atrapalham uns aos outros.

### 2. O que faz o `?raw` num import do Vite?
- [ ] Minifica o arquivo
- [ ] Converte o JSON em objeto
- [x] Importa o conteúdo do arquivo como texto
- [ ] Importa só em desenvolvimento

**Explicação:** o editor precisa mostrar o arquivo exatamente como ele foi escrito.

### 3. Por que o realce do Shiki fica dentro de um `useEffect`?
- [ ] Porque o Shiki só funciona no servidor
- [x] Porque carregar o realçador é assíncrono e o resultado chega depois da renderização
- [ ] Para o código rodar uma vez só
- [ ] Porque o `dangerouslySetInnerHTML` exige

**Explicação:** o efeito espera o realçador e guarda o HTML pronto num estado.
