import { Component, inject } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

interface Formacao {
  tipo: Texto;
  titulo: Texto;
  instituicao: string;
  detalhe?: Texto;
  emAndamento: boolean;
  descricao?: Texto;
  niveis?: Nivel[];
}

interface Nivel {
  idioma: Texto;
  nivel: Texto;
}

interface Curso {
  titulo: Texto;
  escola: string;
  emAndamento?: boolean;
  topicos?: string[];
}

interface GrupoDeCursos {
  nome: Texto;
  icone: 'banco' | 'codigo' | 'dados';
  cursos: Curso[];
}

@Component({
  imports: [],
  selector: 'app-educacao',
  styleUrl: './educacao.css',
  templateUrl: './educacao.html',
})
export class Educacao {
  protected readonly idioma = inject(IdiomaService);

  protected readonly textos = {
    rotulo: { en: 'Education', pt: 'Formação' },
    cursosTecnicos: { en: 'Technical training', pt: 'Cursos técnicos' },
    emAndamento: { en: 'In progress', pt: 'Em andamento' },
    concluido: { en: 'Completed', pt: 'Concluído' },
    topicos: { en: 'Topics: ', pt: 'Tópicos: ' },
    niveis: { en: 'Proficiency levels', pt: 'Níveis de proficiência' },
  } satisfies Record<string, Texto>;

  // Conteúdo tirado do currículo; para adicionar um curso, basta incluir mais um item no grupo certo

  // Formação principal
  protected readonly formacoes: Formacao[] = [
    {
      tipo: { en: 'Undergraduate degree', pt: 'Graduação' },
      titulo: { en: 'Systems Analysis and Development', pt: 'Análise e Desenvolvimento de Sistemas' },
      instituicao: 'Unisinos',
      detalhe: { en: 'Expected graduation 12/2027', pt: 'Conclusão prevista em 12/2027' },
      emAndamento: true,
      descricao: {
        en: 'The academic foundation for my work as a full stack developer, with a growing focus on the back end.',
        pt: 'A base acadêmica do meu trabalho como desenvolvedora full stack, com foco crescente no back-end.',
      },
    },
    {
      tipo: { en: 'Training program', pt: 'Programa de formação' },
      titulo: { en: 'CWI Crescer · Level 1', pt: 'CWI Crescer · Nível 1' },
      instituicao: 'CWI Software',
      detalhe: { en: '29th edition · 200h · Jul – Aug 2026', pt: '29ª edição · 200h · jul – ago 2026' },
      emAndamento: false,
      descricao: {
        en: 'Object-oriented programming, databases, HTML/CSS and JavaScript, practiced in hands-on projects.',
        pt: 'Programação orientada a objetos, bancos de dados, HTML/CSS e JavaScript, praticados em projetos.',
      },
    },
    {
      tipo: { en: 'Languages', pt: 'Idiomas' },
      titulo: { en: 'English and Spanish', pt: 'Inglês e Espanhol' },
      instituicao: 'Eagle',
      emAndamento: true,
      niveis: [
        { idioma: { en: 'English', pt: 'Inglês' }, nivel: { en: 'Professional (C1)', pt: 'Profissional (C1)' } },
        { idioma: { en: 'Spanish', pt: 'Espanhol' }, nivel: { en: 'Intermediate', pt: 'Intermediário' } },
      ],
    },
  ];

  // Cursos técnicos, separados como as trilhas do sobre (back-end primeiro)
  protected readonly grupos: GrupoDeCursos[] = [
    {
      nome: { en: 'Back-end & databases', pt: 'Back-end e bancos de dados' },
      icone: 'banco',
      cursos: [
        { titulo: { en: 'Java', pt: 'Java' }, escola: 'Rocketseat' },
        { titulo: { en: 'SQL', pt: 'SQL' }, escola: 'Rocketseat' },
        { titulo: { en: 'Database Fundamentals', pt: 'Fundamentos de Banco de Dados' }, escola: 'Udemy' },
      ],
    },
    {
      nome: { en: 'Full stack & front-end', pt: 'Full stack e front-end' },
      icone: 'codigo',
      cursos: [
        {
          titulo: { en: 'Full Stack Development', pt: 'Desenvolvimento Full Stack' },
          escola: 'Rocketseat',
          topicos: ['Java', 'JavaScript', 'TypeScript', 'React'],
        },
        { titulo: { en: 'React', pt: 'React' }, escola: 'Rocketseat' },
        { titulo: { en: 'QA: Test Planning', pt: 'QA: Planejamento de Testes' }, escola: 'Alura' },
      ],
    },
    {
      nome: { en: 'Data', pt: 'Dados' },
      icone: 'dados',
      cursos: [
        { titulo: { en: 'Data Analysis', pt: 'Análise de Dados' }, escola: 'Rocketseat', emAndamento: true },
        { titulo: { en: 'Power BI', pt: 'Power BI' }, escola: 'Data Science Academy', emAndamento: true },
        { titulo: { en: 'Advanced Excel', pt: 'Excel Avançado' }, escola: 'Udemy' },
      ],
    },
  ];
}
