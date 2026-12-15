import { TestBed } from '@angular/core/testing';
import { DadosTarefa, Tarefa } from '../modelos';
import { CHAVE_ARMAZENAMENTO, QuadroStore } from './quadro-store';
import { ARMAZENAMENTO, RELOGIO } from './tokens';

/** Um "localStorage" em memória, só para os testes. */
function armazenamentoFalso(inicial?: Tarefa[]) {
  const dados = new Map<string, string>();
  if (inicial) dados.set(CHAVE_ARMAZENAMENTO, JSON.stringify(inicial));
  return {
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void dados.set(chave, valor),
    lerTarefas: () => JSON.parse(dados.get(CHAVE_ARMAZENAMENTO) ?? '[]') as Tarefa[],
  };
}

const NOVA: DadosTarefa = {
  titulo: 'Estudar signals',
  descricao: '',
  prioridade: 'alta',
  prazo: '',
  etiquetas: [],
  coluna: 'a-fazer',
};

describe('QuadroStore', () => {
  function criarStore(inicial?: Tarefa[]) {
    const armazenamento = armazenamentoFalso(inicial);
    TestBed.configureTestingModule({
      providers: [
        { provide: ARMAZENAMENTO, useValue: armazenamento },
        { provide: RELOGIO, useValue: () => new Date(2026, 9, 17, 10, 0) },
      ],
    });
    return { store: TestBed.inject(QuadroStore), armazenamento };
  }

  it('começa com as tarefas de exemplo na primeira vez', () => {
    const { store } = criarStore();
    expect(store.tarefas().length).toBe(7);
    expect(store.porColuna().fazendo.length).toBe(2);
  });

  it('começa vazio quando o que estava salvo é uma lista vazia', () => {
    const { store } = criarStore([]);
    expect(store.tarefas()).toEqual([]);
  });

  it('adiciona e salva no armazenamento (via effect)', () => {
    const { store, armazenamento } = criarStore([]);
    const criada = store.adicionar(NOVA);

    expect(criada?.id).toBeTruthy();
    expect(criada?.criadaEm).toBe(new Date(2026, 9, 17, 10, 0).toISOString());

    TestBed.tick(); // roda os effects pendentes
    expect(armazenamento.lerTarefas().map((t) => t.titulo)).toEqual(['Estudar signals']);
  });

  it('não deixa passar do limite da coluna "Fazendo"', () => {
    const { store } = criarStore([]);
    for (let i = 1; i <= 3; i++) store.adicionar({ ...NOVA, titulo: `T${i}`, coluna: 'fazendo' });
    const extra = store.adicionar({ ...NOVA, titulo: 'T4', coluna: 'a-fazer' });

    expect(store.adicionar({ ...NOVA, coluna: 'fazendo' })).toBeNull();
    expect(store.mover(extra!.id, 'fazendo')).toBe(false);
    expect(store.mover(extra!.id, 'feito')).toBe(true);
  });

  it('remove e desfaz, voltando para a mesma posição', () => {
    const { store } = criarStore();
    const antes = store.tarefas().map((t) => t.id);

    store.remover('ex-3');
    expect(store.ultimaRemovida()?.id).toBe('ex-3');
    expect(store.tarefas().length).toBe(6);

    store.desfazerRemocao();
    expect(store.tarefas().map((t) => t.id)).toEqual(antes);
    expect(store.ultimaRemovida()).toBeNull();
  });

  it('edita sem perder o id e a data de criação', () => {
    const { store } = criarStore();
    const original = store.tarefas().find((t) => t.id === 'ex-5')!;
    store.editar('ex-5', { ...NOVA, titulo: 'Escrever MAIS testes' });
    const editada = store.tarefas().find((t) => t.id === 'ex-5')!;

    expect(editada.titulo).toBe('Escrever MAIS testes');
    expect(editada.criadaEm).toBe(original.criadaEm);
  });

  it('limpa as concluídas', () => {
    const { store } = criarStore();
    store.limparConcluidas();
    expect(store.porColuna().feito).toEqual([]);
  });
});
