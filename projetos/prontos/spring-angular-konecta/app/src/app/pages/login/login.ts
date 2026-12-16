import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Campo } from '../../components/campo/campo';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Topo } from '../../components/topo/topo';
import { DadosLogin } from '../../models/login';
import { AuthService } from '../../services/auth.service';
import { mensagemDeErro } from '../../shared/erro';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, Topo, Janela, Campo, Icone],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public dados: DadosLogin = { email: '', senha: '' };

  public readonly enviando = signal(false);
  public readonly erro = signal<string | null>(null);

  public entrar(): void {
    this.erro.set(null);
    this.enviando.set(true);

    const login = { email: this.dados.email.trim(), senha: this.dados.senha };

    this.authService.login(login).subscribe({
      next: (resposta) => {
        this.enviando.set(false);
        this.authService.salvarToken(resposta.accessToken);
        this.router.navigateByUrl(this.authService.paginaInicial());
      },
      error: (erro: HttpErrorResponse) => {
        this.enviando.set(false);
        this.dados.senha = '';
        this.erro.set(mensagemDeErro(erro, 'Não foi possível entrar.'));
      },
    });
  }
}
