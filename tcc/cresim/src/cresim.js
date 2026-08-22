/**
 * ⚠️ VERSÃO ALTERNATIVA (não é a usada pelo jogo).
 *
 * Este arquivo é uma implementação do Cresim em CLASSE, com campos privados
 * (`#nome`) e getters. O jogo que roda no `npm start` NÃO passa por aqui: ele
 * usa a versão em objeto literal de `src/cresim/criacao.js` e as funções de
 * `src/cresim/*`.
 *
 * Quem importa este arquivo é apenas o teste `__tests__/cresim.test.js`,
 * junto com `src/constantes.js` e `src/tempo.js` — os três formam um conjunto
 * separado do resto do projeto.
 *
 * Na apresentação, vale citar como o experimento de modelagem orientada a
 * objetos que ficou de lado quando o grupo optou pela abordagem funcional.
 */
import {
  ASPIRACOES,
  CRESCELEONS_INICIAIS,
  DIA_EM_MS,
  ENERGIA_MAXIMA,
  HIGIENE_MAXIMA,
  LISTA_DE_ASPIRACOES,
  TOTAL_DE_DIAS,
  VIDA_MAXIMA_EM_MS,
} from "./constantes.js";

/**
 * Personagem do jogo.
 *
 * Nasce com a vida cheia (3.600.000ms), 1.500 Cresceleons, energia e higiene
 * carregadas, e uma aspiracao escolhida no momento da criacao.
 * O tempo de vida nao passa sozinho: ele e descontado pelas acoes.
 */
export class Cresim {
  #nome;
  #aspiracao;
  #vidaEmMs;
  #cresceleons;
  #energia;
  #higiene;
  #tarefaAtual;

  constructor(nome, aspiracao) {
    this.#nome = Cresim.validarNome(nome);
    this.#aspiracao = Cresim.validarAspiracao(aspiracao);
    this.#vidaEmMs = VIDA_MAXIMA_EM_MS;
    this.#cresceleons = CRESCELEONS_INICIAIS;
    this.#energia = ENERGIA_MAXIMA;
    this.#higiene = HIGIENE_MAXIMA;
    this.#tarefaAtual = null;
  }

  static validarNome(nome) {
    const nomeLimpo = String(nome ?? "").trim();

    if (nomeLimpo.length === 0) {
      throw new Error("O Cresim precisa de um nome.");
    }

    return nomeLimpo;
  }

  static validarAspiracao(aspiracao) {
    const aspiracaoLimpa = String(aspiracao ?? "").trim().toUpperCase();

    if (!LISTA_DE_ASPIRACOES.includes(aspiracaoLimpa)) {
      throw new Error(
        `Aspiracao invalida. Escolha uma entre: ${LISTA_DE_ASPIRACOES.join(", ")}.`,
      );
    }

    return aspiracaoLimpa;
  }

  get nome() {
    return this.#nome;
  }

  get aspiracao() {
    return this.#aspiracao;
  }

  get vidaEmMs() {
    return this.#vidaEmMs;
  }

  get cresceleons() {
    return this.#cresceleons;
  }

  get energia() {
    return this.#energia;
  }

  get higiene() {
    return this.#higiene;
  }

  /** Descricao da tarefa em andamento, ou null se o Cresim estiver livre. */
  get tarefaAtual() {
    return this.#tarefaAtual;
  }

  get estaVivo() {
    return this.#vidaEmMs > 0;
  }

  get estaOcupado() {
    return this.#tarefaAtual !== null;
  }

  /** O jogador so pode interagir com um Cresim vivo e que nao esteja ocupado. */
  get podeJogar() {
    return this.estaVivo && !this.estaOcupado;
  }

  /** Dia atual da vida do Cresim (de 1 ate 60). */
  get diaAtual() {
    if (!this.estaVivo) {
      return TOTAL_DE_DIAS;
    }

    const msVividos = VIDA_MAXIMA_EM_MS - this.#vidaEmMs;

    return Math.floor(msVividos / DIA_EM_MS) + 1;
  }

  /** Quantos dias ainda restam de vida (arredondados para cima). */
  get diasRestantes() {
    return Math.ceil(this.#vidaEmMs / DIA_EM_MS);
  }

  /**
   * Desconta da vida o tempo gasto por uma acao. A vida nunca fica negativa:
   * quando chega a 0 o Cresim morre e nao pode mais ser jogado.
   */
  gastarTempoDeVida(duracaoEmMs) {
    const duracao = Number(duracaoEmMs);

    if (!Number.isFinite(duracao) || duracao < 0) {
      throw new Error("O tempo gasto precisa ser um numero positivo.");
    }

    this.#vidaEmMs = Math.max(0, this.#vidaEmMs - duracao);

    return this.#vidaEmMs;
  }

  /**
   * Marca o Cresim como ocupado. Enquanto houver uma tarefa em andamento o
   * jogador nao consegue interagir com ele.
   */
  iniciarTarefa(descricao) {
    if (!this.estaVivo) {
      throw new Error(`${this.#nome} nao esta mais vivo.`);
    }

    if (this.estaOcupado) {
      throw new Error(`${this.#nome} esta ocupado: ${this.#tarefaAtual}.`);
    }

    this.#tarefaAtual = String(descricao);
  }

  /** Conclui a tarefa em andamento, descontando o tempo gasto da vida. */
  concluirTarefa(duracaoEmMs) {
    if (!this.estaOcupado) {
      throw new Error(`${this.#nome} nao esta executando nenhuma tarefa.`);
    }

    this.gastarTempoDeVida(duracaoEmMs);
    this.#tarefaAtual = null;

    return this.#vidaEmMs;
  }

  /** Formato simples usado para salvar o Cresim no armazenamento local. */
  paraObjeto() {
    return {
      nome: this.#nome,
      aspiracao: this.#aspiracao,
      vidaEmMs: this.#vidaEmMs,
      cresceleons: this.#cresceleons,
      energia: this.#energia,
      higiene: this.#higiene,
    };
  }

  /** Reconstroi um Cresim a partir dos dados salvos. */
  static deObjeto(dados) {
    const cresim = new Cresim(dados?.nome, dados?.aspiracao);

    cresim.#vidaEmMs = Cresim.#numeroDentroDoLimite(
      dados?.vidaEmMs,
      VIDA_MAXIMA_EM_MS,
      VIDA_MAXIMA_EM_MS,
    );
    cresim.#cresceleons = Cresim.#numeroDentroDoLimite(
      dados?.cresceleons,
      Number.MAX_SAFE_INTEGER,
      CRESCELEONS_INICIAIS,
    );
    cresim.#energia = Cresim.#numeroDentroDoLimite(
      dados?.energia,
      ENERGIA_MAXIMA,
      ENERGIA_MAXIMA,
    );
    cresim.#higiene = Cresim.#numeroDentroDoLimite(
      dados?.higiene,
      HIGIENE_MAXIMA,
      HIGIENE_MAXIMA,
    );

    return cresim;
  }

  static #numeroDentroDoLimite(valor, maximo, padrao) {
    const numero = Number(valor);

    if (!Number.isFinite(numero)) {
      return padrao;
    }

    return Math.min(Math.max(0, numero), maximo);
  }
}
