import { Routes } from '@angular/router';
import { autenticadoGuard, visitanteGuard } from './auth/guards';

export const routes: Routes = [
  {
    path: 'entrar',
    canActivate: [visitanteGuard],
    loadComponent: () => import('./paginas/entrar/entrar'),
    title: 'Entrar',
  },
  {
    // Rota "casca": barra superior + menu. Tudo aqui dentro exige login.
    path: '',
    loadComponent: () => import('./layout/layout'),
    canActivate: [autenticadoGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'painel' },
      { path: 'painel', loadComponent: () => import('./paginas/painel/painel'), title: 'Painel' },
      // Uma "feature" inteira carregada sob demanda, com as suas próprias rotas
      { path: 'chamados', loadChildren: () => import('./chamados/chamados.routes') },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./paginas/nao-encontrada/nao-encontrada'),
    title: 'Página não encontrada',
  },
];
