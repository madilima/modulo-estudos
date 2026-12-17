# Projeto 3 — Landing page responsiva

**Nível:** intermediário · **Tempo:** 4 a 6 horas

A página de apresentação de um app de tarefas fictício, o **Foco**: cabeçalho
fixo, hero com chamada, cartões de recursos, tabela de planos, depoimentos e
rodapé. Funciona do celular ao monitor grande.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| **Mobile first** com `@media (min-width: 768px)` | fim do `style.css` |
| Flexbox: `flex-direction`, `justify-content`, `gap` | cabeçalho, hero e planos |
| `flex-wrap` + `flex: 1 1 260px` (responsivo sem media query) | cartões e depoimentos |
| `margin-top: auto` para alinhar botões no fim | planos |
| `position: sticky` | cabeçalho |
| `position: absolute` + `transform: translateX(-50%)` | selo "Mais escolhido" |
| `clamp()` para fonte fluida | `h1` e títulos de seção |
| `min()` para largura do container | `.container` |
| Metodologia BEM (`bloco__elemento--modificador`) | nomes das classes |
| Link "pular para o conteúdo" | topo da página (aparece com <kbd>Tab</kbd>) |
| `prefers-reduced-motion` | fim do `style.css` |

## Mobile first

Começar pelo celular força a pensar no essencial: uma coluna, textos legíveis e
botões grandes. Depois, cada `@media (min-width: ...)` só **acrescenta** o que
muda. O contrário (começar no desktop e usar `max-width` para desfazer) costuma
gerar mais CSS e mais conflitos.

Teste: abra a página, aperte <kbd>F12</kbd> e ative o modo de dispositivo
(o ícone de celular). Vá diminuindo a largura e veja onde o layout muda.

## O truque dos cartões

```css
.cartoes { display: flex; flex-wrap: wrap; gap: 20px; }
.cartao  { flex: 1 1 260px; }
```

Cada cartão quer ter 260px (`flex-basis`), pode crescer para dividir a sobra
(`flex-grow: 1`) e pode encolher (`flex-shrink: 1`). Se três não cabem numa
linha, o terceiro desce. É responsivo sem nenhuma media query.

## Nomes de classe com BEM

- **Bloco:** um componente independente (`.plano`, `.hero`).
- **Elemento:** uma parte do bloco, separada por `__` (`.plano__selo`).
- **Modificador:** uma variação, separada por `--` (`.plano--destaque`, `.botao--contorno`).

Assim dá para saber, só pelo nome, de onde vem e o que faz cada classe.

## Desafios

- Faça um menu "hambúrguer" para o celular usando `<details>` e `<summary>` (sem JavaScript).
- Acrescente uma seção de perguntas frequentes, também com `<details>`.
- Troque a cor principal mudando só a variável `--cor` e confira se tudo acompanha.
