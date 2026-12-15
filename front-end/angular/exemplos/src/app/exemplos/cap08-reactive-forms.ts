// Capítulo 8: Reactive Forms (o formulário "clássico" do Angular, muito usado em projetos existentes).
// O formulário é montado em TypeScript (FormGroup/FormControl/FormArray) e ligado ao HTML por diretivas.
import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { cpfValidator } from '../compartilhado/validadores';

const TELEFONE = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './cap08-reactive-forms.html',
})
export default class ReactiveForms {
  // NonNullableFormBuilder: reset() volta ao valor inicial, e os tipos não incluem null
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, cpfValidator]],
    plano: this.fb.control<'basico' | 'pro'>('basico'),
    telefones: this.fb.array([this.fb.control('', Validators.pattern(TELEFONE))]),
    aceite: [false, Validators.requiredTrue],
  });

  protected readonly telefones = this.formulario.controls.telefones;

  // valueChanges é um Observable; toSignal transforma em signal para usar no template
  protected readonly valorAtual = toSignal(this.formulario.valueChanges, {
    initialValue: this.formulario.getRawValue(),
  });

  protected readonly tentouEnviar = signal(false);
  protected readonly enviado = signal<unknown>(null);

  /** Mostra o erro só depois que a pessoa mexeu no campo ou tentou enviar. */
  protected mostrarErro(nome: 'nome' | 'email' | 'cpf' | 'aceite') {
    const campo = this.formulario.controls[nome];
    return campo.invalid && (campo.touched || this.tentouEnviar());
  }

  protected adicionarTelefone() {
    this.telefones.push(this.fb.control('', Validators.pattern(TELEFONE)));
  }

  protected removerTelefone(posicao: number) {
    this.telefones.removeAt(posicao);
  }

  protected enviar() {
    this.tentouEnviar.set(true);
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    this.enviado.set(this.formulario.getRawValue());
    this.formulario.reset();
    this.tentouEnviar.set(false);
  }
}
