import { Component, inject } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

interface Emprego {
  area: Texto;
  cargo: Texto;
  empresa: string;
  periodo?: Texto;
  atual?: boolean;
  atividades: Texto[];
  tecnologias: string[];
}

@Component({
  imports: [],
  selector: 'app-experiencia',
  styleUrl: './experiencia.css',
  templateUrl: './experiencia.html',
})
export class Experiencia {
  protected readonly idioma = inject(IdiomaService);

  protected readonly textos = {
    rotulo: { en: 'Experience', pt: 'Experiência' },
    ferramentas: { en: 'Tools: ', pt: 'Ferramentas: ' },
  } satisfies Record<string, Texto>;

  // Conteúdo tirado do currículo, da mais recente para a mais antiga;
  // para adicionar uma experiência, basta incluir mais um item no começo da lista
  protected readonly experiencias: Emprego[] = [
    {
      area: { en: 'Full stack', pt: 'Full stack' },
      cargo: { en: 'Full Stack Development Intern', pt: 'Estagiária de Desenvolvimento Full Stack' },
      empresa: 'CWI Software',
      periodo: { en: '2026 – Present', pt: '2026 – Atual' },
      atual: true,
      atividades: [
        {
          en: 'Develop full stack web applications with Java on the back end, SQL for the database and Angular with TypeScript on the front end.',
          pt: 'Desenvolvo aplicações web full stack com Java no back-end, SQL no banco de dados e Angular com TypeScript no front-end.',
        },
        {
          en: 'Take part in the CWI Crescer training program, covering Java with Spring Boot, application security, DevOps and AI-assisted development.',
          pt: 'Participo do programa de formação CWI Crescer, com Java e Spring Boot, segurança de aplicações, DevOps e desenvolvimento assistido por IA.',
        },
        {
          en: 'Apply object-oriented programming and database fundamentals in hands-on projects.',
          pt: 'Aplico programação orientada a objetos e fundamentos de banco de dados em projetos práticos.',
        },
      ],
      tecnologias: ['Java', 'Spring Boot', 'SQL', 'Angular', 'TypeScript'],
    },
    {
      area: { en: 'Front-end', pt: 'Front-end' },
      cargo: { en: 'Freelance Front-End Developer', pt: 'Desenvolvedora Front-End Freelancer' },
      empresa: 'Diamovi',
      periodo: { en: '1 year', pt: '1 ano' },
      atividades: [
        {
          en: 'Built websites with JavaScript and TypeScript, focusing on usability, responsive design and user experience.',
          pt: 'Desenvolvi sites com JavaScript e TypeScript, com foco em usabilidade, design responsivo e experiência do usuário.',
        },
        {
          en: 'Took part in project planning and task organization, consistently meeting delivery deadlines.',
          pt: 'Participei do planejamento dos projetos e da organização das tarefas, cumprindo os prazos de entrega.',
        },
      ],
      tecnologias: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
    },
    {
      area: { en: 'Data', pt: 'Dados' },
      cargo: { en: 'Registration Assistant', pt: 'Assistente de Cadastro' },
      empresa: 'Portal Brasil',
      atividades: [
        {
          en: 'Maintained large datasets in SAP Business One and built reports and analyses in Power BI and Excel.',
          pt: 'Mantive grandes bases de dados no SAP Business One e criei relatórios e análises no Power BI e no Excel.',
        },
        {
          en: 'Reconciled data across systems and departments, finding and correcting discrepancies.',
          pt: 'Conciliei dados entre sistemas e departamentos, encontrando e corrigindo divergências.',
        },
      ],
      tecnologias: ['SAP Business One', 'Power BI', 'Excel'],
    },
  ];
}
