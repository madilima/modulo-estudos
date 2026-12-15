import { CdkDropListGroup } from '@angular/cdk/drag-drop';
import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { AvisoDesfazer } from './componentes/aviso-desfazer/aviso-desfazer';
import { BarraFiltros } from './componentes/barra-filtros/barra-filtros';
import { ColunaQuadro, PedidoMover } from './componentes/coluna-quadro/coluna-quadro';
import { FormularioTarefa } from './componentes/formulario-tarefa/formulario-tarefa';
import { QuadroStore } from './estado/quadro-store';
import { RELOGIO } from './estado/tokens';
import { COLUNAS, DadosTarefa, Filtros, FILTROS_VAZIOS, Tarefa } from './modelos';
import { agruparPorColuna, contarAtrasadas, filtrarTarefas } from './utils/quadro';

@Component({
  selector: 'app-root',
  imports: [CdkDropListGroup, BarraFiltros, ColunaQuadro, FormularioTarefa, AvisoDesfazer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly store = inject(QuadroStore);
  private readonly documento = inject(DOCUMENT);

  /** "Hoje" é lido uma vez ao abrir o app (desafio no README: atualizar à meia-noite). */
  protected readonly hoje = inject(RELOGIO)();
  protected readonly colunas = COLUNAS;

  // Estado da tela (o estado do quadro fica no store)
  protected readonly filtros = signal<Filtros>({ ...FILTROS_VAZIOS });
  protected readonly formularioAberto = signal(false);
  protected readonly emEdicao = signal<Tarefa | null>(null);
  protected readonly aviso = signal('');

  // Tudo abaixo é DERIVADO: computed, nada de signal extra para manter sincronizado
  protected readonly visiveis = computed(() =>
    agruparPorColuna(filtrarTarefas(this.store.tarefas(), this.filtros(), this.hoje)),
  );
  protected readonly totais = this.store.porColuna;
  protected readonly atrasadas = computed(() => contarAtrasadas(this.store.tarefas(), this.hoje));
  protected readonly percentualConcluido = computed(() => {
    const total = this.store.tarefas().length;
    return total === 0 ? 0 : Math.round((this.totais().feito.length / total) * 100);
  });

  protected abrirNova() {
    this.emEdicao.set(null);
    this.formularioAberto.set(true);
  }

  protected abrirEdicao(tarefa: Tarefa) {
    this.emEdicao.set(tarefa);
    this.formularioAberto.set(true);
  }

  protected fecharFormulario() {
    this.formularioAberto.set(false);
    this.emEdicao.set(null);
  }

  protected salvar(dados: DadosTarefa) {
    const alvo = this.emEdicao();
    const deuCerto = alvo ? this.store.editar(alvo.id, dados) : this.store.adicionar(dados) !== null;
    if (deuCerto) {
      this.avisar(alvo ? 'Tarefa atualizada.' : `Tarefa "${dados.titulo}" criada.`);
      this.fecharFormulario();
    }
  }

  protected mover(pedido: PedidoMover) {
    const coluna = COLUNAS.find((c) => c.id === pedido.coluna);
    if (this.store.mover(pedido.id, pedido.coluna, pedido.antesDe)) {
      this.avisar(`Tarefa movida para "${coluna?.titulo}".`);
    } else {
      this.avisar(`A coluna "${coluna?.titulo}" está cheia (limite de ${coluna?.limite}).`);
    }
  }

  protected limparConcluidas() {
    const quantas = this.totais().feito.length;
    if (quantas && confirm(`Remover as ${quantas} tarefa(s) concluída(s)? Não dá para desfazer.`)) {
      this.store.limparConcluidas();
      this.avisar('Tarefas concluídas removidas.');
    }
  }

  protected restaurarExemplo() {
    if (confirm('Trocar o quadro atual pelas tarefas de exemplo?')) {
      this.store.restaurarExemplo();
      this.filtros.set({ ...FILTROS_VAZIOS });
    }
  }

  /** Baixa um arquivo .json com as tarefas (cria um link temporário e clica nele). */
  protected exportar() {
    const conteudo = JSON.stringify(this.store.tarefas(), null, 2);
    const url = URL.createObjectURL(new Blob([conteudo], { type: 'application/json' }));
    const link = this.documento.createElement('a');
    link.href = url;
    link.download = `quadro-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  /** Mensagem lida por leitores de tela (a região tem aria-live). */
  private avisar(mensagem: string) {
    this.aviso.set(mensagem);
  }
}
