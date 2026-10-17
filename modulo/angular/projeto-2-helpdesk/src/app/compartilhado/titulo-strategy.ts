import { inject, Service } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Junta o "title" de cada rota com o nome do app: "Chamados · Helpdesk". */
@Service({ autoProvided: false })
export class TituloHelpdesk extends TitleStrategy {
  private readonly titulo = inject(Title);

  override updateTitle(estado: RouterStateSnapshot) {
    const daRota = this.buildTitle(estado);
    this.titulo.setTitle(daRota ? `${daRota} · Helpdesk` : 'Helpdesk');
  }
}
