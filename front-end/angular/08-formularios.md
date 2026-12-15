# 8. Formulários

O Angular tem **três** jeitos de fazer formulários. Os três estão em `@angular/forms`:

| | **Signal Forms** | **Reactive Forms** | **Template-driven** |
|---|---|---|---|
| Desde | Angular 21 (estável no 22) | Angular 2 | Angular 2 |
| O modelo (os dados) | Um `signal` comum | `FormGroup` / `FormControl` | Propriedades da classe + `ngModel` |
| Validação | Um "schema" em TypeScript | Funções validadoras | Atributos no HTML (`required`) |
| Tipagem | Completa | Completa (desde o Angular 14) | Fraca |
| Onde aparece | **Projetos novos** | **A maioria dos projetos existentes** e bibliotecas como o Angular Material | Formulários bem simples, código antigo |
| Neste material | [Exemplo](exemplos/src/app/exemplos/cap08-signal-forms.ts) e Projeto 1 | [Exemplo](exemplos/src/app/exemplos/cap08-reactive-forms.ts) e Projeto 2 | Só esta página |

**Resposta direta:** para um formulário **novo**, use **Signal Forms**. Mas aprenda também **Reactive Forms**: é o que você vai encontrar na maioria das empresas.

---

## Template-driven (o mais simples, só para conhecer)

```ts
@Component({
  imports: [FormsModule],
  template: `
    <form #f="ngForm" (ngSubmit)="enviar()">
      <input name="nome" [(ngModel)]="nome" required minlength="3" />
      <button [disabled]="f.invalid">Enviar</button>
    </form>
  `,
})
export class Contato {
  protected nome = '';
}
```

Prático para um campo ou dois. Em formulários grandes, a lógica fica espalhada pelo HTML e é difícil de testar.

---

## Reactive Forms

O formulário é **montado em TypeScript** e ligado ao HTML por diretivas.

```ts
@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro.html',
})
export class Cadastro {
  // NonNullableFormBuilder: os tipos não incluem null e reset() volta ao valor inicial
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, cpfValidator]],          // validador próprio
    plano: this.fb.control<'basico' | 'pro'>('basico'),      // tipo explícito
    telefones: this.fb.array([this.fb.control('')]),         // lista de tamanho variável
    aceite: [false, Validators.requiredTrue],
  });

  protected enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched(); // mostra os erros de todos os campos
      return;
    }
    console.log(this.formulario.getRawValue()); // { nome: string, email: string, ... }
  }
}
```

```html
<form [formGroup]="formulario" (ngSubmit)="enviar()">
  <label>Nome <input formControlName="nome" /></label>
  @if (formulario.controls.nome.invalid && formulario.controls.nome.touched) {
    @if (formulario.controls.nome.hasError('required')) {
      <p class="erro">Informe o nome.</p>
    } @else {
      <p class="erro">Mínimo de 3 letras.</p>
    }
  }

  <fieldset formArrayName="telefones">
    @for (tel of formulario.controls.telefones.controls; track tel; let i = $index) {
      <input [formControlName]="i" />
    }
  </fieldset>

  <button type="submit">Enviar</button>
</form>
```

### Validadores

| Validador | Erro gerado |
|---|---|
| `Validators.required` | `required` |
| `Validators.requiredTrue` (checkbox) | `required` |
| `Validators.minLength(n)` / `maxLength(n)` | `minlength` / `maxlength` |
| `Validators.min(n)` / `max(n)` | `min` / `max` |
| `Validators.email` | `email` |
| `Validators.pattern(/regex/)` | `pattern` |

Um **validador próprio** é uma função que recebe o campo e devolve `null` (válido) ou um objeto com o erro:

```ts
export const cpfValidator: ValidatorFn = (controle) => {
  const valor = String(controle.value ?? '');
  if (!valor) return null;                    // vazio é problema do required
  return cpfEhValido(valor) ? null : { cpf: true };
};
```

### Estado de cada campo

| Propriedade | Significa |
|---|---|
| `valid` / `invalid` | Passou (ou não) nas validações |
| `touched` | A pessoa entrou e **saiu** do campo |
| `dirty` | A pessoa **alterou** o valor |
| `pending` | Um validador assíncrono está rodando |
| `value` / `getRawValue()` | O valor (o segundo inclui campos desabilitados) |
| `valueChanges` | Observable com cada mudança (use `toSignal` para levar ao template) |

O Angular também coloca **classes CSS** nos campos (`ng-invalid`, `ng-touched`, `ng-dirty`): `input.ng-invalid.ng-touched { border-color: red; }`.

> ⚠️ **Pegadinha encontrada no Projeto 2:** um `<form>` com só um `[formControl]` dentro, **sem** `[formGroup]`, não tem nenhuma diretiva tratando o `(ngSubmit)`. O navegador faz um envio "de verdade" e **recarrega a página**. Sempre use `[formGroup]` no `<form>` (ou trate o `(submit)` com `preventDefault()`).

> ⚠️ **Outra, com Angular Material:** os erros do `mat-form-field` também aparecem depois que o formulário foi **enviado**. Depois de salvar, `formulario.reset()` limpa os valores, mas o formulário continua "enviado" e o campo vazio aparece em vermelho. Use o `resetForm()` da diretiva (`#f="ngForm"` no `<form>`), que zera as duas coisas. Veja o [detalhe-chamado.ts](../../projetos/prontos/angular-helpdesk/src/app/chamados/detalhe/detalhe-chamado.ts).

Exemplo completo, com FormArray, validador de CPF e valor ao vivo: [cap08-reactive-forms.ts](exemplos/src/app/exemplos/cap08-reactive-forms.ts) + [.html](exemplos/src/app/exemplos/cap08-reactive-forms.html)

---

## Signal Forms

O **modelo é um signal comum**, e `form()` cria por cima dele uma árvore de campos com validação:

```ts
import { form, FormField, FormRoot, required, email, minLength, min, validate, hidden } from '@angular/forms/signals';

interface Cadastro {
  nome: string;
  email: string;
  idade: number;
  senha: string;
  confirmacao: string;
  temCupom: boolean;
  cupom: string;
}

@Component({
  imports: [FormField, FormRoot],
  templateUrl: './cadastro.html',
})
export class Cadastro {
  protected readonly modelo = signal<Cadastro>({ nome: '', email: '', idade: 18, senha: '', confirmacao: '', temCupom: false, cupom: '' });

  // segundo argumento: o "schema", as regras de cada campo
  protected readonly cadastro = form(this.modelo, (campo) => {
    required(campo.nome, { message: 'Informe o nome.' });
    minLength(campo.nome, 3, { message: 'Mínimo de 3 letras.' });
    email(campo.email, { message: 'E-mail inválido.' });
    min(campo.idade, 16, { message: 'Idade mínima: 16 anos.' });

    // regra que depende de OUTRO campo
    validate(campo.confirmacao, ({ value, valueOf }) =>
      value() !== valueOf(campo.senha) ? { kind: 'confirmacao', message: 'As senhas não conferem.' } : undefined,
    );

    // campo condicional: some (e deixa de ser obrigatório) quando temCupom é falso
    hidden(campo.cupom, ({ valueOf }) => !valueOf(campo.temCupom));
    required(campo.cupom, { when: ({ valueOf }) => valueOf(campo.temCupom) });
  });
}
```

```html
<form [formRoot]="cadastro">
  <label>Nome <input [formField]="cadastro.nome" /></label>
  @if (cadastro.nome().touched()) {
    @for (erro of cadastro.nome().errors(); track erro.kind) {
      <p class="erro">{{ erro.message }}</p>
    }
  }

  <label>Idade <input type="number" [formField]="cadastro.idade" /></label>  <!-- o modelo recebe um number -->

  <label><input type="checkbox" [formField]="cadastro.temCupom" /> Tenho cupom</label>
  @if (!cadastro.cupom().hidden()) {
    <label>Cupom <input [formField]="cadastro.cupom" /></label>
  }

  <button type="submit" [disabled]="cadastro().submitting()">Criar conta</button>
</form>
```

| Leitura | O que é |
|---|---|
| `cadastro.nome` | O campo (a "árvore" segue a forma do modelo) |
| `cadastro.nome()` | O **estado** do campo |
| `cadastro.nome().value()` | O valor (é um signal gravável) |
| `.valid()`, `.invalid()`, `.errors()` | Validação |
| `.touched()`, `.dirty()`, `.hidden()`, `.disabled()` | Estado de interação |
| `cadastro()` | O estado do formulário inteiro (`valid()`, `submitting()`, `reset()`...) |

### Validadores do Signal Forms

`required`, `minLength`, `maxLength`, `min`, `max`, `email`, `pattern`, `validate` (regra própria), `validateAsync` e `validateHttp` (regras que consultam o servidor). E para controlar o campo: `disabled`, `hidden`, `readonly`.

### Enviando

`[formRoot]` no `<form>` cuida do envio: impede o recarregamento da página, marca todos os campos como "tocados" (para os erros aparecerem) e, se tudo estiver válido, roda a `action` configurada no `form()`:

```ts
protected readonly cadastro = form(this.modelo, schema, {
  submission: {
    action: async (raiz) => {
      const resposta = await this.api.criarConta(raiz().value());
      if (resposta.emailJaExiste) {
        // erro "do servidor" aparece no próprio campo
        return { fieldTree: raiz.email, kind: 'servidor', message: 'Este e-mail já tem cadastro.' };
      }
      return undefined;
    },
  },
});
```

Enquanto a `action` roda, `cadastro().submitting()` é `true` (ótimo para o "Enviando...").

### Classes CSS nos campos

Diferente do Reactive Forms, o Signal Forms **não** coloca classes CSS nos campos por padrão. Você escolhe:

```ts
// app.config.ts
provideSignalFormsConfig({
  classes: {
    'campo-invalido': (campo) => campo.state().touched() && campo.state().invalid(),
  },
}),

// ou, para ter as mesmas classes do Reactive Forms (ng-invalid, ng-touched...):
provideSignalFormsConfig({ classes: NG_STATUS_CLASSES }), // de '@angular/forms/signals/compat'
```

### Dicas

- `form()` aceita **qualquer signal gravável**: um `model()` (filtros que o pai também enxerga, no [Projeto 1](../../projetos/prontos/angular-kanban/src/app/componentes/barra-filtros/barra-filtros.ts)) ou um `linkedSignal` (formulário de edição que "recomeça" quando recebe outra tarefa).
- Use `<select>`, `type="number"`, `type="checkbox"` e `type="date"` normalmente: o `[formField]` converte o valor para o tipo do modelo.
- Validações que dependem de regras do app (ex.: "esta coluna está cheia") podem ler serviços dentro do `validate`.

Exemplo completo, com erro "do servidor" e campo condicional: [cap08-signal-forms.ts](exemplos/src/app/exemplos/cap08-signal-forms.ts) + [.html](exemplos/src/app/exemplos/cap08-signal-forms.html)

---

## Boas práticas para qualquer formulário

- Todo campo tem um **rótulo** (`<label>` em volta ou `for`/`id`). Placeholder não é rótulo.
- Mostre o erro **depois** que a pessoa saiu do campo ou tentou enviar, não enquanto ela ainda digita a primeira letra.
- Mensagens específicas ("Mínimo de 3 letras"), não genéricas ("Campo inválido").
- Desabilite o botão **durante o envio** (evita duplo clique), não por o formulário estar inválido: um botão desabilitado não explica o que falta.
- Valide também no **servidor**. A validação do front é para a experiência da pessoa; quem garante as regras é o backend.

---

## Exercícios

1. Num Reactive Form, qual a diferença entre `touched` e `dirty`?
2. Escreva um validador para Reactive Forms que só aceite datas no futuro (`{ passado: true }` quando não).
3. Com Signal Forms, faça o campo `empresa` ficar desabilitado quando `tipo` for `'pessoa-fisica'`.
4. Por que este formulário recarrega a página ao enviar?
   ```html
   <form (ngSubmit)="salvar()">
     <input [formControl]="nome" />
     <button>Salvar</button>
   </form>
   ```
5. No [cap08-signal-forms.ts](exemplos/src/app/exemplos/cap08-signal-forms.ts), acrescente um campo `telefone` obrigatório com o formato `(51) 99999-9999`.

<details>
<summary>Ver respostas</summary>

1. `touched`: a pessoa entrou no campo e saiu dele (perdeu o foco). `dirty`: a pessoa mudou o valor. Um campo pode estar `touched` e não `dirty` (entrou e saiu sem digitar).
2. ```ts
   export const dataFuturaValidator: ValidatorFn = (controle) => {
     if (!controle.value) return null;
     const agora = new Date();
     // "AAAA-MM-DD" no horário LOCAL (toISOString() usaria UTC: à noite, no Brasil, já seria amanhã)
     const hoje = [agora.getFullYear(), agora.getMonth() + 1, agora.getDate()]
       .map((n) => String(n).padStart(2, '0'))
       .join('-');
     return controle.value > hoje ? null : { passado: true };
   };
   ```
   (O campo `type="date"` entrega o texto `"AAAA-MM-DD"`, que pode ser comparado como texto.)
3. ```ts
   disabled(campo.empresa, ({ valueOf }) => valueOf(campo.tipo) === 'pessoa-fisica');
   ```
4. Porque não há `[formGroup]` no `<form>`: nenhuma diretiva do Reactive Forms cuida do envio, o `(ngSubmit)` nunca dispara e o navegador faz o envio nativo (recarregando a página). Correção: usar um `FormGroup` com `[formGroup]` e `formControlName`, ou trocar por `(submit)="$event.preventDefault(); salvar()"`.
5. No modelo, `telefone: ''`. No schema:
   ```ts
   required(campo.telefone, { message: 'Informe o telefone.' });
   pattern(campo.telefone, /^\(\d{2}\) \d{4,5}-\d{4}$/, { message: 'Formato: (51) 99999-9999' });
   ```
   No HTML: `<input [formField]="cadastro.telefone" />` e `<app-erros-campo [estado]="cadastro.telefone()" />`.

</details>

---

⬅️ Anterior: [7. Rotas e carregamento sob demanda](07-rotas-e-carregamento.md) · ➡️ Próximo: [9. Testes, qualidade e deploy](09-testes-qualidade-deploy.md)
