/**
 * componentes.js — peças de interface que aparecem em mais de uma página.
 *
 * Cada função devolve HTML em texto; as páginas juntam as peças e colocam no
 * DOM de uma vez. Os cliques (copiar, expandir, salvar) são tratados aqui, por
 * delegação, então qualquer peça funciona onde quer que seja inserida.
 */
(function () {
  "use strict";

  const { h, icone, plural, duracao, url, Estudo } = window.Site;
  const Realce = window.Realce;

  // Acima disto a janela de código nasce recolhida.
  const LINHAS_VISIVEIS = 22;

  // -------------------------------------------------------------------------
  // Sigla: a "moeda" de uma trilha ou linguagem
  // -------------------------------------------------------------------------

  const COR_DA_AREA = {
    frontend: "",
    web: "",
    backend: "sigla--roxo",
    dados: "sigla--rosa",
    fundamentos: "sigla--neutro",
    extras: "sigla--vinho",
  };

  function sigla(item, opcoes) {
    const config = opcoes || {};
    const classes = ["sigla", COR_DA_AREA[item.area || item.categoria] || ""];

    if (item.sigla.length > 2) classes.push("sigla--longa");
    if (config.pequena) classes.push("sigla--pequena");

    return '<span class="' + classes.join(" ").trim() + '" aria-hidden="true">' + h(item.sigla) + "</span>";
  }

  // -------------------------------------------------------------------------
  // Barra de progresso
  // -------------------------------------------------------------------------

  function progresso(feitas, total, rotulo) {
    const pct = total ? Math.round((feitas / total) * 100) : 0;
    const estado = pct === 0 ? " data-vazio" : pct === 100 ? " data-cheio" : "";

    return (
      '<div class="progresso">' +
      '<div class="progresso__legenda"><span>' + h(rotulo || feitas + " de " + total + " lidos") + "</span>" +
      "<strong>" + pct + "%</strong></div>" +
      '<div class="progresso__trilho" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct +
      '" aria-label="' + h(rotulo || "Progresso de leitura") + '">' +
      '<div class="progresso__barra"' + estado + ' style="width:' + pct + '%"></div></div></div>'
    );
  }

  // -------------------------------------------------------------------------
  // Botão de salvar (textos, trechos e demos)
  // -------------------------------------------------------------------------

  function botaoSalvar(tipo, id, opcoes) {
    const config = opcoes || {};
    const salvo = Estudo.salvo(tipo, id);

    return (
      '<button type="button" class="' + (config.classe || "botao botao--pequeno") + (salvo ? " is-ativo" : "") +
      '" data-acao="salvar" data-tipo="' + h(tipo) + '" data-id="' + h(id) + '" aria-pressed="' + salvo + '">' +
      icone("marcador") + '<span data-rotulo>' + (salvo ? "Salvo" : "Salvar") + "</span></button>"
    );
  }

  // -------------------------------------------------------------------------
  // Janela de código
  // -------------------------------------------------------------------------

  /**
   * Desenha um trecho como uma janela de terminal.
   *
   * opcoes.amostra   número de linhas: mostra só o começo, sem botão de expandir
   * opcoes.compacta  barra enxuta: só o nome do arquivo e o botão de copiar
   * opcoes.rodape    false esconde a faixa com o arquivo de origem
   * opcoes.acoes     HTML extra para o canto direito do rodapé
   * opcoes.alta      sombra maior (janela em destaque)
   */
  function janela(trecho, opcoes) {
    const config = opcoes || {};
    const codigo = window.Site.codigoDe(trecho.id);
    const arquivo = trecho.arquivo.split("/").pop();
    const longa = !config.amostra && trecho.linhas > LINHAS_VISIVEIS + 6;

    const corpo = Realce.bloco(codigo, trecho.linguagem, config.amostra ? { limite: config.amostra } : null);

    const rodape =
      config.rodape === false
        ? ""
        : '<div class="janela__rodape">' +
          '<a class="caminho-arquivo" href="' + h(url.github(trecho.arquivo)) + '" target="_blank" rel="noopener" title="Abrir o arquivo no GitHub">' +
          h(trecho.arquivo) + "</a>" +
          '<span class="fileira" style="--vao:0.5rem">' +
          "<span>" + h(trecho.referencia) + " · " + plural(trecho.linhas, "linha") + "</span>" +
          (config.acoes || "") +
          "</span></div>";

    return (
      '<figure class="janela' + (config.alta ? " janela--alta" : "") + (longa ? " is-recolhida" : "") + '"' +
      (longa ? " data-longa" : "") + ' data-trecho="' + h(trecho.id) + '">' +
      '<figcaption class="janela__barra">' +
      '<span class="janela__esquerda">' +
      (config.compacta ? "" : '<span class="janela__luzes" aria-hidden="true"><i></i><i></i><i></i></span>') +
      '<span class="janela__titulo">' + h(arquivo) + "</span></span>" +
      '<span class="janela__acoes">' +
      (config.compacta ? "" : '<span class="etiqueta etiqueta--neutro">' + h(Realce.rotulo(trecho.linguagem)) + "</span>") +
      '<button type="button" class="janela__botao" data-acao="copiar">' + icone("copiar") + "<span data-rotulo>Copiar</span></button>" +
      "</span></figcaption>" +
      '<div class="janela__corpo">' + corpo + "</div>" +
      (longa
        ? '<button type="button" class="janela__expandir" data-acao="expandir" data-linhas="' + trecho.linhas + '" aria-expanded="false">Mostrar as ' +
          trecho.linhas + " linhas</button>"
        : "") +
      rodape +
      "</figure>"
    );
  }

  // -------------------------------------------------------------------------
  // Linha de um texto de estudo (listas de leitura)
  // -------------------------------------------------------------------------

  function linhaLeitura(material, opcoes) {
    const config = opcoes || {};
    const lida = Estudo.lida(material.apelido);
    const topico = config.mostrarTrilha ? window.Site.topico(material.topico) : null;

    return (
      '<a class="leitura-linha' + (lida ? " is-lida" : "") + '" href="' + h(url.leitura(material.apelido)) + '">' +
      '<span class="leitura-linha__marca" aria-hidden="true">' + (lida ? icone("check") : "") + "</span>" +
      '<span class="leitura-linha__texto">' +
      '<span class="leitura-linha__titulo">' + h(material.titulo) + "</span>" +
      (config.resumo !== false && material.resumo
        ? '<span class="leitura-linha__resumo">' + h(material.resumo) + "</span>"
        : "") +
      "</span>" +
      '<span class="leitura-linha__meta">' +
      (topico ? '<span class="etiqueta etiqueta--fina">' + h(topico.titulo) + "</span>" : "") +
      (material.formato === "notebook" ? '<span class="etiqueta etiqueta--lilas">Notebook</span>' : "") +
      '<span class="leitura-linha__tempo">' + duracao(material.minutos) + "</span>" +
      icone("seta-direita") +
      "</span>" +
      (lida ? '<span class="so-leitor">(lido)</span>' : "") +
      "</a>"
    );
  }

  // -------------------------------------------------------------------------
  // Cartão de trilha
  // -------------------------------------------------------------------------

  // As curvas da capa: a mesma ideia de gráfico de movimento, em três desenhos.
  const CURVAS = [
    "M-5 74C25 74 30 24 58 24s30 46 56 46 26-52 51-52",
    "M-5 62C20 20 40 20 62 46s40 34 58 4 28-30 45-26",
    "M-5 30C20 30 28 78 56 78s30-58 58-58 30 40 51 40",
  ];

  /** Capa desenhada de uma trilha: a cor vem da área; a curva, do número. */
  function capa(topico) {
    const curva = CURVAS[Number(topico.numero) % CURVAS.length];

    return (
      '<span class="capa" data-area="' + h(topico.area) + '" aria-hidden="true">' +
      '<svg viewBox="0 0 160 100" preserveAspectRatio="none"><path d="' + curva + 'V105H-5Z"/><path d="' + curva + '"/></svg>' +
      '<span class="capa__sigla">' + h(topico.sigla) + "</span></span>"
    );
  }

  function cartaoTopico(topico) {
    const andamento = Estudo.progresso(topico);
    const proxima = Estudo.proxima(topico);
    const area = window.Site.DADOS.areas.find((item) => item.id === topico.area);
    const endereco = h(url.topico(topico.id));

    const acao =
      andamento.feitas > 0 && proxima
        ? "Continuar"
        : andamento.total > 0 && !proxima
          ? "Revisar"
          : "Abrir";

    return (
      '<article class="trilha" data-area="' + h(topico.area) + '">' +
      capa(topico) +
      '<div class="trilha__corpo">' +
      '<div class="trilha__topo"><h3 class="titulo-cartao"><a href="' + endereco + '">' + h(topico.titulo) + "</a></h3>" +
      '<span class="pilula">' + plural(topico.materiais.length, "texto") + "</span></div>" +
      '<p class="trilha__descricao">' + h(topico.descricao) + "</p>" +
      '<div class="trilha__pe">' +
      '<span class="texto-pequeno"><strong>' + h(area ? area.titulo : topico.area) + "</strong> · " +
      (andamento.feitas > 0 ? andamento.feitas + " de " + andamento.total + " lidos" : h(topico.subtitulo)) + "</span>" +
      '<span class="trilha__progresso" aria-hidden="true"><i style="width:' + andamento.pct + '%"></i></span>' +
      '<a class="botao-redondo" href="' + endereco + '" aria-label="' + acao + " " + h(topico.titulo) + '">' +
      icone("seta-direita") + "</a>" +
      "</div></div></article>"
    );
  }

  // O gato do logotipo do Flexbox Miau (flexbox-miau/index.html).
  function gato(pelo, olho) {
    return (
      '<svg viewBox="0 0 40 36" aria-hidden="true"><path fill="' + pelo + '" stroke="#211921" stroke-width="1.5" ' +
      'd="M4 15 6 1l9.5 7.2Q20 6.8 24.5 8.2L34 1l2 14q3 5.5 0 11-6 9-16 9T4 26q-3-5.5 0-11Z"/>' +
      '<ellipse fill="' + olho + '" cx="13.5" cy="20" rx="2.2" ry="2.8"/><ellipse fill="' + olho + '" cx="26.5" cy="20" rx="2.2" ry="2.8"/></svg>'
    );
  }

  // -------------------------------------------------------------------------
  // Cartão de demo (playground)
  // -------------------------------------------------------------------------

  const ICONE_DA_CATEGORIA = {
    jogo: "jogo",
    animacao: "brilho",
    "mini-app": "calculadora",
    pagina: "janela",
  };

  function cartaoDemo(demo) {
    return (
      '<a class="cartao cartao--link demo" href="' + h(url.jogar(demo.id)) + '" data-categoria="' + h(demo.categoria) + '">' +
      '<div class="demo__capa" aria-hidden="true">' + icone(ICONE_DA_CATEGORIA[demo.categoria] || "play") +
      '<span class="demo__play">' + icone("play") + "</span></div>" +
      '<div class="cartao__corpo">' +
      '<h3 class="titulo-cartao">' + h(demo.titulo) + "</h3>" +
      '<p class="texto-pequeno">' + h(demo.descricao) + "</p>" +
      '<div class="fileira demo__tecnologias" style="--vao:0.375rem">' +
      demo.tecnologias.map((nome) => '<span class="etiqueta etiqueta--fina">' + h(nome) + "</span>").join("") +
      "</div></div></a>"
    );
  }

  // -------------------------------------------------------------------------
  // Cliques (delegação)
  // -------------------------------------------------------------------------

  /** Troca o rótulo de um botão por alguns instantes ("Copiar" → "Copiado"). */
  function confirmarNoBotao(botao, texto) {
    const rotulo = botao.querySelector("[data-rotulo]") || botao;
    const original = rotulo.textContent;

    rotulo.textContent = texto;
    botao.classList.add("is-feito");

    setTimeout(() => {
      rotulo.textContent = original;
      botao.classList.remove("is-feito");
    }, 1600);
  }

  document.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-acao]");
    if (!botao) return;

    const acao = botao.dataset.acao;

    if (acao === "copiar") {
      const dono = botao.closest("[data-trecho]");
      if (!dono) return; // blocos de leitura têm tratamento próprio

      window.Site.copiar(window.Site.codigoDe(dono.dataset.trecho)).then((deuCerto) => {
        confirmarNoBotao(botao, deuCerto ? "Copiado" : "Não deu");
      });
      return;
    }

    if (acao === "expandir") {
      const dona = botao.closest(".janela");
      const recolhida = dona.classList.toggle("is-recolhida");

      botao.setAttribute("aria-expanded", String(!recolhida));
      botao.textContent = recolhida ? "Mostrar as " + botao.dataset.linhas + " linhas" : "Recolher";
      if (recolhida) dona.scrollIntoView({ block: "nearest" });
      return;
    }

    if (acao === "salvar") {
      evento.preventDefault();

      const agoraSalvo = Estudo.alternarSalvo(botao.dataset.tipo, botao.dataset.id);
      const rotulo = botao.querySelector("[data-rotulo]");

      botao.classList.toggle("is-ativo", agoraSalvo);
      botao.setAttribute("aria-pressed", String(agoraSalvo));
      if (rotulo) rotulo.textContent = agoraSalvo ? "Salvo" : "Salvar";

      window.Site.aviso(agoraSalvo ? "Guardado nos seus salvos" : "Removido dos salvos");
    }
  });

  window.Pecas = {
    sigla,
    progresso,
    botaoSalvar,
    janela,
    linhaLeitura,
    capa,
    cartaoTopico,
    gato,
    cartaoDemo,
    confirmarNoBotao,
    ICONE_DA_CATEGORIA,
  };
})();
