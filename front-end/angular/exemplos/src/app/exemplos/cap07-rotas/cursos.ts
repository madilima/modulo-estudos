import { Service, signal } from '@angular/core';

export interface Curso {
  slug: string;
  titulo: string;
  horas: number;
  nivel: 'básico' | 'intermediário';
  resumo: string;
}

const CURSOS: Curso[] = [
  { slug: 'angular', titulo: 'Angular', horas: 40, nivel: 'intermediário', resumo: 'Componentes, signals, rotas e formulários.' },
  { slug: 'typescript', titulo: 'TypeScript', horas: 12, nivel: 'básico', resumo: 'Tipos, interfaces, genéricos e classes.' },
  { slug: 'rxjs', titulo: 'RxJS', horas: 16, nivel: 'intermediário', resumo: 'Observables e operadores.' },
  { slug: 'html-css', titulo: 'HTML e CSS', horas: 20, nivel: 'básico', resumo: 'A base de toda página web.' },
];

/** "API" de cursos. buscar() demora um pouco, como uma requisição de verdade. */
@Service()
export class CatalogoCursos {
  listar(): Curso[] {
    return CURSOS;
  }

  async buscar(slug: string): Promise<Curso | undefined> {
    await new Promise((resolver) => setTimeout(resolver, 300));
    return CURSOS.find((curso) => curso.slug === slug);
  }
}

/** Login de mentira, só para o guard ter o que conferir. */
@Service()
export class SessaoDemo {
  readonly logado = signal(false);
}
