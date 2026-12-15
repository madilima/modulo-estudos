/**
 * nucleo.js — o que toda página usa.
 *
 *   Site.$ / Site.$$        atalhos de consulta ao DOM
 *   Site.h                  escapa texto para entrar em HTML
 *   Site.icone              desenha um ícone do conjunto local (SVG)
 *   Site.Guarda             localStorage que não quebra quando está bloqueado
 *   Site.Estudo             progresso de leitura, sequência, salvos, histórico e post-its
 *   Site.topico / leitura…  consultas ao índice gerado (window.DADOS)
 *   Site.url                montagem dos endereços internos
 *
 * Tudo o que é "estado de quem estuda" fica só no navegador: não há servidor.
 */
(function () {
  "use strict";

  const DADOS = window.DADOS;

  // -------------------------------------------------------------------------
  // DOM e texto
  // -------------------------------------------------------------------------

  const $ = (seletor, raiz) => (raiz || document).querySelector(seletor);
  const $$ = (seletor, raiz) => Array.from((raiz || document).querySelectorAll(seletor));

  function h(valor) {
    return String(valor === null || valor === undefined ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Lê um parâmetro da URL (?t=javascript). */
  function param(nome) {
    return new URLSearchParams(window.location.search).get(nome);
  }

  /** "1 texto" / "3 textos" */
  function plural(quantidade, singular, pluralizado) {
    return quantidade + " " + (quantidade === 1 ? singular : pluralizado || singular + "s");
  }

  /** 95 → "1h35" · 12 → "12 min" */
  function duracao(minutos) {
    if (minutos < 60) return minutos + " min";
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return horas + "h" + (resto ? String(resto).padStart(2, "0") : "");
  }

  /** Tira acentos e caixa, para comparar texto digitado com texto do índice. */
  function normalizar(texto) {
    return String(texto)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }

  // -------------------------------------------------------------------------
  // Ícones (traço arredondado — os cantos dos retângulos vêm do CSS)
  // -------------------------------------------------------------------------

  const ICONES = {
    terminal: '<rect x="3" y="4" width="18" height="16"/><path d="M7 9l3 3-3 3M12.5 15H17"/>',
    busca: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    marcador: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    "seta-direita": '<path d="M4 12h15M13 6l6 6-6 6"/>',
    "seta-esquerda": '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    externo: '<path d="M7 17L17 7M9 7h8v8"/>',
    "seta-baixo": '<path d="M6 9l6 6 6-6"/>',
    copiar: '<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    livro: '<path d="M12 6v14M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/>',
    chaves:
      '<path d="M9 4H7.5A1.5 1.5 0 0 0 6 5.5V10l-2 2 2 2v4.5A1.5 1.5 0 0 0 7.5 20H9M15 4h1.5A1.5 1.5 0 0 1 18 5.5V10l2 2-2 2v4.5a1.5 1.5 0 0 1-1.5 1.5H15"/>',
    codigo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
    trilha:
      '<rect x="3" y="4" width="6" height="6"/><rect x="15" y="4" width="6" height="6"/><rect x="15" y="14" width="6" height="6"/><path d="M9 7h6M12 7v10h3"/>',
    filtro: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    foco: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="2.5"/>',
    "tela-cheia": '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    fechar: '<path d="M5 5l14 14M19 5L5 19"/>',
    jogo:
      '<path d="M6 8h12a4 4 0 0 1 4 4v2a4 4 0 0 1-7 2.6H9A4 4 0 0 1 2 14v-2a4 4 0 0 1 4-4z"/><path d="M7 11v4M5 13h4M16 12h.01M18.5 14.5h.01"/>',
    raio: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    lampada: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    alerta: '<path d="M12 3L2 21h20zM12 10v5M12 17.5v.5"/>',
    pasta: '<path d="M3 6h7l2 2h9v11H3z"/>',
    arquivo: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
    recarregar: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',
    verificado: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    grafico: '<path d="M5 20V10M11 20V4M17 20v-8M22 20H2"/>',
    camadas: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
    brilho: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    janela: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M6 6.5h.01M9 6.5h.01"/>',
    calculadora:
      '<rect x="5" y="3" width="14" height="18"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    pergunta:
      '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7M12 17v.5"/>',
    calendario: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    email: '<rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18"/><path d="M8 11v6M8 7v.5M12 17v-3.5a2.5 2.5 0 0 1 5 0V17M12 11v6"/>',
    painel:
      '<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5"/>',
    nota: '<path d="M5 4h14a1 1 0 0 1 1 1v9l-6 6H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM20 14h-5a1 1 0 0 0-1 1v5M8 9h8M8 13h3"/>',
    lua: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>',
    lixeira: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  };

  // A marca do GitHub é a única preenchida: ela é um logotipo, não um traço.
  const GITHUB =
    '<path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"/>';

  function icone(nome, classe) {
    const cheio = nome === "github" || nome === "play";
    const miolo = nome === "github" ? GITHUB : ICONES[nome] || "";

    return (
      '<svg class="icone' +
      (cheio ? " icone--cheio" : "") +
      (classe ? " " + classe : "") +
      '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      miolo +
      "</svg>"
    );
  }

  // -------------------------------------------------------------------------
  // Armazenamento (pode falhar: aba anônima, bloqueio de cookies etc.)
  // -------------------------------------------------------------------------

  const Guarda = {
    ler(chave, padrao) {
      try {
        const bruto = window.localStorage.getItem(chave);
        return bruto === null ? padrao : JSON.parse(bruto);
      } catch (erro) {
        return padrao;
      }
    },

    gravar(chave, valor) {
      try {
        window.localStorage.setItem(chave, JSON.stringify(valor));
      } catch (erro) {
        /* sem armazenamento o site continua funcionando, só não lembra */
      }
    },
  };

  // -------------------------------------------------------------------------
  // Consultas ao índice
  // -------------------------------------------------------------------------

  const porId = (lista) =>
    lista.reduce((mapa, item) => {
      mapa[item.id] = item;
      return mapa;
    }, {});

  const TOPICOS = porId(DADOS.topicos);
  const TRECHOS = porId(DADOS.trechos);
  const LINGUAGENS = porId(DADOS.linguagens);
  const DEMOS = porId(DADOS.demos);

  // apelido do texto → { ...ficha, topico }
  const LEITURAS = {};
  DADOS.topicos.forEach((topico) => {
    topico.materiais.forEach((material) => {
      LEITURAS[material.apelido] = Object.assign({ topico: topico.id }, material);
    });
  });

  /** O código de um trecho: vem de codigos.js quando a página o carrega. */
  function codigoDe(id) {
    if (window.CODIGOS && window.CODIGOS[id] !== undefined) return window.CODIGOS[id];
    return DADOS.vitrine[id] !== undefined ? DADOS.vitrine[id] : "";
  }

  const url = {
    topico: (id) => "topico.html?t=" + encodeURIComponent(id),
    leitura: (apelido) => "leitura.html?a=" + encodeURIComponent(apelido),
    snippets: (filtros) => {
      const consulta = new URLSearchParams(filtros || {}).toString();
      return "snippets.html" + (consulta ? "?" + consulta : "");
    },
    trecho: (id) => "snippets.html?s=" + encodeURIComponent(id),
    jogar: (id) => "jogar.html?d=" + encodeURIComponent(id),
    laboratorio: (id) => "laboratorio.html" + (id ? "?e=" + encodeURIComponent(id) : ""),
    github: (caminho) =>
      DADOS.perfil.repositorio + "/blob/" + DADOS.perfil.ramo + "/" + encodeURI(caminho),
  };

  // -------------------------------------------------------------------------
  // Progresso de estudo
  // -------------------------------------------------------------------------

  const CHAVE_LIDOS = "estudos:lidos";
  const CHAVE_SALVOS = "estudos:salvos";
  const CHAVE_RECENTES = "estudos:recentes";
  const CHAVE_NOTAS = "estudos:notas";
  const UM_DIA = 24 * 60 * 60 * 1000;

  const avisar = () => document.dispatchEvent(new CustomEvent("estudo:mudou"));

  const Estudo = {
    /** { apelido: momento em que foi marcada como lida } */
    lidos() {
      const lidos = Guarda.ler(CHAVE_LIDOS, {});
      return lidos && typeof lidos === "object" && !Array.isArray(lidos) ? lidos : {};
    },

    lida(apelido) {
      return Boolean(this.lidos()[apelido]);
    },

    alternarLida(apelido) {
      const lidos = this.lidos();
      if (lidos[apelido]) delete lidos[apelido];
      else lidos[apelido] = Date.now();

      Guarda.gravar(CHAVE_LIDOS, lidos);
      avisar();
      return Boolean(lidos[apelido]);
    },

    /** Só conta o que ainda existe no site: um texto apagado não infla o total. */
    totalLidas() {
      return Object.keys(this.lidos()).filter((apelido) => LEITURAS[apelido]).length;
    },

    progresso(topico) {
      const lidos = this.lidos();
      const total = topico.materiais.length;
      const feitas = topico.materiais.filter((material) => lidos[material.apelido]).length;

      return { feitas, total, pct: total ? Math.round((feitas / total) * 100) : 0 };
    },

    /** O próximo texto ainda não lido de uma trilha (ou null se acabou). */
    proxima(topico) {
      const lidos = this.lidos();
      return topico.materiais.find((material) => !lidos[material.apelido]) || null;
    },

    /** Leituras concluídas em cada um dos últimos 7 dias, de hoje para trás. */
    semana() {
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);

      const dias = [];
      for (let i = 6; i >= 0; i--) {
        const inicio = hoje.getTime() - i * UM_DIA;
        dias.push({
          inicio,
          rotulo: new Date(inicio).toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "").slice(0, 3),
          hoje: i === 0,
          total: 0,
        });
      }

      Object.entries(this.lidos()).forEach(([apelido, quando]) => {
        if (!LEITURAS[apelido]) return;
        const dia = dias.find((item) => quando >= item.inicio && quando < item.inicio + UM_DIA);
        if (dia) dia.total += 1;
      });

      return dias;
    },

    /**
     * Dias seguidos com pelo menos uma leitura concluída, terminando hoje.
     * Se hoje ainda está em branco, a contagem vale até ontem: a sequência só
     * se perde quando o dia acaba.
     */
    sequencia() {
      const lidos = this.lidos();
      const dias = new Set(
        Object.keys(lidos)
          .filter((apelido) => LEITURAS[apelido])
          .map((apelido) => new Date(lidos[apelido]).toDateString())
      );

      const dia = new Date();
      if (!dias.has(dia.toDateString())) dia.setDate(dia.getDate() - 1);

      let total = 0;
      while (dias.has(dia.toDateString())) {
        total += 1;
        dia.setDate(dia.getDate() - 1);
      }
      return total;
    },

    // --- histórico: os últimos textos abertos ---------------------------------

    recentes() {
      const lista = Guarda.ler(CHAVE_RECENTES, []);
      return (Array.isArray(lista) ? lista : []).filter((apelido) => LEITURAS[apelido]);
    },

    registrarVisita(apelido) {
      const lista = this.recentes().filter((item) => item !== apelido);
      lista.unshift(apelido);
      Guarda.gravar(CHAVE_RECENTES, lista.slice(0, 8));
    },

    // --- salvos: textos, trechos e demos marcados para voltar depois ----------

    salvos() {
      const lista = Guarda.ler(CHAVE_SALVOS, []);
      return (Array.isArray(lista) ? lista : []).filter((item) => item && descreverSalvo(item));
    },

    salvo(tipo, id) {
      return this.salvos().some((item) => item.tipo === tipo && item.id === id);
    },

    alternarSalvo(tipo, id) {
      const lista = this.salvos();
      const indice = lista.findIndex((item) => item.tipo === tipo && item.id === id);

      if (indice === -1) lista.unshift({ tipo, id });
      else lista.splice(indice, 1);

      Guarda.gravar(CHAVE_SALVOS, lista);
      avisar();
      return indice === -1;
    },

    // --- post-its: anotações soltas ou presas a um texto ------------------------

    /** [{ id, texto, cor, leitura? }], da mais nova para a mais antiga. */
    notas(apelido) {
      const lista = Guarda.ler(CHAVE_NOTAS, []);
      return (Array.isArray(lista) ? lista : []).filter(
        (nota) => nota && typeof nota.texto === "string" && (!apelido || nota.leitura === apelido)
      );
    },

    /** `posicao` só é usada para devolver ao lugar uma nota apagada sem querer. */
    guardarNota(nota, posicao) {
      const lista = this.notas();
      lista.splice(posicao || 0, 0, nota);
      Guarda.gravar(CHAVE_NOTAS, lista);
    },

    /** Apaga e devolve { nota, posicao }, para quem quiser desfazer. */
    apagarNota(id) {
      const lista = this.notas();
      const posicao = lista.findIndex((nota) => nota.id === id);
      if (posicao === -1) return null;

      const [nota] = lista.splice(posicao, 1);
      Guarda.gravar(CHAVE_NOTAS, lista);
      return { nota, posicao };
    },
  };

  /** Título, subtítulo e endereço de um item salvo (ou null se ele sumiu). */
  function descreverSalvo(item) {
    if (item.tipo === "leitura" && LEITURAS[item.id]) {
      const leitura = LEITURAS[item.id];
      return {
        titulo: leitura.titulo,
        sub: "Texto · " + TOPICOS[leitura.topico].titulo,
        href: url.leitura(item.id),
        sigla: TOPICOS[leitura.topico],
      };
    }

    if (item.tipo === "trecho" && TRECHOS[item.id]) {
      const trecho = TRECHOS[item.id];
      return {
        titulo: trecho.titulo,
        sub: "Trecho · " + window.Realce.rotulo(trecho.linguagem),
        href: url.trecho(item.id),
        sigla: TOPICOS[trecho.topico],
      };
    }

    if (item.tipo === "demo" && DEMOS[item.id]) {
      return {
        titulo: DEMOS[item.id].titulo,
        sub: "Playground",
        href: url.jogar(item.id),
        sigla: null,
      };
    }

    return null;
  }

  // -------------------------------------------------------------------------
  // Área de transferência e aviso rápido
  // -------------------------------------------------------------------------

  let avisoAtual = null;
  let relogioDoAviso = 0;

  /** Mostra uma mensagem curta no pé da tela por alguns segundos. */
  function aviso(mensagem) {
    if (avisoAtual) avisoAtual.remove();
    clearTimeout(relogioDoAviso);

    avisoAtual = document.createElement("div");
    avisoAtual.className = "aviso-flutuante";
    avisoAtual.setAttribute("role", "status");
    avisoAtual.innerHTML = icone("check") + "<span>" + h(mensagem) + "</span>";
    document.body.appendChild(avisoAtual);

    relogioDoAviso = setTimeout(() => {
      if (avisoAtual) avisoAtual.remove();
      avisoAtual = null;
    }, 2200);
  }

  /** Copia um texto; devolve uma promessa de true/false. */
  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(
        () => true,
        () => copiarPeloCampo(texto)
      );
    }
    return Promise.resolve(copiarPeloCampo(texto));
  }

  // Caminho antigo, para quando a página é aberta direto do disco (file://).
  function copiarPeloCampo(texto) {
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(campo);
    campo.select();

    let deuCerto = false;
    try {
      deuCerto = document.execCommand("copy");
    } catch (erro) {
      deuCerto = false;
    }

    campo.remove();
    return deuCerto;
  }

  window.Site = {
    DADOS,
    $,
    $$,
    h,
    param,
    plural,
    duracao,
    normalizar,
    icone,
    Guarda,
    Estudo,
    descreverSalvo,
    aviso,
    copiar,
    url,
    codigoDe,
    topico: (id) => TOPICOS[id] || null,
    trecho: (id) => TRECHOS[id] || null,
    linguagem: (id) => LINGUAGENS[id] || null,
    demo: (id) => DEMOS[id] || null,
    leitura: (apelido) => LEITURAS[apelido] || null,
    leituras: () => Object.values(LEITURAS),
  };
})();
