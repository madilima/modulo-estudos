import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SalvarComunidade } from '../../models/comunidade';
import { textoOuNulo } from '../../shared/texto';
import { AnexarFoto } from '../anexar-foto/anexar-foto';
import { CabecalhoComunidade } from '../cabecalho-comunidade/cabecalho-comunidade';
import { Campo } from '../campo/campo';
import { Icone } from '../icone/icone';

/**
 * Formulário de criar/editar comunidade (nome, descrição, foto e capa), com prévia do header.
 * Uso: <app-form-comunidade [inicial]="..." [salvando]="..." [erros]="..." (salvar)="..." (cancelar)="..." />
 */
@Component({
  selector: 'app-form-comunidade',
  imports: [FormsModule, AnexarFoto, CabecalhoComunidade, Campo, Icone],
  template: `
    <form ngNativeValidate (ngSubmit)="enviar()">
      <app-cabecalho-comunidade
        class="previa"
        [nome]="dados.nome"
        [descricao]="dados.descricao"
        [imagem]="dados.imagem"
        [capa]="dados.capa"
      />

      @if (erros()['geral']) {
        <p class="alerta" role="alert">{{ erros()['geral'] }}</p>
      }

      <div class="imagens">
        <div class="campo-imagem">
          <span class="rotulo">Capa do header</span>
          <div class="botoes-imagem">
            <app-anexar-foto
              [(foto)]="dados.capa"
              [ladoMaximo]="1600"
              [rotulo]="dados.capa ? 'Trocar capa' : 'Escolher capa'"
              (erro)="erroLocal = $event"
            />
            @if (dados.capa) {
              <button type="button" class="botao claro pequeno remover" (click)="dados.capa = null">
                <app-icone nome="delete" /> Remover
              </button>
            }
          </div>
          @if (erros()['capa']) {
            <small class="erro">{{ erros()['capa'] }}</small>
          }
        </div>

        <div class="campo-imagem">
          <span class="rotulo">Foto da comunidade</span>
          <div class="botoes-imagem">
            <app-anexar-foto
              [(foto)]="dados.imagem"
              [ladoMaximo]="400"
              [rotulo]="dados.imagem ? 'Trocar foto' : 'Escolher foto'"
              (erro)="erroLocal = $event"
            />
            @if (dados.imagem) {
              <button type="button" class="botao claro pequeno remover" (click)="dados.imagem = null">
                <app-icone nome="delete" /> Remover
              </button>
            }
          </div>
          @if (erros()['imagem']) {
            <small class="erro">{{ erros()['imagem'] }}</small>
          }
        </div>
      </div>

      @if (erroLocal) {
        <p class="alerta" role="alert">{{ erroLocal }}</p>
      }

      <app-campo rotulo="Nome" [obrigatorio]="true" [erro]="erros()['nome']">
        <input name="nome" maxlength="80" required [(ngModel)]="dados.nome" />
      </app-campo>

      <app-campo rotulo="Descrição" [erro]="erros()['descricao']">
        <textarea
          name="descricao"
          rows="3"
          maxlength="500"
          placeholder="Sobre o que é essa comunidade?"
          [(ngModel)]="dados.descricao"
        ></textarea>
      </app-campo>

      <div class="botoes">
        <button type="button" class="botao claro" (click)="cancelar.emit()">Cancelar</button>
        <button type="submit" class="botao" [disabled]="salvando() || !dados.nome.trim()">
          {{ salvando() ? 'Salvando...' : textoSalvar() }}
        </button>
      </div>
    </form>
  `,
  styles: `
    form {
      display: grid;
      gap: 1rem;
    }

    .previa {
      box-shadow: var(--sombra);
      border-color: var(--borda);
    }

    .imagens {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 1rem;
    }

    .campo-imagem {
      display: grid;
      align-content: start;
      gap: 0.35rem;
    }

    .campo-imagem .erro {
      color: var(--erro);
      font-size: 0.8rem;
    }

    .botoes-imagem {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .remover app-icone {
      color: var(--secundaria);
    }

    .botoes {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }
  `,
})
export class FormComunidade implements OnInit {
  public readonly inicial = input<SalvarComunidade | null>(null);
  public readonly salvando = input(false);
  public readonly erros = input<Record<string, string>>({});
  public readonly textoSalvar = input('Salvar');
  public readonly salvar = output<SalvarComunidade>();
  public readonly cancelar = output<void>();

  public dados: SalvarComunidade = { nome: '', descricao: '', imagem: null, capa: null };
  public erroLocal: string | null = null;

  public ngOnInit(): void {
    const inicial = this.inicial();
    if (inicial) {
      this.dados = { ...inicial, descricao: inicial.descricao ?? '' };
    }
  }

  public enviar(): void {
    this.erroLocal = null;
    this.salvar.emit({
      nome: this.dados.nome.trim(),
      descricao: textoOuNulo(this.dados.descricao),
      imagem: this.dados.imagem,
      capa: this.dados.capa,
    });
  }
}
