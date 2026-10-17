import { Tarefa } from '../modelos';
import { somarDias } from '../utils/datas';

/** Tarefas iniciais, com prazos relativos a "hoje" (para sempre ter atrasadas e próximas). */
export function tarefasDeExemplo(hoje: Date): Tarefa[] {
  const criadaEm = hoje.toISOString();
  const base = { descricao: '', etiquetas: [] as string[], criadaEm };
  return [
    { ...base, id: 'ex-1', titulo: 'Configurar o projeto com o Angular CLI', prioridade: 'media', prazo: somarDias(hoje, -3), coluna: 'feito', etiquetas: ['setup'] },
    { ...base, id: 'ex-2', titulo: 'Criar o store com signals', prioridade: 'alta', prazo: somarDias(hoje, -1), coluna: 'fazendo', descricao: 'Usar signal, computed e effect para salvar no localStorage.', etiquetas: ['estado'] },
    { ...base, id: 'ex-3', titulo: 'Formulário com Signal Forms', prioridade: 'alta', prazo: somarDias(hoje, 0), coluna: 'fazendo', etiquetas: ['formulário'] },
    { ...base, id: 'ex-4', titulo: 'Arrastar e soltar com o CDK', prioridade: 'media', prazo: somarDias(hoje, 2), coluna: 'a-fazer', descricao: 'cdkDropListGroup, cdkDropList e cdkDrag.', etiquetas: ['cdk', 'ux'] },
    { ...base, id: 'ex-5', titulo: 'Escrever os testes', prioridade: 'media', prazo: somarDias(hoje, 5), coluna: 'a-fazer', etiquetas: ['testes'] },
    { ...base, id: 'ex-6', titulo: 'Revisar acessibilidade (teclado e leitor de tela)', prioridade: 'baixa', prazo: '', coluna: 'a-fazer', etiquetas: ['a11y'] },
    { ...base, id: 'ex-7', titulo: 'Publicar na Vercel', prioridade: 'baixa', prazo: somarDias(hoje, 10), coluna: 'a-fazer', etiquetas: ['deploy'] },
  ];
}
