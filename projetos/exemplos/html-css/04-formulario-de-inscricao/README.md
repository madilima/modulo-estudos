# Projeto 4 — Formulário de inscrição acessível

**Nível:** intermediário · **Tempo:** 3 a 5 horas

A inscrição para uma oficina: dados pessoais, nível, turma, interesses e aceite
das regras. Tudo é validado **pelo navegador e pelo CSS**, sem uma linha de
JavaScript.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| `label for` + `id` | todos os campos |
| `fieldset` e `legend` para agrupar | "Seus dados" e "Sobre a oficina" |
| Tipos de input: `email`, `tel`, `date`, `radio`, `checkbox` | o formulário inteiro |
| Validação nativa: `required`, `minlength`, `pattern`, `min`/`max`, `maxlength` | nome, celular, nascimento |
| `autocomplete` (o navegador preenche sozinho) | nome, e-mail e celular |
| `aria-describedby` (texto de ajuda lido pelo leitor de tela) | e-mail |
| `:user-invalid` e `:user-valid` | bordas vermelhas e verdes |
| `:has()` — o pai reage ao estado do filho | mensagens de erro e "pílulas" marcadas |
| `accent-color` | cor dos radios, checkboxes e calendário |
| `grid` com `repeat(auto-fit, minmax(240px, 1fr))` | e-mail e celular lado a lado |

## Validação sem JavaScript

1. Clique em **Garantir minha vaga** sem preencher nada: o navegador mostra o
   primeiro erro e não envia.
2. Digite um e-mail sem `@` e saia do campo: a borda fica vermelha e aparece a
   mensagem embaixo.

Isso funciona porque:

- `required`, `type="email"` e `pattern` dizem ao navegador o que é válido;
- `:user-invalid` só marca o campo **depois** que a pessoa interagiu com ele;
- `.campo:has(:user-invalid) .campo__erro { display: block; }` mostra a mensagem
  do campo certo.

> A validação do navegador melhora a experiência, mas **não substitui** a
> validação no servidor: qualquer pessoa pode desligá-la ou enviar dados direto.

## Acessibilidade em formulários

- Todo campo tem um `<label>` ligado a ele. *Placeholder* não substitui rótulo:
  some quando a pessoa começa a digitar.
- Grupos de radio e checkbox têm um título (`legend` ou `aria-labelledby`).
- O foco é bem visível (`:focus-visible` com anel colorido).
- Os obrigatórios são marcados com `*` e explicados no topo.

Teste: preencha o formulário inteiro só com o teclado (<kbd>Tab</kbd>,
<kbd>Espaço</kbd> e setas).

## Desafios

- Acrescente um campo de CPF com `pattern` e mensagem de erro.
- Faça a mensagem de "vagas esgotadas" aparecer quando a turma "Dia inteiro" for escolhida, usando `:has(option:checked)`.
- Coloque um contador visual de "passo 1 de 2" e divida o formulário em duas partes com `<details>`.
