import { Component, inject } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

@Component({
  imports: [],
  selector: 'app-sobre',
  styleUrl: './sobre.css',
  templateUrl: './sobre.html',
})
export class Sobre {
  protected readonly idioma = inject(IdiomaService);

  protected readonly textos = {
    rotulo: { en: 'Full stack developer · Back-end focus', pt: 'Desenvolvedora full stack · Foco em back-end' },
    verProjetos: { en: 'View projects', pt: 'Ver projetos' },
    cvIngles: { en: 'Download CV in English (PDF)', pt: 'Baixar currículo em inglês (PDF)' },
    cvPortugues: { en: 'Download CV in Brazilian Portuguese (PDF)', pt: 'Baixar currículo em português (PDF)' },
    perfis: { en: 'Profiles', pt: 'Perfis' },
    local: { en: 'Rio Grande do Sul, Brazil', pt: 'Rio Grande do Sul, Brasil' },
    areas: { en: 'Areas I work in', pt: 'Áreas em que atuo' },
    foco: { en: 'Main focus', pt: 'Foco principal' },
    backEndTexto: {
      en: 'Business rules, REST APIs, databases and the logic that runs behind the screen.',
      pt: 'Regras de negócio, APIs REST, bancos de dados e a lógica que roda por trás da tela.',
    },
    backEndFerramentas: { en: 'Back-end tools', pt: 'Ferramentas de back-end' },
    frontEndTexto: {
      en: 'Responsive, user-focused web interfaces.',
      pt: 'Interfaces web responsivas e pensadas para quem usa.',
    },
    frontEndFerramentas: { en: 'Front-end tools', pt: 'Ferramentas de front-end' },
    dados: { en: 'Data', pt: 'Dados' },
    dadosTexto: {
      en: 'Organizing and analyzing data to support decisions.',
      pt: 'Organização e análise de dados para apoiar decisões.',
    },
    dadosFerramentas: { en: 'Data tools', pt: 'Ferramentas de dados' },
  } satisfies Record<string, Texto>;
}
