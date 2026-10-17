// Capítulo 7: rotas filhas, parâmetros, query params, guard, resolver e lazy loading.
// Este arquivo é carregado com loadChildren em app.routes.ts.
import { Routes } from '@angular/router';
import { adminGuard } from './guarda-admin';
import { cursoResolver } from './curso-resolver';
import { DetalheCurso } from './detalhe-curso';
import { LayoutCursos } from './layout-cursos';
import { ListaCursos } from './lista-cursos';
import { NaoEncontrado } from './nao-encontrado';

const rotas: Routes = [
  {
    path: '',
    component: LayoutCursos,
    children: [
      { path: '', component: ListaCursos, title: 'Cursos' },
      { path: 'nao-encontrado', component: NaoEncontrado, title: 'Curso não encontrado' },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./area-admin'),
        title: 'Área restrita',
      },
      // Rota com parâmetro: precisa vir DEPOIS das rotas fixas ('admin', 'nao-encontrado')
      {
        path: ':slug',
        component: DetalheCurso,
        resolve: { curso: cursoResolver },
        title: 'Detalhe do curso',
      },
    ],
  },
];

export default rotas;
