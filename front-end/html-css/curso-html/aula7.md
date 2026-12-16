# HTML - Aula 07 - Formulários

---

Formulários são o jeito de o usuário **mandar dados**: login, cadastro, busca, contato, checkout. Nesta aula vamos ver:

- A estrutura de um formulário e o papel de `action`, `method` e `name`
- `label` e por que ele é obrigatório
- Os tipos de `input`, `textarea`, `select`, checkbox e radio
- `fieldset` e `legend` para agrupar
- Validação nativa do HTML
- Estilizando campos e estados (`:focus`, `:invalid`, `:disabled`)

---

## Estrutura do formulário

```html
<form action="/contato" method="post">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" required />

  <button type="submit">Enviar</button>
</form>
```

| Atributo | Para que serve |
|----------|----------------|
| `action` | para onde os dados vão (a URL do servidor). Sem ele, vai para a própria página. |
| `method` | `get` (dados na URL, para buscas) ou `post` (dados no corpo, para cadastrar e enviar) |
| `name` | **o nome do dado**. Campo sem `name` não é enviado. |
| `id` | liga o campo ao `label` (`for="..."`) |

Com `method="get"`, uma busca por "flexbox" vira `/busca?q=flexbox`. Com `post`, os dados não aparecem na URL (o que **não** os torna secretos: a segurança vem do HTTPS).

---

## Label: sempre

O `label` diz o que o campo é. Ele é lido por leitores de tela e, de quebra, **clicar no label foca o campo** (ou marca o checkbox), aumentando a área de clique.

```html
<!-- jeito 1: for + id -->
<label for="email">E-mail</label>
<input id="email" name="email" type="email" />

<!-- jeito 2: campo dentro do label (dispensa o id) -->
<label>
  E-mail
  <input name="email" type="email" />
</label>
```

❌ `placeholder` **não substitui** o label: some ao digitar, costuma ter pouco contraste e nem todo leitor de tela anuncia. Use o placeholder só como exemplo de formato (`placeholder="nome@exemplo.com"`).

---

## Tipos de input

| `type` | Para | O que o navegador faz |
|--------|------|-----------------------|
| `text` | texto livre | — |
| `email` | e-mail | valida o formato; teclado com `@` no celular |
| `password` | senha | esconde os caracteres |
| `tel` | telefone | teclado numérico no celular (não valida formato) |
| `number` | números | setas, `min`, `max`, `step` |
| `date`, `time` | data, hora | seletor nativo |
| `search` | busca | botão de limpar em alguns navegadores |
| `url` | endereço | valida `https://...` |
| `checkbox` | sim/não, várias escolhas | |
| `radio` | **uma** escolha entre várias | mesmo `name` no grupo |
| `file` | enviar arquivo | `accept="image/*"` limita o tipo |
| `range` | controle deslizante | |
| `color` | escolher cor | |
| `hidden` | dado que vai junto sem aparecer | |

💡 Para CEP, CPF e cartão, use `type="text"` com `inputmode="numeric"`: mostra o teclado numérico **sem** as setas e sem tirar o zero à esquerda, como o `type="number"` faria.

---

## Textarea, select, checkbox e radio

```html
<label for="mensagem">Mensagem</label>
<textarea id="mensagem" name="mensagem" rows="5"></textarea>

<label for="assunto">Assunto</label>
<select id="assunto" name="assunto">
  <option value="">Escolha…</option>
  <option value="duvida">Dúvida</option>
  <option value="orcamento">Orçamento</option>
  <option value="outro">Outro</option>
</select>

<label>
  <input type="checkbox" name="novidades" value="sim" />
  Quero receber novidades
</label>
```

Radio: todos com o **mesmo `name`**, para o navegador saber que é um grupo e deixar marcar um só. Agrupe com `fieldset` e dê o título com `legend`:

```html
<fieldset>
  <legend>Como prefere o contato?</legend>
  <label><input type="radio" name="contato" value="email" checked /> E-mail</label>
  <label><input type="radio" name="contato" value="telefone" /> Telefone</label>
  <label><input type="radio" name="contato" value="whatsapp" /> WhatsApp</label>
</fieldset>
```

---

## Botões

```html
<button type="submit">Enviar</button> <!-- envia o formulário (padrão dentro de form) -->
<button type="button">Ver senha</button> <!-- não envia: para ações com JavaScript -->
<button type="reset">Limpar</button> <!-- volta aos valores iniciais (use com cuidado) -->
```

⚠️ Um `<button>` dentro de `<form>` sem `type` é `submit`. Botões de ação extra precisam de `type="button"`.

---

## Validação nativa

O HTML valida antes de enviar e mostra um balão de erro:

| Atributo | Exige |
|----------|-------|
| `required` | preenchimento |
| `minlength` / `maxlength` | tamanho do texto |
| `min` / `max` / `step` | faixa de números e datas |
| `pattern="[0-9]{5}-?[0-9]{3}"` | expressão regular (aqui, CEP) |
| `type="email"`, `type="url"` | formato |

```html
<label for="cep">CEP</label>
<input id="cep" name="cep" inputmode="numeric" pattern="[0-9]{5}-?[0-9]{3}" placeholder="00000-000" required />
```

Outros atributos úteis:

- `autocomplete="email"`, `"name"`, `"postal-code"`, `"new-password"`: o navegador preenche sozinho e o gerenciador de senhas entende os campos.
- `disabled`: o campo não pode ser usado **e não é enviado**.
- `readonly`: não pode ser editado, mas **é enviado**.

⚠️ Validação no navegador é para ajudar quem preenche. O servidor sempre valida de novo.

---

## Estilizando campos e estados

```css
input,
select,
textarea {
  font: inherit; /* campos não herdam a fonte da página por padrão */
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid #c9bfd9;
  border-radius: 8px;
}

input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid #b99be6;
  outline-offset: 1px;
  border-color: #7b4fbf;
}

/* :user-invalid só marca depois que a pessoa mexeu no campo (não fica tudo vermelho ao abrir) */
input:user-invalid {
  border-color: #b3261e;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

❌ Nunca remova o contorno de foco (`outline: none`) sem colocar outro no lugar: quem navega pelo teclado fica sem saber onde está.

---

## Conclusão

Um formulário bom tem: `label` em cada campo, `name` em tudo o que deve ser enviado, o `type` certo (que já dá validação e teclado adequado), agrupamento com `fieldset` quando faz sentido e estados de foco e erro visíveis. Na [aula de JavaScript sobre formulários](../../javascript/navegador/02-eventos-e-formularios.md), esses mesmos campos passam a ser lidos e validados pelo código.

---

## Try it out

Monte um formulário de **inscrição num curso** com:

1. Nome completo e e-mail (obrigatórios).
2. Telefone com teclado numérico.
3. Data de nascimento.
4. Turno em radio: manhã, tarde ou noite, dentro de um `fieldset`.
5. Um `select` com três cursos.
6. Checkbox "Li e aceito os termos", obrigatório.
7. Botão de enviar com `method="post"`.

Teste: tente enviar vazio, com e-mail errado e sem marcar os termos. Navegue só com o Tab e veja se o foco aparece em todos os campos.
