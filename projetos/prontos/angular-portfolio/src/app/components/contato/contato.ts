import { Component, inject } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

interface Canal {
  nome: Texto;
  valor: string;
  link: string;
  icone: string;
  novaAba?: boolean;
}

@Component({
  imports: [],
  selector: 'app-contato',
  styleUrl: './contato.css',
  templateUrl: './contato.html',
})
export class Contato {
  protected readonly idioma = inject(IdiomaService);

  protected readonly textos = {
    rotulo: { en: 'Contact', pt: 'Contato' },
    local: { en: 'Rio Grande do Sul, Brazil', pt: 'Rio Grande do Sul, Brasil' },
    enviarEmail: { en: 'Send an email', pt: 'Enviar e-mail' },
  } satisfies Record<string, Texto>;

  // Mesmos contatos do portfólio em madu.dev; para trocar um, basta editar o item da lista
  protected readonly email = 'madulpereira28@gmail.com';

  protected readonly canais: Canal[] = [
    {
      nome: { en: 'LinkedIn', pt: 'LinkedIn' },
      valor: 'in/madi-pereira',
      link: 'https://www.linkedin.com/in/madi-pereira',
      icone: 'assets/icones/linkedin.svg',
      novaAba: true,
    },
    {
      nome: { en: 'GitHub', pt: 'GitHub' },
      valor: 'madilima',
      link: 'https://github.com/madilima',
      icone: 'assets/icones/github.svg',
      novaAba: true,
    },
    {
      nome: { en: 'Email', pt: 'E-mail' },
      valor: this.email,
      link: `mailto:${this.email}`,
      icone: 'assets/icones/email.svg',
    },
    {
      nome: { en: 'WhatsApp', pt: 'WhatsApp' },
      valor: '+55 51 99904-0062',
      link: 'https://wa.me/5551999040062',
      icone: 'assets/icones/whatsapp.svg',
      novaAba: true,
    },
  ];
}
