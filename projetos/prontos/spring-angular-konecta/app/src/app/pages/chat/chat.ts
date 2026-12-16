import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, OnDestroy, OnInit, computed, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Avatar } from '../../components/avatar/avatar';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Topo } from '../../components/topo/topo';
import { Conversa, Mensagem } from '../../models/mensagem';
import { PerfilUsuario, UsuarioResumo } from '../../models/usuario';
import { MensagemService } from '../../services/mensagem.service';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { nomeDeExibicao } from '../../shared/texto';

const MENSAGENS_POR_PAGINA = 20;
const ATUALIZAR_A_CADA_10_SEGUNDOS = 10_000;
const ESPERA_DA_BUSCA = 300;
const PESSOAS_NA_BUSCA = 10;

/** Procura o texto da busca no nome e no apelido da pessoa. */
function combinaComBusca(usuario: UsuarioResumo, busca: string): boolean {
  const texto = (usuario.nomeCompleto + ' ' + (usuario.apelido ?? '')).toLowerCase();
  return texto.includes(busca.trim().toLowerCase());
}

@Component({
  selector: 'app-chat',
  imports: [FormsModule, DatePipe, RouterLink, RouterLinkActive, Avatar, Icone, Janela, Topo],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat implements OnInit, OnDestroy {
  private readonly mensagemService = inject(MensagemService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly route = inject(ActivatedRoute);
  /** A caixa com as mensagens, para conseguir rolar a tela. */
  private readonly historico = viewChild<ElementRef<HTMLElement>>('historico');

  public readonly meuId = signal(0);
  public readonly conversas = signal<Conversa[]>([]);
  public readonly amigos = signal<UsuarioResumo[]>([]);
  public readonly busca = signal('');
  /** Resultado da busca entre todos os usuários, para conversar com quem ainda não é amigo. */
  public readonly encontrados = signal<UsuarioResumo[]>([]);

  /** Id da pessoa da conversa aberta (vem da URL /chat/:id). */
  public readonly amigoId = signal<number | null>(null);
  public readonly amigo = signal<PerfilUsuario | null>(null);
  public readonly mensagens = signal<Mensagem[]>([]);
  public readonly temAnteriores = signal(false);
  public readonly carregando = signal(false);
  public readonly enviando = signal(false);
  public readonly erro = signal<string | null>(null);
  public texto = '';

  public readonly nomeDeExibicao = nomeDeExibicao;

  public readonly conversasFiltradas = computed(() => {
    return this.conversas().filter((conversa) => combinaComBusca(conversa.amigo, this.busca()));
  });

  /** Amigos com quem ainda não tem conversa, para poder começar uma. */
  public readonly amigosSemConversa = computed(() => {
    const idsComConversa = this.conversas().map((conversa) => conversa.amigo.id);
    return this.amigos().filter(
      (amigo) => !idsComConversa.includes(amigo.id) && combinaComBusca(amigo, this.busca()),
    );
  });

  /** Pessoas da busca que não estão nas conversas nem nos amigos. */
  public readonly outrasPessoas = computed(() => {
    const idsJaListados = [
      ...this.conversas().map((conversa) => conversa.amigo.id),
      ...this.amigos().map((amigo) => amigo.id),
    ];
    return this.encontrados().filter((pessoa) => !idsJaListados.includes(pessoa.id));
  });

  private pagina = 0;
  private timer?: ReturnType<typeof setInterval>;
  private esperaDaBusca?: ReturnType<typeof setTimeout>;

  public ngOnInit(): void {
    this.usuarioService.buscarUsuarioLogado().subscribe((eu) => {
      this.meuId.set(eu.id);
      this.usuarioService.listarAmigos(eu.id, 0, 100).subscribe((resposta) => this.amigos.set(resposta.content));

      this.route.paramMap.subscribe((parametros) => {
        const id = parametros.get('id');
        this.abrirConversa(id ? Number(id) : null);
      });
    });

    this.carregarConversas();

    // Não temos WebSocket, então a cada 10 segundos vê se chegou mensagem nova.
    this.timer = setInterval(() => {
      this.carregarConversas();
      this.buscarMensagensNovas();
    }, ATUALIZAR_A_CADA_10_SEGUNDOS);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timer);
    clearTimeout(this.esperaDaBusca);
  }

  /** Filtra a lista e, depois de uma pausa na digitação, procura entre todos os usuários. */
  public buscar(texto: string): void {
    this.busca.set(texto);
    clearTimeout(this.esperaDaBusca);

    if (!texto.trim()) {
      this.encontrados.set([]);
      return;
    }

    this.esperaDaBusca = setTimeout(() => {
      this.usuarioService.buscarUsuarios(texto.trim(), 0, PESSOAS_NA_BUSCA).subscribe((resposta) => {
        // Ignora a resposta se a pessoa já mudou o texto da busca.
        if (texto === this.busca()) {
          this.encontrados.set(resposta.content);
        }
      });
    }, ESPERA_DA_BUSCA);
  }

  public enviadaPorMim(mensagem: Mensagem): boolean {
    return mensagem.remetente.id === this.meuId();
  }

  /** Mostra a data quando a mensagem é de um dia diferente da anterior. */
  public mudouODia(indice: number): boolean {
    if (indice === 0) {
      return true;
    }
    const dia = this.mensagens()[indice].dataEnvio.slice(0, 10);
    const diaAnterior = this.mensagens()[indice - 1].dataEnvio.slice(0, 10);
    return dia !== diaAnterior;
  }

  public enviar(): void {
    const amigoId = this.amigoId();
    const conteudo = this.texto.trim();
    if (!amigoId || !conteudo) {
      return;
    }

    this.erro.set(null);
    this.enviando.set(true);

    this.mensagemService.enviar(amigoId, conteudo).subscribe({
      next: (mensagem) => {
        this.enviando.set(false);
        this.texto = '';
        this.mensagens.set([...this.mensagens(), mensagem]);
        this.rolarParaOFim();
        this.carregarConversas();
      },
      error: (erro: HttpErrorResponse) => {
        this.enviando.set(false);
        const erroDoCampo = errosDosCampos(erro)['conteudo'];
        this.erro.set(erroDoCampo ?? mensagemDeErro(erro, 'Não foi possível enviar a mensagem.'));
      },
    });
  }

  /** Busca mensagens mais antigas e coloca no começo da lista. */
  public carregarAnteriores(): void {
    const amigoId = this.amigoId();
    if (!amigoId) {
      return;
    }

    this.carregando.set(true);
    this.mensagemService.listarConversa(amigoId, this.pagina, MENSAGENS_POR_PAGINA).subscribe({
      next: (resposta) => {
        // Se a pessoa trocou de conversa enquanto carregava, ignora a resposta.
        if (amigoId !== this.amigoId()) {
          return;
        }

        // A API manda da mais nova para a mais antiga; na tela queremos o contrário.
        const antigas = this.semRepetidas(resposta.content).reverse();
        const alturaAntes = this.historico()?.nativeElement.scrollHeight ?? 0;

        this.mensagens.set([...antigas, ...this.mensagens()]);
        this.temAnteriores.set(!resposta.last);
        this.pagina = this.pagina + 1;
        this.carregando.set(false);

        if (this.pagina === 1) {
          this.rolarParaOFim();
        } else {
          this.manterPosicao(alturaAntes);
        }
      },
      error: () => this.carregando.set(false),
    });
  }

  private abrirConversa(amigoId: number | null): void {
    // Limpa a conversa anterior
    this.amigoId.set(amigoId);
    this.amigo.set(null);
    this.mensagens.set([]);
    this.temAnteriores.set(false);
    this.erro.set(null);
    this.texto = '';
    this.pagina = 0;

    if (!amigoId) {
      return;
    }

    this.usuarioService.buscarPerfil(amigoId).subscribe({
      next: (perfil) => this.amigo.set(perfil),
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível abrir a conversa.'));
      },
    });

    this.carregarAnteriores();
  }

  /** Coloca no fim da lista as mensagens que chegaram desde a última vez. */
  private buscarMensagensNovas(): void {
    const amigoId = this.amigoId();
    if (!amigoId) {
      return;
    }

    this.mensagemService.listarConversa(amigoId, 0, MENSAGENS_POR_PAGINA).subscribe((resposta) => {
      if (amigoId !== this.amigoId()) {
        return;
      }

      const novas = this.semRepetidas(resposta.content).reverse();
      if (novas.length > 0) {
        this.mensagens.set([...this.mensagens(), ...novas]);
        this.rolarParaOFim();
      }
    });
  }

  private carregarConversas(): void {
    this.mensagemService.listarConversas().subscribe((lista) => this.conversas.set(lista));
  }

  /** Tira da lista as mensagens que já estão na tela. */
  private semRepetidas(lista: Mensagem[]): Mensagem[] {
    return lista.filter((mensagem) => !this.mensagens().some((atual) => atual.id === mensagem.id));
  }

  private rolarParaOFim(): void {
    // O setTimeout espera o Angular desenhar as mensagens novas antes de rolar.
    setTimeout(() => {
      const elemento = this.historico()?.nativeElement;
      if (elemento) {
        elemento.scrollTop = elemento.scrollHeight;
      }
    });
  }

  /** Depois de colocar mensagens antigas em cima, mantém na tela a mesma mensagem de antes. */
  private manterPosicao(alturaAntes: number): void {
    setTimeout(() => {
      const elemento = this.historico()?.nativeElement;
      if (elemento) {
        elemento.scrollTop = elemento.scrollHeight - alturaAntes;
      }
    });
  }
}
