import { Routes } from '@angular/router';
import { PROVEDORES_FORMULARIO } from '../compartilhado/formulario-material';
import { PROVEDORES_PAGINADOR } from '../compartilhado/paginador-pt';
import { alteracoesNaoSalvasGuard } from './alteracoes-guard';
import { chamadoResolver } from './chamado-resolver';
import { DetalheChamado } from './detalhe/detalhe-chamado';
import { ListaChamados } from './lista/lista-chamados';
import { NovoChamado } from './novo/novo-chamado';

const rotas: Routes = [
  {
    path: '',
    // providers na rota: valem para esta rota e as filhas (e só são carregados junto com elas)
    providers: [...PROVEDORES_FORMULARIO, ...PROVEDORES_PAGINADOR],
    children: [
      { path: '', component: ListaChamados, title: 'Chamados' },
      {
        path: 'novo',
        component: NovoChamado,
        canDeactivate: [alteracoesNaoSalvasGuard],
        title: 'Novo chamado',
      },
      {
        path: ':id',
        component: DetalheChamado,
        resolve: { chamado: chamadoResolver },
        // title também aceita uma função (um "resolver" de título)
        title: (rota) => `Chamado #${rota.paramMap.get('id')}`,
      },
    ],
  },
];

export default rotas;
