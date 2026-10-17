import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ARMAZENAMENTO, RELOGIO } from './estado/tokens';

describe('App (fluxo completo)', () => {
  beforeEach(() => {
    const dados = new Map<string, string>();
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: ARMAZENAMENTO, useValue: { getItem: (c: string) => dados.get(c) ?? null, setItem: (c: string, v: string) => void dados.set(c, v) } },
        { provide: RELOGIO, useValue: () => new Date(2026, 9, 17, 10, 0) },
      ],
    });
  });

  async function montar() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;

    const coluna = (titulo: string) =>
      Array.from(tela.querySelectorAll('app-coluna-quadro')).find(
        (c) => c.querySelector('h2')?.textContent === titulo,
      ) as HTMLElement;
    const titulos = (nomeColuna: string) =>
      Array.from(coluna(nomeColuna).querySelectorAll('h3')).map((h) => h.textContent?.trim());
    const botao = (raiz: Element, texto: string) =>
      Array.from(raiz.querySelectorAll('button')).find((b) =>
        (b.getAttribute('aria-label') ?? b.textContent ?? '').trim().startsWith(texto),
      ) as HTMLButtonElement;
    /** Acha o campo pelo texto do <label> em volta dele. */
    const campo = (rotulo: string) => {
      const label = Array.from(tela.querySelectorAll('label')).find((l) => l.textContent?.trim().startsWith(rotulo));
      return label?.querySelector('input, select, textarea') as HTMLInputElement;
    };
    const digitar = (elemento: HTMLInputElement, valor: string) => {
      elemento.value = valor;
      elemento.dispatchEvent(new Event('input'));
      elemento.dispatchEvent(new Event('blur'));
    };
    const atualizar = () => fixture.whenStable();

    return { tela, coluna, titulos, botao, campo, digitar, atualizar };
  }

  it('mostra as três colunas com as tarefas de exemplo', async () => {
    const { titulos, tela } = await montar();
    expect(titulos('A fazer').length).toBe(4);
    expect(titulos('Fazendo')).toEqual(['Criar o store com signals', 'Formulário com Signal Forms']);
    expect(titulos('Feito').length).toBe(1);
    expect(tela.querySelector('.resumo')?.textContent).toContain('1 atrasada(s)');
  });

  it('valida e cria uma tarefa nova', async () => {
    const { tela, botao, campo, digitar, atualizar, titulos } = await montar();

    botao(tela, '+ Nova tarefa').click();
    await atualizar();
    digitar(campo('Título'), 'Oi');
    digitar(campo('Prazo'), '2026-10-01');
    await atualizar();
    const erros = Array.from(tela.querySelectorAll('.erro')).map((e) => e.textContent?.trim());
    expect(erros).toEqual(['Use pelo menos 3 caracteres.', 'O prazo não pode estar no passado.']);

    digitar(campo('Título'), 'Ler sobre interceptors');
    digitar(campo('Prazo'), '2026-10-30');
    digitar(campo('Etiquetas'), 'http, Estudo');
    botao(tela, 'Criar tarefa').click();
    await atualizar();

    expect(tela.querySelector('app-formulario-tarefa')).toBeNull();
    expect(titulos('A fazer')).toContain('Ler sobre interceptors');
    expect(tela.querySelector('.aviso')?.textContent).toContain('criada');
  });

  it('move pelos botões e respeita o limite da coluna', async () => {
    const { coluna, botao, atualizar, titulos, tela } = await montar();

    botao(coluna('A fazer'), 'Mover para Fazendo').click();
    await atualizar();
    expect(titulos('Fazendo').length).toBe(3);
    expect(coluna('Fazendo').textContent).toContain('Limite atingido');

    botao(coluna('A fazer'), 'Mover para Fazendo').click();
    await atualizar();
    expect(titulos('Fazendo').length).toBe(3);
    expect(tela.querySelector('.aviso')?.textContent).toContain('está cheia');
  });

  it('remove e desfaz', async () => {
    const { coluna, botao, atualizar, titulos, tela } = await montar();
    const antes = titulos('A fazer');

    botao(coluna('A fazer'), 'Remover').click();
    await atualizar();
    expect(titulos('A fazer').length).toBe(antes.length - 1);

    botao(tela.querySelector('app-aviso-desfazer')!, 'Desfazer').click();
    await atualizar();
    expect(titulos('A fazer')).toEqual(antes);
  });

  it('filtra só as atrasadas', async () => {
    const { tela, campo, atualizar } = await montar();
    campo('Só atrasadas').click();
    await atualizar();
    const visiveis = Array.from(tela.querySelectorAll('app-cartao-tarefa h3')).map((h) => h.textContent?.trim());
    expect(visiveis).toEqual(['Criar o store com signals']);
  });

  it('limpa as concluídas depois de confirmar', async () => {
    const { tela, botao, atualizar, titulos } = await montar();
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(true);

    botao(tela, 'Limpar concluídas').click();
    await atualizar();

    expect(confirmar).toHaveBeenCalled();
    expect(titulos('Feito')).toEqual([]);
    confirmar.mockRestore();
  });
});
