// Dados de exemplo para as rotas dinâmicas. Num projeto real viriam de um
// banco de dados ou de um CMS.
export type Curso = { slug: string; titulo: string; horas: number; resumo: string };

export const CURSOS: Curso[] = [
  { slug: "react", titulo: "React", horas: 35, resumo: "Componentes, estado, hooks e React 19." },
  { slug: "nextjs", titulo: "Next.js", horas: 30, resumo: "React no servidor, rotas por pastas e cache." },
  { slug: "cobol", titulo: "COBOL", horas: 40, resumo: "Batch, arquivos, balance line e mainframe." },
];

export function buscarCurso(slug: string): Curso | undefined {
  return CURSOS.find((curso) => curso.slug === slug);
}
