import { FILTROS_VAZIOS, Tarefa } from '../modelos';
import { agruparPorColuna, colunaAceita, filtrarTarefas, lerEtiquetas, moverTarefa } from './quadro';

const HOJE = new Date(2026, 9, 17);

function tarefa(id: string, coluna: Tarefa['coluna'], extra: Partial<Tarefa> = {}): Tarefa {
  return {
    id,
    titulo: `Tarefa ${id}`,
    descricao: '',
    prioridade: 'media',
    prazo: '',
    etiquetas: [],
    coluna,
    criadaEm: '2026-10-01T12:00:00.000Z',
    ...extra,
  };
}

const ids = (lista: Tarefa[]) => lista.map((t) => t.id).join(',');

describe('moverTarefa', () => {
  const lista = [tarefa('a', 'a-fazer'), tarefa('b', 'a-fazer'), tarefa('c', 'fazendo')];

  it('move para outra coluna, no fim', () => {
    const nova = moverTarefa(lista, 'a', 'fazendo', null);
    expect(agruparPorColuna(nova).fazendo.map((t) => t.id)).toEqual(['c', 'a']);
  });

  it('move para antes de outra tarefa', () => {
    const nova = moverTarefa(lista, 'c', 'a-fazer', 'b');
    expect(ids(nova)).toBe('a,c,b');
    expect(nova[1].coluna).toBe('a-fazer');
  });

  it('não altera o array original (imutabilidade)', () => {
    moverTarefa(lista, 'a', 'feito', null);
    expect(ids(lista)).toBe('a,b,c');
    expect(lista[0].coluna).toBe('a-fazer');
  });
});

describe('colunaAceita', () => {
  const cheia = [tarefa('1', 'fazendo'), tarefa('2', 'fazendo'), tarefa('3', 'fazendo')];

  it('respeita o limite de 3 em "Fazendo"', () => {
    expect(colunaAceita(cheia, 'fazendo')).toBe(false);
    expect(colunaAceita(cheia.slice(0, 2), 'fazendo')).toBe(true);
  });

  it('uma tarefa que já está na coluna não conta contra ela mesma', () => {
    expect(colunaAceita(cheia, 'fazendo', '2')).toBe(true);
  });

  it('colunas sem limite sempre aceitam', () => {
    expect(colunaAceita(cheia, 'feito')).toBe(true);
  });
});

describe('filtrarTarefas', () => {
  const lista = [
    tarefa('1', 'a-fazer', { titulo: 'Configurar autenticação', prioridade: 'alta', prazo: '2026-10-10' }),
    tarefa('2', 'feito', { titulo: 'Deploy', prazo: '2026-10-01', etiquetas: ['vercel'] }),
    tarefa('3', 'fazendo', { titulo: 'Testes', descricao: 'cobrir a autenticacao' }),
  ];

  it('busca sem diferenciar acentos e maiúsculas, também na descrição e nas etiquetas', () => {
    expect(ids(filtrarTarefas(lista, { ...FILTROS_VAZIOS, texto: 'AUTENTICACAO' }, HOJE))).toBe('1,3');
    expect(ids(filtrarTarefas(lista, { ...FILTROS_VAZIOS, texto: 'vercel' }, HOJE))).toBe('2');
  });

  it('filtra por prioridade', () => {
    expect(ids(filtrarTarefas(lista, { ...FILTROS_VAZIOS, prioridade: 'alta' }, HOJE))).toBe('1');
  });

  it('"só atrasadas" ignora as concluídas', () => {
    expect(ids(filtrarTarefas(lista, { ...FILTROS_VAZIOS, soAtrasadas: true }, HOJE))).toBe('1');
  });
});

describe('lerEtiquetas', () => {
  it('separa por vírgula, limpa espaços, padroniza e remove repetidas', () => {
    expect(lerEtiquetas(' Front, urgente,, front ')).toEqual(['front', 'urgente']);
    expect(lerEtiquetas('')).toEqual([]);
  });
});
