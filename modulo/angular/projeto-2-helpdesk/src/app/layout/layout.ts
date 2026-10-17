import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BancoFalso } from '../api/banco-falso';
import { ConfiguracaoApiFalsa } from '../api/backend-falso-interceptor';
import { Sessao } from '../auth/sessao';

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbar,
    MatButton,
    MatIconButton,
    MatIcon,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatDivider,
    MatSlideToggle,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export default class Layout {
  protected readonly sessao = inject(Sessao);
  protected readonly configuracaoApi = inject(ConfiguracaoApiFalsa);
  private readonly banco = inject(BancoFalso);
  private readonly documento = inject(DOCUMENT);

  protected restaurarDados() {
    this.banco.restaurar();
    this.documento.location.reload();
  }
}
