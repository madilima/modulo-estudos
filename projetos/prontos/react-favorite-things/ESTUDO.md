# Favorite Things: guia de estudo

Uma página com os meus filmes, animações, séries, jogos e livros favoritos. Parece simples, e é justamente por isso que é um bom projeto para estudar: sem biblioteca de rotas, sem gerenciador de estado, só **React 19 + styled-components**, e mesmo assim com rotas, tema claro/escuro automático, animações que respeitam quem pede menos movimento e um gato em pixel art passeando pelos cartões.

> **Pré-requisitos:** os capítulos de componentes, props e efeitos da trilha de React.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| CSS-in-JS com styled-components | `src/components/ui/*.js` |
| Tema com `ThemeProvider` (claro e escuro) | `src/styles/theme.js`, `src/App.jsx` |
| `useSyncExternalStore` para ouvir o navegador | `src/router.js`, `src/App.jsx` |
| Rotas por hash, sem React Router | `src/router.js` |
| Props transitórias (`$round`) | `src/components/ui/Card.js` |
| `keyframes` e `css` reaproveitáveis | `src/styles/motion.js` |
| `prefers-reduced-motion` | `calm` em `motion.js` |
| `key` para remontar um componente | `<main key={route}>` em `App.jsx` |
| Animação com `requestAnimationFrame` e sprites | `src/components/ui/Oneko.jsx` |

## 1. styled-components: CSS que é componente

Em vez de uma classe CSS num arquivo separado, o estilo vira um componente:

```js
export const CardImage = styled.img`
  width: 220px;
  height: ${({ $round }) => ($round ? '220px' : '320px')};
  object-fit: cover;
  box-shadow: ${({ theme }) => theme.shadow};
  border-radius: ${({ $round }) => ($round ? '50%' : '15px 0 15px 0')};
`
```

Dentro do template, `${...}` recebe uma função com as **props**. Duas delas aparecem aqui:

- `theme`: vem do `ThemeProvider`, sem precisar passar de componente em componente;
- `$round`: uma **prop transitória**. O `$` na frente diz ao styled-components para **não** repassar a prop ao `<img>` do HTML. Sem o `$`, o React avisaria que `round` não é um atributo válido de imagem.

Os jogos usam `<CardImage $round />` (capa redonda) e os filmes `<CardImage />` (pôster).

### Estilo que reage a outro componente

```js
${Card}:hover & {
  transform: translateY(-6px) rotate(${({ $round }) => ($round ? '6deg' : '-1.5deg')}) scale(1.03);
}
```

"Quando o `Card` em volta estiver com o mouse em cima, a imagem (`&`) sobe e gira um pouco." Dá para referenciar um styled-component dentro de outro como se fosse um seletor.

## 2. Tema claro e escuro

Os dois temas são objetos com **as mesmas chaves** e valores diferentes:

```js
export const lightTheme = { ...shared, text: '#6b6375', bg: '#fff', accent: '#aa3bff', ... }
export const darkTheme  = { ...shared, text: '#9ca3af', bg: '#16171d', accent: '#c084fc', ... }
```

E o `App` escolhe um conforme a preferência do sistema:

```jsx
function subscribeToColorScheme(onChange) {
  const media = window.matchMedia(darkQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function App() {
  const prefersDark = useSyncExternalStore(subscribeToColorScheme, () => window.matchMedia(darkQuery).matches)
  ...
  return (
    <ThemeProvider theme={prefersDark ? darkTheme : lightTheme}>
```

## 3. `useSyncExternalStore`: estado que mora fora do React

O tema do sistema e o endereço da página não são estado do React: eles moram no navegador. O hook `useSyncExternalStore` liga o React a uma fonte externa com duas funções:

| Função | Papel |
|---|---|
| `subscribe(onChange)` | Começa a ouvir mudanças e devolve uma função que para de ouvir |
| `getSnapshot()` | Lê o valor atual |

Quando a fonte avisa (`onChange`), o React chama o `getSnapshot` de novo e, se o valor mudou, renderiza. É a forma certa de fazer o que antes se fazia com `useState` + `useEffect` + `addEventListener`, sem esquecer de remover o ouvinte.

## 4. Um roteador em 20 linhas

```js
function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function currentPath() {
  const path = window.location.hash.replace(/^#/, '') || '/'
  // unknown routes fall back to Home
  return pages.some((p) => p.path === path) ? path : '/'
}

export function useRoute() {
  return useSyncExternalStore(subscribe, currentPath)
}
```

O mesmo hook, agora ouvindo o `hashchange`. Rotas por hash (`#/games`) funcionam em **qualquer** hospedagem estática, porque o servidor nunca vê o que vem depois do `#`: não precisa configurar fallback para `index.html`.

No `App`, a rota escolhe o componente num objeto, sem `switch`:

```jsx
const lists = {
  '/movies': MovieList,
  '/animated': AnimatedList,
  ...
}
const List = lists[route]
...
<main key={route}>{List ? <List /> : <Home />}</main>
```

O `key={route}` é um truque útil: quando a `key` muda, o React **descarta e recria** o elemento. Assim os cartões da página nova fazem a animação de entrada de novo.

## 5. Movimento com respeito

```js
export const calm = css`
  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
`
```

Algumas pessoas sentem enjoo ou tontura com animação na tela e pedem ao sistema operacional para reduzir movimento. O bloco `calm` é incluído em todo componente animado (`${calm}`), e o gato também confere essa preferência antes de andar.

## 6. O gato em pixel art

`Oneko.jsx` anima um gato que anda pelo topo dos cartões, pula de um para o outro e, no fim da escada, senta, dorme ou se lambe.

- **Sprite sheet:** uma imagem só (`cat-sprites.png`) com 25 quadros de 56 px. Cada pose é uma coordenada `[coluna, linha]`, e o quadro certo aparece mudando o `background-position`.
- **`image-rendering: pixelated`:** o navegador amplia sem borrar os pixels.
- **Máquina de estados:** a variável `phase` passa por `walk` → `crouch` → `jump` → `land` → `walk`... e `rest` nas pontas.
- **Física do pulo:** a função `arc` calcula a altura num instante `t` com gravidade constante, ou seja, uma parábola.
- **`useRef` em vez de estado:** a posição muda 60 vezes por segundo. Guardar isso em `useState` faria o React renderizar 60 vezes por segundo à toa; o componente escreve direto no `style` do elemento.

## Roteiro de leitura

1. `src/router.js`
2. `src/App.jsx`
3. `src/styles/theme.js` e `motion.js`
4. `src/components/ui/Card.js` e `MovieList.jsx`
5. `src/components/ui/Oneko.jsx`

## Desafios para evoluir

1. **Dados num arquivo:** as listas estão escritas à mão em JSX. Passe os filmes para um array de objetos e gere os cartões com `.map`. Quantas linhas somem?
2. **Botão de tema:** deixe a pessoa escolher claro/escuro e salve no `localStorage`, usando o sistema só quando não houver escolha.
3. **Busca:** um campo que filtra os cartões pelo título.
4. **Página 404:** hoje uma rota desconhecida volta para a Home. Mostre uma página "não encontrado".

## Perguntas para revisar

### 1. Para que serve o `$` em `$round`?
- [ ] Indica que a prop é obrigatória
- [x] Impede que a prop seja repassada para o elemento HTML
- [ ] Transforma a prop em variável CSS
- [ ] Liga a prop ao tema

**Explicação:** é uma prop transitória do styled-components: só o estilo enxerga, o `<img>` não recebe.

### 2. Por que as rotas por hash funcionam em qualquer hospedagem estática?
- [ ] Porque o hash é criptografado
- [x] Porque o servidor nunca recebe o que vem depois do `#`
- [ ] Porque o React Router está instalado
- [ ] Porque o Vite gera uma página por rota

**Explicação:** o servidor sempre entrega o mesmo `index.html`, e o JavaScript decide o que mostrar.

### 3. O que acontece quando a `key` de um elemento muda?
- [ ] Nada
- [ ] O React só atualiza as props
- [x] O React descarta o elemento e cria um novo
- [ ] O elemento fica invisível

**Explicação:** é assim que os cartões da nova página animam de novo ao trocar de rota.
