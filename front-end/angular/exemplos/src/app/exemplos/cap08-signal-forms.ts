// Capítulo 8: Signal Forms (estável no Angular 22, o jeito recomendado para formulários novos).
// O "modelo" é um signal comum; form() cria por cima dele a árvore de campos com validação.
import { JsonPipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  hidden,
  min,
  minLength,
  ReadonlyFieldState,
  required,
  validate,
} from '@angular/forms/signals';
import { cpfEhValido } from '../compartilhado/validadores';

export interface Cadastro {
  nome: string;
  email: string;
  cpf: string;
  idade: number;
  senha: string;
  confirmacao: string;
  temCupom: boolean;
  cupom: string;
  aceite: boolean;
}

const VAZIO: Cadastro = {
  nome: '',
  email: '',
  cpf: '',
  idade: 18,
  senha: '',
  confirmacao: '',
  temCupom: false,
  cupom: '',
  aceite: false,
};

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms));

/** Mostra as mensagens de erro de um campo, só depois que ele foi "tocado" (a pessoa saiu dele). */
@Component({
  selector: 'app-erros-campo',
  template: `
    @if (estado().touched()) {
      @for (erro of estado().errors(); track erro.kind) {
        <p class="erro">{{ erro.message }}</p>
      }
    }
  `,
})
export class ErrosCampo {
  readonly estado = input.required<ReadonlyFieldState<unknown>>();
}

@Component({
  selector: 'app-signal-forms',
  imports: [FormField, FormRoot, JsonPipe, ErrosCampo],
  templateUrl: './cap08-signal-forms.html',
})
export default class SignalForms {
  protected readonly modelo = signal<Cadastro>({ ...VAZIO });
  protected readonly enviado = signal<Cadastro | null>(null);

  // O segundo argumento é o "schema": as regras de cada campo
  protected readonly cadastro = form(
    this.modelo,
    (campo) => {
      required(campo.nome, { message: 'Informe o nome.' });
      minLength(campo.nome, 3, { message: 'O nome precisa de 3 letras ou mais.' });

      required(campo.email, { message: 'Informe o e-mail.' });
      email(campo.email, { message: 'E-mail inválido.' });

      required(campo.cpf, { message: 'Informe o CPF.' });
      validate(campo.cpf, ({ value }) =>
        value() && !cpfEhValido(value()) ? { kind: 'cpf', message: 'CPF inválido.' } : undefined,
      );

      min(campo.idade, 16, { message: 'Idade mínima: 16 anos.' });

      required(campo.senha, { message: 'Crie uma senha.' });
      minLength(campo.senha, 8, { message: 'A senha precisa de 8 caracteres ou mais.' });
      // Validação que depende de OUTRO campo: valueOf() lê o valor dele
      validate(campo.confirmacao, ({ value, valueOf }) =>
        value() !== valueOf(campo.senha)
          ? { kind: 'confirmacao', message: 'As senhas não conferem.' }
          : undefined,
      );

      // Campo condicional: some quando "temCupom" é falso e só é obrigatório quando aparece
      hidden(campo.cupom, ({ valueOf }) => !valueOf(campo.temCupom));
      required(campo.cupom, {
        message: 'Digite o cupom.',
        when: ({ valueOf }) => valueOf(campo.temCupom),
      });

      required(campo.aceite, { message: 'É preciso aceitar os termos.' });
    },
    {
      // Roda no envio, só se o formulário estiver válido. Erros devolvidos aqui aparecem no campo.
      submission: {
        action: async (raiz) => {
          await esperar(800); // simula o servidor
          if (raiz.email().value() === 'ja@existe.com') {
            return { fieldTree: raiz.email, kind: 'servidor', message: 'Este e-mail já tem cadastro.' };
          }
          this.enviado.set(raiz().value());
          return undefined;
        },
      },
    },
  );

  protected limpar() {
    this.cadastro().reset({ ...VAZIO });
  }
}
