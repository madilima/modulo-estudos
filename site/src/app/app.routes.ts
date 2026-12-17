import { Routes } from '@angular/router';
import { PaginaIdiomas } from './paginas/idiomas';
import { PaginaInicio } from './paginas/inicio';
import { PaginaJogar } from './paginas/jogar';
import { PaginaLaboratorio } from './paginas/laboratorio';
import { PaginaLeitura } from './paginas/leitura';
import { PaginaLinguagens } from './paginas/linguagens';
import { PaginaMeuEstudo } from './paginas/meu-estudo';
import { PaginaPlayground } from './paginas/playground';
import { PaginaSnippets } from './paginas/snippets';
import { PaginaTrilha } from './paginas/trilha';

/**
 * As páginas do Caderno Tech. Os parâmetros (:trilha, :apelido, :demo) chegam
 * aos componentes como inputs, graças ao withComponentInputBinding().
 */
export const routes: Routes = [
  { path: '', component: PaginaInicio },
  { path: 'linguagens', component: PaginaLinguagens },
  { path: 'snippets', component: PaginaSnippets },
  { path: 'playground', component: PaginaPlayground },
  { path: 'laboratorio', component: PaginaLaboratorio },
  { path: 'idiomas', component: PaginaIdiomas },
  { path: 'meu-estudo', component: PaginaMeuEstudo },
  { path: 'trilha/:trilha', component: PaginaTrilha },
  { path: 'leitura/:apelido', component: PaginaLeitura },
  { path: 'jogar/:demo', component: PaginaJogar },
  { path: '**', redirectTo: '' },
];
