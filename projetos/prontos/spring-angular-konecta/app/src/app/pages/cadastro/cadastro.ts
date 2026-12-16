import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Campo } from '../../components/campo/campo';
import { FotoPerfil } from '../../components/foto-perfil/foto-perfil';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Topo } from '../../components/topo/topo';
import { NovoUsuario, Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { textoOuNulo } from '../../shared/texto';

function formularioVazio(): NovoUsuario {
  return {
    nomeCompleto: '',
    email: '',
    apelido: '',
    dataNascimento: '',
    senha: '',
    imagemPerfil: null,
  };
}

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink, Topo, Janela, Campo, FotoPerfil, Icone],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  private readonly usuarioService = inject(UsuarioService);

  public usuario = formularioVazio();

  public readonly enviando = signal(false);
  public readonly erroGeral = signal<string | null>(null);
  /** Erros de cada campo. Ex.: { email: 'E-mail já cadastrado' } */
  public readonly erros = signal<Record<string, string>>({});
  /** Preenchido quando o cadastro dá certo, para mostrar a mensagem de sucesso. */
  public readonly usuarioCriado = signal<Usuario | null>(null);

  /** Quando a pessoa volta a digitar no campo, o erro dele some. */
  public limparErro(campo: string): void {
    const novosErros = { ...this.erros() };
    delete novosErros[campo];
    this.erros.set(novosErros);
  }

  public mostrarErroDaFoto(mensagem: string): void {
    this.erros.set({ ...this.erros(), imagemPerfil: mensagem });
  }

  public cadastrar(): void {
    this.erroGeral.set(null);
    this.erros.set({});
    this.enviando.set(true);

    const novoUsuario: NovoUsuario = {
      nomeCompleto: this.usuario.nomeCompleto.trim(),
      email: this.usuario.email.trim(),
      apelido: textoOuNulo(this.usuario.apelido),
      dataNascimento: this.usuario.dataNascimento,
      senha: this.usuario.senha,
      imagemPerfil: textoOuNulo(this.usuario.imagemPerfil),
    };

    this.usuarioService.cadastrar(novoUsuario).subscribe({
      next: (usuario) => {
        this.enviando.set(false);
        this.usuarioCriado.set(usuario);
        this.usuario = formularioVazio();
      },
      error: (erro: HttpErrorResponse) => {
        this.enviando.set(false);
        this.mostrarErro(erro);
      },
    });
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    const mensagem = mensagemDeErro(erro, 'Não foi possível concluir o cadastro.');

    // 409 = e-mail já cadastrado
    if (erro.status === 409) {
      this.erros.set({ email: mensagem });
      return;
    }

    const errosDaApi = errosDosCampos(erro);
    if (Object.keys(errosDaApi).length > 0) {
      this.erros.set(errosDaApi);
      return;
    }

    this.erroGeral.set(mensagem);
  }
}
