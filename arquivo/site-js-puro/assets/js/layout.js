/**
 * layout.js — a moldura comum a todas as páginas.
 *
 * Monta o trilho lateral, o topo, o rodapé, a busca (Ctrl+K) e o painel de
 * salvos dentro da estrutura que já vem no HTML:
 *
 *     <div class="moldura"><div class="mesa"><main>…</main></div></div>
 *
 * Cada página só declara, no <body>, a qual seção pertence:
 *
 *     <body data-secao="topicos | linguagens | snippets | playground | laboratorio">
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, normalizar, url, Estudo } = window.Site;

  const JOGO = DADOS.demos.find((demo) => demo.destaque);

  const SECOES = [
    { id: "topicos", titulo: "Tópicos de Estudo", href: "index.html", icone: "painel" },
    { id: "linguagens", titulo: "Linguagens", href: "linguagens.html", icone: "codigo" },
    { id: "snippets", titulo: "Snippets & Exemplos", href: "snippets.html", icone: "chaves" },
    { id: "playground", titulo: "Playground Interativo", href: "playground.html", icone: "brilho" },
    { id: "laboratorio", titulo: "Laboratório JS", href: "laboratorio.html", icone: "terminal" },
  ];

  if (JOGO) SECOES.push({ id: "jogo", titulo: "Mini-jogo", href: url.jogar(JOGO.id), icone: "jogo" });
  SECOES.push({ id: "postits", titulo: "Post-its", href: "index.html#postits", icone: "nota" });

  // O palco (jogar.html) serve a todas as demos; o jogo tem entrada própria no menu.
  const noJogo = JOGO && document.body.dataset.secao === "playground" && window.Site.param("d") === JOGO.id;
  const secaoAtual = noJogo ? "jogo" : document.body.dataset.secao || "";

  const moldura = $(".moldura");
  const mesa = $(".mesa");

  // -------------------------------------------------------------------------
  // Trilho lateral (no celular, a barra fixa do alto + a fileira de seções)
  // -------------------------------------------------------------------------

  const botaoSalvos = () =>
    '<button type="button" class="botao-icone" data-abrir="salvos" aria-label="Itens salvos">' + icone("marcador") +
    '<span class="botao-icone__conta" data-conta-salvos hidden></span></button>';

  const botaoTema = () => '<button type="button" class="botao-icone" data-tema-alternar></button>';

  function montarTrilho() {
    const pular = document.createElement("a");
    pular.className = "pular";
    pular.href = "#conteudo";
    pular.textContent = "Pular para o conteúdo";
    document.body.prepend(pular);

    const trilho = document.createElement("header");
    trilho.className = "trilho";
    trilho.innerHTML =
      '<div class="trilho__topo">' +
      '<a class="marca" href="index.html" aria-label="Módulo Estudos, página inicial">' +
      '<span class="marca__icone">' + icone("terminal") + "</span>" +
      '<span class="marca__nome">Módulo Estudos</span></a>' +
      '<div class="trilho__acoes">' +
      '<button type="button" class="botao-icone" data-abrir="busca" aria-label="Buscar">' + icone("busca") + "</button>" +
      botaoSalvos() + botaoTema() + "</div></div>" +
      '<nav class="trilho__nav" aria-label="Seções">' +
      SECOES.map(
        (secao) =>
          '<a class="trilho__link" href="' + h(secao.href) + '"' + (secao.id === secaoAtual ? ' aria-current="page"' : "") + ">" +
          icone(secao.icone) + "<span>" + h(secao.titulo) + "</span></a>"
      ).join("") +
      "</nav>" +
      '<div class="trilho__pe"><div class="sequencia" data-sequencia></div>' +
      '<button type="button" class="trilho__link" data-tema-alternar data-com-texto></button></div>';

    moldura.prepend(trilho);

    // No celular as seções rolam de lado: a atual precisa nascer visível.
    const atual = $('[aria-current="page"]', trilho);
    const nav = $(".trilho__nav", trilho);
    if (atual) nav.scrollLeft = atual.offsetLeft - nav.offsetLeft - 24;
  }

  function desenharSequencia() {
    const dias = Estudo.sequencia();
    const ativos = Estudo.semana().filter((dia) => dia.total > 0).length;

    $("[data-sequencia]").innerHTML =
      '<span class="sequencia__rotulo">Sequência de estudo</span>' +
      '<span class="sequencia__linha"><strong>' + window.Site.plural(dias, "dia") + "</strong>" +
      "<span>" + ativos + " de 7 na semana</span></span>" +
      '<span class="barra" aria-hidden="true"><i style="width:' + (ativos / 7) * 100 + '%"></i></span>';
  }

  // -------------------------------------------------------------------------
  // Topo da mesa: busca e atalhos (só no desktop; no celular ficam no trilho)
  // -------------------------------------------------------------------------

  function montarTopo() {
    const topo = document.createElement("div");
    topo.className = "topo envolucro";
    topo.innerHTML =
      '<button type="button" class="busca-gatilho" data-abrir="busca">' + icone("busca") +
      "<span>Buscar textos, trechos, demos…</span><kbd>Ctrl K</kbd></button>" +
      '<div class="topo__acoes">' + botaoSalvos() +
      '<a class="botao-icone" href="' + h(DADOS.perfil.github) + '" target="_blank" rel="noopener" aria-label="GitHub de ' +
      h(DADOS.perfil.nome) + '">' + icone("github") + "</a>" + botaoTema() + "</div>";

    mesa.prepend(topo);
  }

  function atualizarContador() {
    const total = Estudo.salvos().length;

    $$("[data-conta-salvos]").forEach((conta) => {
      conta.hidden = total === 0;
      conta.textContent = total;
    });
  }

  function desenharTema() {
    const escuro = window.Tema.atual() === "escuro";
    const destino = escuro ? "Tema claro" : "Tema escuro";

    $$("[data-tema-alternar]").forEach((botao) => {
      const comTexto = "comTexto" in botao.dataset;
      botao.innerHTML = icone(escuro ? "sol" : "lua") + (comTexto ? "<span>" + destino + "</span>" : "");
      if (!comTexto) botao.setAttribute("aria-label", "Mudar para o " + destino.toLowerCase());
    });
  }

  // -------------------------------------------------------------------------
  // Rodapé
  // -------------------------------------------------------------------------

  function montarRodape() {
    const perfil = DADOS.perfil;
    const [ano, mes, dia] = DADOS.geradoEm.split("-");

    const rodape = document.createElement("footer");
    rodape.className = "rodape";
    rodape.innerHTML =
      '<div class="envolucro">' +
      '<div class="rodape__grade">' +
      // --- sobre ---
      '<div class="pilha" style="--vao:0.75rem">' +
      '<div class="fileira" style="--vao:0.625rem"><span class="caixa-icone caixa-icone--grande">' + icone("codigo") + "</span>" +
      '<strong class="titulo-cartao" >Módulo Estudos</strong></div>' +
      '<p class="texto-pequeno">' + h(perfil.bio) + "</p>" +
      '<span><span class="etiqueta etiqueta--neutro">Atualizado em ' + dia + "/" + mes + "/" + ano + "</span></span>" +
      "</div>" +
      // --- linguagens ---
      "<div>" +
      '<h2 class="rodape__titulo">Índice de linguagens</h2>' +
      '<div class="rodape__siglas">' +
      DADOS.linguagens
        .map(
          (linguagem) =>
            '<a class="rodape__sigla" href="' + h(url.snippets({ ling: linguagem.id })) + '" title="' +
            h(linguagem.nome) + '">' + h(linguagem.sigla) + "</a>"
        )
        .join("") +
      "</div>" +
      '<p class="texto-pequeno" style="margin-top:0.875rem">' + DADOS.trechos.length +
      " trechos recortados dos arquivos reais do repositório.</p>" +
      "</div>" +
      // --- trilhas ---
      "<div>" +
      '<h2 class="rodape__titulo">Trilhas</h2>' +
      '<ul class="rodape__lista">' +
      DADOS.topicos
        .slice()
        .sort((a, b) => b.materiais.length - a.materiais.length)
        .slice(0, 5)
        .map(
          (topico) =>
            '<li><a href="' + h(url.topico(topico.id)) + '">' + icone("seta-direita") + h(topico.titulo) + "</a></li>"
        )
        .join("") +
      '<li><a href="index.html#trilhas">' + icone("seta-direita") + "Ver as " + DADOS.topicos.length + " trilhas</a></li>" +
      "</ul></div>" +
      // --- contato ---
      "<div>" +
      '<h2 class="rodape__titulo">Contato</h2>' +
      '<ul class="rodape__lista">' +
      '<li><a href="' + h(perfil.github) + '" target="_blank" rel="noopener">' + icone("github") + "GitHub</a></li>" +
      '<li><a href="' + h(perfil.linkedin) + '" target="_blank" rel="noopener">' + icone("linkedin") + "LinkedIn</a></li>" +
      '<li><a href="' + h(perfil.portfolio) + '" target="_blank" rel="noopener">' + icone("externo") + "Portfólio</a></li>" +
      '<li><a href="mailto:' + h(perfil.email) + '">' + icone("email") + h(perfil.email) + "</a></li>" +
      "</ul></div>" +
      "</div>" +
      '<div class="rodape__base">' +
      "<span>© " + ano + " " + h(perfil.nomeCompleto) + " · JavaScript puro, sem framework e sem build</span>" +
      '<a href="' + h(perfil.repositorio) + '" target="_blank" rel="noopener">Repositório no GitHub</a>' +
      "</div></div>";

    mesa.appendChild(rodape);
  }

  // -------------------------------------------------------------------------
  // Cortina: base da busca e do painel de salvos
  // -------------------------------------------------------------------------

  let cortinaAberta = null;
  let focoAnterior = null;

  function abrirCortina(conteudo, classe) {
    fecharCortina();
    focoAnterior = document.activeElement;

    cortinaAberta = document.createElement("div");
    cortinaAberta.className = "cortina" + (classe ? " " + classe : "");
    cortinaAberta.appendChild(conteudo);
    document.body.appendChild(cortinaAberta);
    document.body.style.overflow = "hidden";

    // Clicar fora do conteúdo fecha.
    cortinaAberta.addEventListener("mousedown", (evento) => {
      if (evento.target === cortinaAberta) fecharCortina();
    });
  }

  function fecharCortina() {
    if (!cortinaAberta) return;

    cortinaAberta.remove();
    cortinaAberta = null;
    document.body.style.overflow = "";

    if (focoAnterior && focoAnterior.focus) focoAnterior.focus();
  }

  /** Mantém o Tab circulando dentro do diálogo aberto. */
  function prenderFoco(evento) {
    if (!cortinaAberta || evento.key !== "Tab") return;

    const focaveis = $$("a[href], button:not([disabled]), input", cortinaAberta);
    if (focaveis.length === 0) return;

    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];

    if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  // -------------------------------------------------------------------------
  // Busca
  // -------------------------------------------------------------------------

  let indice = null;

  /** O índice é montado na primeira busca: abrir uma página não paga por ele. */
  function montarIndice() {
    if (indice) return indice;

    indice = [];

    DADOS.topicos.forEach((topico) => {
      indice.push({
        grupo: "Trilhas",
        titulo: topico.titulo,
        sub: topico.subtitulo,
        extra: topico.destaques.join(" "),
        href: url.topico(topico.id),
        icone: "trilha",
      });

      topico.materiais.forEach((material) => {
        indice.push({
          grupo: "Textos",
          titulo: material.titulo,
          sub: topico.titulo + " · " + material.grupo,
          extra: material.resumo,
          href: url.leitura(material.apelido),
          icone: material.formato === "notebook" ? "grafico" : "livro",
        });
      });
    });

    DADOS.trechos.forEach((trecho) => {
      indice.push({
        grupo: "Trechos de código",
        titulo: trecho.titulo,
        sub: window.Realce.rotulo(trecho.linguagem) + " · " + trecho.arquivo.split("/").pop(),
        extra: trecho.nota,
        href: url.trecho(trecho.id),
        icone: "chaves",
      });
    });

    DADOS.demos.forEach((demo) => {
      indice.push({
        grupo: "Playground",
        titulo: demo.titulo,
        sub: demo.tecnologias.join(" · "),
        extra: demo.descricao,
        href: url.jogar(demo.id),
        icone: window.Pecas.ICONE_DA_CATEGORIA[demo.categoria] || "play",
      });
    });

    indice.forEach((item) => {
      item.noTitulo = normalizar(item.titulo);
      item.noResto = normalizar(item.sub + " " + item.extra);
    });

    return indice;
  }

  function procurar(consulta) {
    const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
    if (termos.length === 0) return [];

    return montarIndice()
      .map((item) => {
        let pontos = 0;

        for (const termo of termos) {
          const noTitulo = item.noTitulo.indexOf(termo);

          if (noTitulo === 0) pontos += 6;
          else if (noTitulo > 0) pontos += item.noTitulo[noTitulo - 1] === " " ? 4 : 3;
          else if (item.noResto.indexOf(termo) !== -1) pontos += 1;
          else return null; // todos os termos precisam aparecer
        }

        if (item.grupo === "Trilhas") pontos += 2;
        return { item, pontos };
      })
      .filter(Boolean)
      .sort((a, b) => b.pontos - a.pontos || a.item.titulo.localeCompare(b.item.titulo, "pt-BR"))
      .map((achado) => achado.item);
  }

  /** Marca no título os pedaços que casaram com a busca. */
  function destacar(titulo, consulta) {
    const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
    const base = normalizar(titulo);
    const marcas = new Array(titulo.length).fill(false);

    // A normalização pode mudar o tamanho do texto (ligaduras, por exemplo);
    // nesse caso raro, o título vai sem destaque em vez de destacar errado.
    if (base.length !== titulo.length) return h(titulo);

    termos.forEach((termo) => {
      let de = base.indexOf(termo);
      while (de !== -1) {
        for (let i = de; i < de + termo.length; i++) marcas[i] = true;
        de = base.indexOf(termo, de + termo.length);
      }
    });

    let html = "";
    let aberto = false;

    for (let i = 0; i < titulo.length; i++) {
      if (marcas[i] && !aberto) html += "<mark>";
      if (!marcas[i] && aberto) html += "</mark>";
      aberto = marcas[i];
      html += h(titulo[i]);
    }

    return html + (aberto ? "</mark>" : "");
  }

  const ORDEM_DOS_GRUPOS = ["Trilhas", "Textos", "Trechos de código", "Playground"];
  const LIMITE_POR_GRUPO = 6;

  function abrirBusca() {
    const caixa = document.createElement("div");
    caixa.className = "busca";
    caixa.setAttribute("role", "dialog");
    caixa.setAttribute("aria-modal", "true");
    caixa.setAttribute("aria-label", "Buscar no site");
    caixa.innerHTML =
      '<div class="busca__campo">' + icone("busca") +
      '<input type="search" placeholder="Buscar trilhas, textos, trechos e demos…" autocomplete="off" spellcheck="false" ' +
      'aria-label="Buscar" aria-controls="busca-resultados">' +
      '<button type="button" class="tecla" data-fechar>Esc</button></div>' +
      '<div class="busca__resultados" id="busca-resultados" role="listbox"></div>' +
      '<div class="busca__pe"><span><kbd>↑</kbd> <kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span>' +
      "<span data-total></span></div>";

    abrirCortina(caixa);

    const campo = $("input", caixa);
    const lista = $(".busca__resultados", caixa);
    const total = $("[data-total]", caixa);
    let selecionado = 0;

    function sugestoes() {
      total.textContent = "";
      lista.innerHTML =
        '<div class="rotulo busca__grupo">Atalhos</div>' +
        SECOES.map(
          (secao) =>
            '<a class="busca__item" role="option" href="' + h(secao.href) + '"><span class="caixa-icone">' +
            icone(secao.icone) + '</span><span class="busca__item-texto"><span class="busca__item-titulo">' +
            h(secao.titulo) + "</span></span></a>"
        ).join("");
      marcar(0);
    }

    function desenhar() {
      const consulta = campo.value.trim();
      if (!consulta) return sugestoes();

      const achados = procurar(consulta);
      total.textContent = achados.length + (achados.length === 1 ? " resultado" : " resultados");

      if (achados.length === 0) {
        lista.innerHTML = '<p class="busca__vazio">Nada encontrado para “' + h(consulta) + "”.</p>";
        return;
      }

      lista.innerHTML = ORDEM_DOS_GRUPOS.map((grupo) => {
        const doGrupo = achados.filter((item) => item.grupo === grupo);
        if (doGrupo.length === 0) return "";

        return (
          '<div class="rotulo busca__grupo">' + grupo + " · " + doGrupo.length + "</div>" +
          doGrupo
            .slice(0, LIMITE_POR_GRUPO)
            .map(
              (item) =>
                '<a class="busca__item" role="option" href="' + h(item.href) + '">' +
                '<span class="caixa-icone caixa-icone--neutro">' + icone(item.icone) + "</span>" +
                '<span class="busca__item-texto"><span class="busca__item-titulo">' + destacar(item.titulo, consulta) +
                '</span><span class="busca__item-sub">' + h(item.sub) + "</span></span></a>"
            )
            .join("")
        );
      }).join("");

      marcar(0);
    }

    function marcar(posicao) {
      const itens = $$(".busca__item", lista);
      if (itens.length === 0) return;

      selecionado = (posicao + itens.length) % itens.length;
      itens.forEach((item, i) => item.setAttribute("aria-selected", String(i === selecionado)));
      itens[selecionado].scrollIntoView({ block: "nearest" });
    }

    campo.addEventListener("input", desenhar);

    caixa.addEventListener("keydown", (evento) => {
      if (evento.key === "ArrowDown") {
        evento.preventDefault();
        marcar(selecionado + 1);
      } else if (evento.key === "ArrowUp") {
        evento.preventDefault();
        marcar(selecionado - 1);
      } else if (evento.key === "Enter" && document.activeElement === campo) {
        const alvo = $$(".busca__item", lista)[selecionado];
        if (alvo) window.location.href = alvo.href;
      }
    });

    $("[data-fechar]", caixa).addEventListener("click", fecharCortina);

    sugestoes();
    campo.focus();
  }

  // -------------------------------------------------------------------------
  // Painel de salvos
  // -------------------------------------------------------------------------

  function abrirSalvos() {
    const painel = document.createElement("aside");
    painel.className = "painel";
    painel.setAttribute("role", "dialog");
    painel.setAttribute("aria-modal", "true");
    painel.setAttribute("aria-label", "Itens salvos");

    function desenhar() {
      const salvos = Estudo.salvos();

      painel.innerHTML =
        '<div class="painel__cabeca"><h2 class="cartao__titulo">' + icone("marcador") + "Salvos · " + salvos.length + "</h2>" +
        '<button type="button" class="botao-icone" data-fechar aria-label="Fechar">' + icone("fechar") + "</button></div>" +
        '<div class="painel__corpo">' +
        (salvos.length === 0
          ? '<div class="vazio"><strong>Nada salvo ainda</strong><span class="texto-pequeno">Use o botão “Salvar” em um texto, ' +
            "trecho de código ou demo para encontrá-lo aqui depois. Fica guardado só neste navegador.</span></div>"
          : salvos
              .map((item) => {
                const ficha = window.Site.descreverSalvo(item);
                return (
                  '<div class="item-salvo">' +
                  (ficha.sigla
                    ? window.Pecas.sigla(ficha.sigla, { pequena: true })
                    : '<span class="caixa-icone">' + icone("jogo") + "</span>") +
                  '<span class="item-salvo__texto"><a class="item-salvo__titulo" href="' + h(ficha.href) + '">' +
                  h(ficha.titulo) + '</a><span class="rotulo">' + h(ficha.sub) + "</span></span>" +
                  '<button type="button" class="item-salvo__remover" data-remover data-tipo="' + h(item.tipo) +
                  '" data-id="' + h(item.id) + '" aria-label="Remover ' + h(ficha.titulo) + ' dos salvos">' +
                  icone("lixeira") + "</button></div>"
                );
              })
              .join("")) +
        "</div>";

      $("[data-fechar]", painel).focus();
    }

    painel.addEventListener("click", (evento) => {
      if (evento.target.closest("[data-fechar]")) return fecharCortina();

      const remover = evento.target.closest("[data-remover]");
      if (remover) {
        Estudo.alternarSalvo(remover.dataset.tipo, remover.dataset.id);
        desenhar();
      }
    });

    abrirCortina(painel, "cortina--lado");
    desenhar();
  }

  // -------------------------------------------------------------------------
  // Eventos globais
  // -------------------------------------------------------------------------

  document.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-tema-alternar]")) return window.Tema.alternar();

    const gatilho = evento.target.closest("[data-abrir]");
    if (!gatilho) return;

    if (gatilho.dataset.abrir === "busca") abrirBusca();
    if (gatilho.dataset.abrir === "salvos") abrirSalvos();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && cortinaAberta) {
      fecharCortina();
      return;
    }

    prenderFoco(evento);

    const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(evento.target.tagName) || evento.target.isContentEditable;

    if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === "k") {
      evento.preventDefault();
      abrirBusca();
    } else if (evento.key === "/" && !digitando && !cortinaAberta) {
      evento.preventDefault();
      abrirBusca();
    }
  });

  document.addEventListener("tema:mudou", desenharTema);
  document.addEventListener("estudo:mudou", () => {
    atualizarContador();
    desenharSequencia();
  });

  // Atalho para o HTML estático: <span data-icone="trilha"></span>
  $$("[data-icone]").forEach((elemento) => {
    elemento.innerHTML = icone(elemento.dataset.icone);
  });

  montarTrilho();
  montarTopo();
  montarRodape();
  atualizarContador();
  desenharSequencia();
  desenharTema();

  window.Layout = { abrirBusca, abrirSalvos };
})();
