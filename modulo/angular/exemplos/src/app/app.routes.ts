import { Routes } from '@angular/router';

/** Dados que cada rota de exemplo leva para o menu lateral. */
export interface DadosExemplo {
  capitulo: number;
  titulo: string;
  arquivo: string;
}

// Cada exemplo é carregado sob demanda (loadComponent/loadChildren): vira um arquivo .js separado no build
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cap02-ola-mundo' },
  {
    path: 'cap02-ola-mundo',
    title: 'Olá, mundo',
    loadComponent: () => import('./exemplos/cap02-ola-mundo'),
    data: { capitulo: 2, titulo: 'Olá, mundo', arquivo: 'cap02-ola-mundo.ts' },
  },
  {
    path: 'cap03-templates',
    title: 'Templates',
    loadComponent: () => import('./exemplos/cap03-templates'),
    data: { capitulo: 3, titulo: 'Templates e bindings', arquivo: 'cap03-templates.ts + .html' },
  },
  {
    path: 'cap03-componentes',
    title: 'Componentes',
    loadComponent: () => import('./exemplos/cap03-componentes'),
    data: { capitulo: 3, titulo: 'input, output, model', arquivo: 'cap03-componentes.ts' },
  },
  {
    path: 'cap04-contador',
    title: 'Signals',
    loadComponent: () => import('./exemplos/cap04-contador'),
    data: { capitulo: 4, titulo: 'Contador (signals)', arquivo: 'cap04-contador.ts' },
  },
  {
    path: 'cap04-lista-tarefas',
    title: 'Lista de tarefas',
    loadComponent: () => import('./exemplos/cap04-lista-tarefas'),
    data: { capitulo: 4, titulo: 'Lista de tarefas', arquivo: 'cap04-lista-tarefas.ts' },
  },
  {
    path: 'cap05-servicos',
    title: 'Serviços',
    loadComponent: () => import('./exemplos/cap05-servicos'),
    data: { capitulo: 5, titulo: 'Serviços e injeção', arquivo: 'cap05-servicos.ts + carrinho.ts' },
  },
  {
    path: 'cap05-http-cep',
    title: 'HTTP',
    loadComponent: () => import('./exemplos/cap05-http-cep'),
    data: { capitulo: 5, titulo: 'HTTP e busca de CEP', arquivo: 'cap05-http-cep.ts' },
  },
  {
    path: 'cap06-rxjs-busca',
    title: 'RxJS',
    loadComponent: () => import('./exemplos/cap06-rxjs-busca'),
    data: { capitulo: 6, titulo: 'RxJS: busca com debounce', arquivo: 'cap06-rxjs-busca.ts' },
  },
  {
    path: 'cap06-pipes-diretivas',
    title: 'Pipes e diretivas',
    loadComponent: () => import('./exemplos/cap06-pipes-diretivas'),
    data: { capitulo: 6, titulo: 'Pipes e diretivas', arquivo: 'cap06-pipes-diretivas.ts' },
  },
  {
    path: 'cap07-rotas',
    title: 'Rotas',
    loadChildren: () => import('./exemplos/cap07-rotas/rotas'),
    data: { capitulo: 7, titulo: 'Rotas, guard e resolver', arquivo: 'cap07-rotas/' },
  },
  {
    path: 'cap07-defer',
    title: '@defer',
    loadComponent: () => import('./exemplos/cap07-defer'),
    data: { capitulo: 7, titulo: '@defer (carregar depois)', arquivo: 'cap07-defer.ts' },
  },
  {
    path: 'cap08-reactive-forms',
    title: 'Reactive Forms',
    loadComponent: () => import('./exemplos/cap08-reactive-forms'),
    data: { capitulo: 8, titulo: 'Reactive Forms', arquivo: 'cap08-reactive-forms.ts + .html' },
  },
  {
    path: 'cap08-signal-forms',
    title: 'Signal Forms',
    loadComponent: () => import('./exemplos/cap08-signal-forms'),
    data: { capitulo: 8, titulo: 'Signal Forms', arquivo: 'cap08-signal-forms.ts + .html' },
  },
  { path: '**', redirectTo: 'cap02-ola-mundo' },
];
