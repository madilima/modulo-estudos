# HTML - Aula 11 - Do zero ao ar: acessibilidade, SEO e publicação

---

Esta aula fecha o módulo juntando tudo numa página completa e mostrando o que falta para ela estar **pronta de verdade**:

- Um roteiro para construir uma página do zero
- O `<head>` completo: meta tags, SEO e compartilhamento
- Checklist de acessibilidade
- Imagens: formatos, tamanho e carregamento preguiçoso
- Organização do CSS
- Publicar no GitHub Pages

---

## Roteiro para construir qualquer página

1. **Conteúdo primeiro.** Escreva o HTML só com o conteúdo, sem CSS. A página tem que fazer sentido assim, lida de cima para baixo.
2. **Semântica.** `header`, `nav`, `main`, `section` com título, `article`, `footer`. Um único `h1`; os títulos descem em ordem (`h2`, depois `h3`).
3. **Base do CSS.** `box-sizing`, fonte, cores em variáveis, imagens responsivas.
4. **Celular primeiro.** Estilize para a tela pequena; acrescente `@media (min-width: ...)` para as maiores.
5. **Layout com Grid, componentes com Flexbox.**
6. **Estados.** `:hover`, `:focus-visible`, `:disabled`, mensagens de erro.
7. **Revisão.** Teclado, leitor de tela, Lighthouse, telas de vários tamanhos.

### CSS base para todo projeto

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: var(--cor-texto);
  background: var(--cor-fundo);
}

img,
svg,
video {
  display: block;
  max-width: 100%;
  height: auto;
}

input,
button,
select,
textarea {
  font: inherit;
}

h1,
h2,
h3 {
  line-height: 1.2;
  text-wrap: balance; /* quebra os títulos em linhas de tamanho parecido */
}
```

---

## O `<head>` completo

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <title>Ateliê Lilás — Cerâmica feita à mão em Porto Alegre</title>
    <meta name="description" content="Peças de cerâmica feitas à mão, cursos de modelagem e encomendas personalizadas em Porto Alegre." />

    <!-- Como o link aparece ao ser compartilhado (WhatsApp, LinkedIn, redes) -->
    <meta property="og:title" content="Ateliê Lilás" />
    <meta property="og:description" content="Cerâmica feita à mão em Porto Alegre." />
    <meta property="og:image" content="https://exemplo.com/compartilhar.jpg" />
    <meta property="og:type" content="website" />

    <link rel="icon" href="favicon.svg" type="image/svg+xml" />
    <meta name="theme-color" content="#7b4fbf" />
    <link rel="stylesheet" href="css/estilo.css" />
  </head>
```

| Tag | Para quê |
|-----|----------|
| `lang="pt-BR"` | leitores de tela usam a pronúncia certa; tradutores sabem o idioma |
| `<title>` | o texto da aba e o **título azul no Google**. Único por página, até ~60 caracteres |
| `description` | o texto embaixo do título no Google. Até ~155 caracteres |
| `og:*` | o cartão de prévia quando o link é compartilhado |
| `theme-color` | a cor da barra do navegador no celular |

### SEO em poucas regras

- Um `h1` por página, descrevendo o assunto dela.
- Títulos em ordem e com palavras que as pessoas buscariam.
- Texto de link que diz aonde vai: "veja os **horários dos cursos**", e não "clique aqui".
- `alt` nas imagens.
- Página rápida e boa no celular (o Google usa a versão mobile para ranquear).

---

## Checklist de acessibilidade

- [ ] `lang` no `<html>`.
- [ ] Toda imagem tem `alt`. Imagem decorativa tem `alt=""` (vazio, para o leitor de tela pular).
- [ ] Todo campo tem `label`.
- [ ] Ações são `<button>`; navegação é `<a href>`. Nada de `div` clicável.
- [ ] Dá para usar a página inteira só com **Tab, Enter, Espaço e setas**, e o foco é sempre visível.
- [ ] Contraste do texto de pelo menos **4,5:1** (texto grande: 3:1). O DevTools mostra ao inspecionar uma cor.
- [ ] Informação não depende só de cor ("campos em vermelho são obrigatórios" ❌; use também um texto ou ícone).
- [ ] Um link "Pular para o conteúdo" no topo, para quem navega pelo teclado.
- [ ] Animações respeitam `prefers-reduced-motion`.
- [ ] Zoom de 200% não quebra o layout.

```html
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
...
<main id="conteudo">
```

```css
.pular {
  position: absolute;
  left: 1rem;
  top: -100px;
}

.pular:focus {
  top: 1rem; /* só aparece quando recebe foco pelo Tab */
}
```

---

## Imagens

```html
<img
  src="img/vaso-600.webp"
  srcset="img/vaso-600.webp 600w, img/vaso-1200.webp 1200w"
  sizes="(min-width: 768px) 50vw, 100vw"
  width="600"
  height="400"
  alt="Vaso de cerâmica lilás com textura de linhas"
  loading="lazy"
/>
```

- **Formato:** fotos em **WebP** ou AVIF (bem menores que JPG); ícones e logos em **SVG**.
- **Tamanho:** não use uma foto de 4000 px num espaço de 600 px. `srcset` oferece versões e o navegador escolhe a adequada para a tela.
- **`width` e `height`:** reservam o espaço antes de a imagem carregar e evitam que a página "pule".
- **`loading="lazy"`:** carrega só quando a imagem está perto de aparecer. ⚠️ Não use na imagem principal do topo.

---

## Organizando o CSS

Para um site pequeno, um arquivo bem dividido em seções já resolve:

```css
/* 1. Variáveis (:root) */
/* 2. Base (reset, body, títulos, links) */
/* 3. Layout (container, grid da página) */
/* 4. Componentes (botão, cartão, menu, formulário) */
/* 5. Utilitários (.visualmente-oculto, .centro) */
```

Nomes de classe pelo **papel**, não pela aparência: `.botao-principal`, e não `.botao-roxo` (que fica errado no dia em que o botão mudar de cor). Um padrão de nomes muito usado é o **BEM**: `.cartao`, `.cartao__titulo`, `.cartao--destaque`.

---

## Publicando no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos (o `index.html` na raiz).
2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em um ou dois minutos o site está em `https://seu-usuario.github.io/nome-do-repositorio/`.

⚠️ Num site publicado numa subpasta, caminhos começando com `/` (`/css/estilo.css`) apontam para a raiz do domínio e quebram. Use caminhos relativos (`css/estilo.css`).

Alternativas igualmente gratuitas: Netlify e Vercel (arraste a pasta ou conecte o repositório).

---

## Testando antes de entregar

| Ferramenta | Onde | O que mostra |
|------------|------|--------------|
| **Lighthouse** | DevTools → Lighthouse | notas de desempenho, acessibilidade, boas práticas e SEO, com o que corrigir |
| Modo dispositivo | DevTools → ícone de celular | a página em várias larguras |
| Teclado | Tab pela página toda | foco visível, ordem lógica, nada inacessível |
| Validador do W3C | validator.w3.org | HTML com erro de estrutura |
| Leitor de tela | VoiceOver (Cmd+F5 no Mac), NVDA (Windows) | como a página é ouvida |

---

## Projeto final do módulo

Construa a página de um **pequeno negócio** (ateliê, cafeteria, estúdio, professora particular) com:

1. Cabeçalho com logo e menu que vira coluna no celular.
2. Seção principal (*hero*) com título, texto e botão de chamada.
3. Grade de serviços ou produtos com `auto-fill` e `minmax`.
4. Seção "Sobre" com imagem e texto lado a lado no desktop.
5. Formulário de contato acessível (aula 7).
6. Rodapé com contatos e redes.
7. Variáveis de cor, tema escuro e uma animação de entrada que respeite `prefers-reduced-motion`.
8. `<head>` completo e nota acima de 90 no Lighthouse em acessibilidade e SEO.
9. Publicada no GitHub Pages.

Para referência, os projetos [Página Lorem](../../../projetos/exemplos/html-css-atividades/pagina_lorem/) e o [portfólio da trilha fullstack](../trilha-fullstack/aula01/exercicio03/) mostram páginas completas feitas neste módulo.

---

## Conclusão

Uma página pronta não é só uma página bonita: ela tem a estrutura certa, carrega rápido, aparece bem no Google e no compartilhamento, funciona no teclado e no leitor de tela, e está publicada. Com HTML e CSS você já consegue entregar tudo isso. O próximo passo é dar comportamento à página com [JavaScript no navegador](../../javascript/navegador/README.md).
