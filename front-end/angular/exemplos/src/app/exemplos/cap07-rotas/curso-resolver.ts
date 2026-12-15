import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { CatalogoCursos, Curso } from './cursos';

/**
 * Resolver: busca os dados ANTES de a rota abrir. O resultado chega no componente
 * como input() (graças ao withComponentInputBinding no app.config.ts).
 */
export const cursoResolver: ResolveFn<Curso> = async (rota) => {
  // ⚠️ inject() só funciona ANTES do primeiro await (depois dele, o erro é NG0203)
  const catalogo = inject(CatalogoCursos);
  const router = inject(Router);

  const curso = await catalogo.buscar(rota.paramMap.get('slug') ?? '');
  if (curso) return curso;
  // Curso inexistente: redireciona para a página de "não encontrado"
  return new RedirectCommand(router.parseUrl('/cap07-rotas/nao-encontrado'));
};
