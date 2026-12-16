# HTML - Aula 10 - Variáveis CSS, transições e animações

---

Nesta aula vamos deixar o CSS mais fácil de manter e as páginas mais vivas:

- Variáveis CSS (*custom properties*) e um tema claro e escuro
- `transition`: animar a mudança entre dois estados
- `transform`: mover, girar e escalar sem bagunçar o layout
- `@keyframes` e `animation`: animações com várias etapas
- Respeitar quem prefere menos movimento

---

## Variáveis CSS

Em vez de repetir `#7b4fbf` em vinte lugares, declare uma vez:

```css
:root {
  --cor-primaria: #7b4fbf;
  --cor-fundo: #ffffff;
  --cor-texto: #2b2140;
  --raio: 12px;
  --espaco: 1rem;
}

.botao {
  background: var(--cor-primaria);
  border-radius: var(--raio);
  padding: calc(var(--espaco) / 2) var(--espaco);
}

.cartao {
  border-radius: var(--raio);
  padding: var(--espaco);
}
```

- O nome começa com `--`. O valor é lido com `var(--nome)`.
- `:root` é o elemento `<html>`: variáveis declaradas nele valem na página toda.
- `var(--nome, valor-padrao)` usa o padrão se a variável não existir.
- Diferente das variáveis do Sass, estas **existem no navegador**: mudam com media query, com classe e até pelo JavaScript.

### Variável local: variações de um componente

```css
.botao {
  --cor: var(--cor-primaria);
  background: var(--cor);
}

.botao--perigo {
  --cor: #b3261e; /* só redefine a variável; o resto do estilo é o mesmo */
}
```

### Tema claro e escuro

```css
:root {
  --cor-fundo: #ffffff;
  --cor-texto: #2b2140;
  color-scheme: light dark; /* barras de rolagem e campos acompanham */
}

@media (prefers-color-scheme: dark) {
  :root {
    --cor-fundo: #14101c;
    --cor-texto: #f2ecfa;
  }
}

/* Escolha manual, com um atributo trocado pelo JavaScript */
[data-tema="escuro"] {
  --cor-fundo: #14101c;
  --cor-texto: #f2ecfa;
}

body {
  background: var(--cor-fundo);
  color: var(--cor-texto);
}
```

Todo o site troca de tema mudando meia dúzia de variáveis. O [Caderno Tech](../../../site/src/styles/base.css) faz exatamente isso.

---

## Transições

`transition` anima a **mudança** de uma propriedade, de um estado para outro (normal → hover, fechado → aberto):

```css
.cartao {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cartao:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgb(0 0 0 / 0.12);
}
```

| Parte | Exemplo | Significa |
|-------|---------|-----------|
| propriedade | `transform`, `opacity`, `all` | o que animar |
| duração | `0.2s`, `300ms` | quanto tempo |
| curva | `ease`, `ease-out`, `linear`, `cubic-bezier(...)` | o ritmo |
| atraso | `0.1s` | quanto esperar para começar |

💡 Interface: entre 150 ms e 300 ms. Mais do que isso parece lento.

⚠️ Evite `transition: all`: anima até o que você não queria e pesa mais.

### O que anima bem

`transform` e `opacity` são as propriedades mais leves: o navegador não precisa recalcular o layout. Animar `width`, `height`, `top` ou `margin` faz a página inteira se reorganizar a cada quadro.

```css
/* ❌ pesado */
.menu { transition: left 0.3s; left: -300px; }
.menu.aberto { left: 0; }

/* ✅ leve */
.menu { transition: transform 0.3s; transform: translateX(-100%); }
.menu.aberto { transform: translateX(0); }
```

---

## `transform`

```css
transform: translateX(20px); /* move para a direita */
transform: translateY(-4px); /* sobe */
transform: scale(1.05); /* aumenta 5% */
transform: rotate(45deg); /* gira */
transform: translate(-50%, -50%); /* clássico para centralizar com position absolute */
transform: translateY(-4px) scale(1.02); /* combinados, aplicados em ordem */
```

O elemento muda de lugar **visualmente**, mas o espaço que ele ocupa no layout continua o mesmo. Por isso não empurra os vizinhos.

---

## Animações com `@keyframes`

Transição vai de A para B quando algo muda. **Animação** pode ter várias etapas, repetir e começar sozinha:

```css
@keyframes pulsar {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}

@keyframes aparecer {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes girar {
  to { transform: rotate(360deg); }
}

.notificacao { animation: pulsar 1.5s ease-in-out infinite; }
.cartao { animation: aparecer 0.4s ease-out both; }
.carregando { animation: girar 0.8s linear infinite; }
```

`animation: nome duração curva [atraso] [repetições] [direção] [preenchimento]`

| Valor | Faz |
|-------|-----|
| `infinite` / `3` | repete sempre / três vezes |
| `alternate` | vai e volta |
| `both` (ou `forwards`) | fica no estado final depois de terminar |
| `animation-delay: 0.1s` | espera antes de começar |

### Entrada em cascata

```css
.cartao { animation: aparecer 0.4s ease-out both; }
.cartao:nth-child(2) { animation-delay: 0.08s; }
.cartao:nth-child(3) { animation-delay: 0.16s; }
```

### Indicador de carregamento só com CSS

```html
<div class="carregando" role="status" aria-label="Carregando"></div>
```

```css
.carregando {
  width: 2rem;
  height: 2rem;
  border: 3px solid #e2d4f7;
  border-top-color: #7b4fbf;
  border-radius: 50%;
  animation: girar 0.8s linear infinite;
}
```

---

## Menos movimento para quem precisa

Algumas pessoas sentem tontura e enjoo com animações. O sistema operacional tem a opção "reduzir movimento", e o CSS consegue ler:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Coloque esse bloco em todo projeto que tiver animação.

---

## Conclusão

Variáveis CSS centralizam cores, espaços e raios e tornam temas triviais. Transições suavizam mudanças de estado; `@keyframes` cria animações com etapas. Anime de preferência `transform` e `opacity`, mantenha as durações curtas e respeite o `prefers-reduced-motion`.

---

## Try it out

1. Declare em `:root` as cores e o raio de um site e use só variáveis no resto do CSS.
2. Crie a versão escura com `prefers-color-scheme` e teste trocando o tema do sistema.
3. Faça um cartão que sobe 4 px e ganha sombra no hover, com transição de 200 ms.
4. Faça três cartões aparecerem em cascata ao abrir a página.
5. Ative "reduzir movimento" nas configurações de acessibilidade do sistema e confira que as animações param.
