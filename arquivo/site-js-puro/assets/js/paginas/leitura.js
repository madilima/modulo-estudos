/**
 * leitura.js — página de leitura (leitura.html?a=<apelido>)
 *
 * O texto não vem no índice: cada um mora em assets/conteudo/<apelido>.js e é
 * carregado por uma tag <script> só quando alguém abre a leitura. Assim o site
 * funciona até aberto direto do disco, sem servidor e sem fetch.
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, plural, duracao, url, param, Estudo } = window.Site;
  const Pecas = window.Pecas;

  const apelido = param("a");
  const ficha = window.Site.leitura(apelido);

  const artigo = $("[data-artigo]");

  // -------------------------------------------------------------------------
  // Texto inexistente
  // -------------------------------------------------------------------------

  if (!ficha) {
    $("[data-topo]").innerHTML =
      '<h1 class="leitura-topo__titulo">Texto <span class="marca-texto">não encontrado</span></h1>' +
      '<p class="texto-grande">Esse endereço não corresponde a nenhum texto do caderno. Ele pode ter sido renomeado.</p>';
    artigo.innerHTML =
      '<p>Volte para as <a href="index.html#trilhas">trilhas de estudo</a> ou aperte <kbd>Ctrl K</kbd> para buscar pelo título.</p>';
    return;
  }

  const topico = window.Site.topico(ficha.topico);
  const posicao = topico.materiais.findIndex((material) => material.apelido === apelido);
  const anterior = topico.materiais[posicao - 1] || null;
  const proxima = topico.materiais[posicao + 1] || null;

  // O texto cru de cada bloco de código, na ordem em que aparecem no artigo.
  let codigos = [];

  document.title = ficha.titulo + " · Módulo Estudos";
  Estudo.registrarVisita(apelido);

  // -------------------------------------------------------------------------
  // Cabeçalho
  // -------------------------------------------------------------------------

  function rotuloDeLida(lida) {
    return (lida ? icone("check") : icone("verificado")) + "<span>" + (lida ? "Lido" : "Marcar como lido") + "</span>";
  }

  function desenharTopo() {
    const lida = Estudo.lida(apelido);

    $("[data-topo]").innerHTML =
      '<nav class="caminho" aria-label="Você está em"><a href="index.html">Tópicos de Estudo</a><span>/</span>' +
      '<a href="' + h(url.topico(topico.id)) + '">' + h(topico.titulo) + "</a><span>/</span>" +
      "<span>" + h(ficha.grupo) + "</span><span>/</span>" +
      '<span class="etiqueta etiqueta--lilas">' + (posicao + 1) + " de " + topico.materiais.length + "</span></nav>" +
      '<div class="leitura-topo">' +
      '<div class="pilha" style="--vao:0.75rem">' +
      '<h1 class="leitura-topo__titulo">' + h(ficha.titulo) + "</h1>" +
      '<div class="fileira" style="--vao:0.5rem" data-esconder-no-foco>' +
      '<a class="pilula" href="' + h(url.topico(topico.id)) + '">' + h(topico.titulo) + "</a>" +
      '<span class="pilula pilula--neutra">' + icone("relogio") + duracao(ficha.minutos) + " de leitura</span>" +
      '<span class="pilula pilula--neutra">' + ficha.palavras.toLocaleString("pt-BR") + " palavras</span>" +
      (ficha.formato === "notebook" ? '<span class="pilula">' + icone("grafico") + "Notebook</span>" : "") +
      "</div>" +
      '<a class="leitura-topo__arquivo" data-esconder-no-foco href="' + h(url.github(ficha.caminho)) + '" target="_blank" rel="noopener" title="Abrir o arquivo no GitHub">' +
      icone("arquivo") + h(ficha.caminho) + "</a>" +
      "</div>" +
      '<div class="leitura-topo__acoes">' +
      Pecas.botaoSalvar("leitura", apelido, { classe: "botao" }) +
      '<button type="button" class="botao" data-foco aria-pressed="false" title="Mostra só o texto (Esc sai)">' + icone("foco") + "<span>Modo foco</span></button>" +
      '<button type="button" class="botao ' + (lida ? "is-ativo" : "botao--primario") + '" data-lida aria-pressed="' + lida + '">' + rotuloDeLida(lida) + "</button>" +
      "</div></div>";
  }

  // -------------------------------------------------------------------------
  // Lateral: sumário e trilha
  // -------------------------------------------------------------------------

  function desenharLateral(indice) {
    // O primeiro título costuma ser o do documento, que já está no cabeçalho.
    const entradas = indice.filter((item, i) => !(i === 0 && item.nivel === 1));
    const menor = entradas.reduce((nivel, item) => Math.min(nivel, item.nivel), 6);
    const visiveis = entradas.filter((item) => item.nivel <= menor + 1);
    const andamento = Estudo.progresso(topico);

    $("[data-lateral]").innerHTML =
      (visiveis.length > 1
        ? '<nav class="cartao" aria-label="Neste texto">' +
          '<div class="cartao__cabeca cartao__cabeca--suave"><h2 class="cartao__titulo">' + icone("lista") + "Neste texto</h2>" +
          '<span class="rotulo">' + visiveis.length + "</span></div>" +
          '<div class="sumario" data-sumario>' +
          visiveis
            .map(
              (item) =>
                '<a href="#' + h(item.apelido) + '" data-nivel="' + (item.nivel === menor ? 2 : 3) + '">' + h(item.texto) + "</a>"
            )
            .join("") +
          "</div></nav>"
        : "") +
      '<div class="cartao cartao--suave" data-cartao-trilha><div class="cartao__corpo">' +
      '<div class="fileira" style="--vao:0.625rem;flex-wrap:nowrap">' + Pecas.sigla(topico, { pequena: true }) +
      '<a class="titulo-cartao" style="font-size:1rem" href="' + h(url.topico(topico.id)) + '">' + h(topico.titulo) + "</a></div>" +
      Pecas.progresso(andamento.feitas, andamento.total) +
      '<a class="botao botao--pequeno botao--bloco" href="' + h(url.topico(topico.id)) + '#material">Ver a trilha inteira' + icone("seta-direita") + "</a>" +
      "</div></div><section data-postits></section>";

    window.PostIts.montar($("[data-postits]"), { leitura: apelido });
  }

  // -------------------------------------------------------------------------
  // Rodapé do texto: concluir e vizinhos
  // -------------------------------------------------------------------------

  function desenharConcluir() {
    const lida = Estudo.lida(apelido);
    const caixa = $("[data-concluir]");

    caixa.hidden = false;
    caixa.classList.toggle("is-lida", lida);
    caixa.innerHTML =
      '<div><strong class="titulo-cartao">' + (lida ? "Texto concluído" : "Terminou a leitura?") + "</strong>" +
      '<p class="texto-pequeno">' +
      (lida
        ? "Ele conta no progresso da trilha " + h(topico.titulo) + "."
        : "Marque como lido para o progresso da trilha andar.") +
      "</p></div>" +
      '<div class="fileira" style="--vao:0.625rem">' +
      '<button type="button" class="botao ' + (lida ? "" : "botao--primario") + '" data-lida aria-pressed="' + lida + '">' +
      (lida ? icone("recarregar") + "<span>Desmarcar</span>" : icone("check") + "<span>Marcar como lido</span>") + "</button>" +
      (lida && proxima
        ? '<a class="botao botao--primario" href="' + h(url.leitura(proxima.apelido)) + '">Próximo texto' + icone("seta-direita") + "</a>"
        : "") +
      "</div>";
  }

  function desenharVizinhos() {
    const cartao = (material, classe, rotulo) =>
      '<a class="vizinho ' + classe + '" href="' + h(url.leitura(material.apelido)) + '">' +
      '<span class="rotulo">' + rotulo + "</span>" +
      '<span class="vizinho__titulo">' + h(material.titulo) + "</span>" +
      '<span class="rotulo">' + duracao(material.minutos) + "</span></a>";

    $("[data-vizinhos]").innerHTML =
      (anterior ? cartao(anterior, "", "← Anterior") : "") +
      (proxima ? cartao(proxima, "vizinho--proximo", "Próximo →") : "");
  }

  function alternarLida() {
    const lida = Estudo.alternarLida(apelido);

    desenharTopo();
    desenharConcluir();

    // O cabeçalho foi redesenhado: o botão de foco precisa refletir o estado atual.
    if (document.body.classList.contains("modo-foco")) alternarFoco(true);

    // O cartão da trilha na lateral mostra o progresso: atualiza só a barra.
    const cartao = $("[data-cartao-trilha] .progresso");
    if (cartao) {
      const andamento = Estudo.progresso(topico);
      cartao.outerHTML = Pecas.progresso(andamento.feitas, andamento.total);
    }

    window.Site.aviso(lida ? "Marcado como lido" : "Desmarcado");
  }

  // -------------------------------------------------------------------------
  // Rolagem: barra de progresso e item ativo do sumário
  // -------------------------------------------------------------------------

  function acompanharRolagem() {
    const barra = $("[data-rolagem]");
    const titulos = $$("[data-sumario] a").map((link) => ({
      link,
      alvo: document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1))),
    }));

    let agendado = false;

    function atualizar() {
      agendado = false;

      const caixa = artigo.getBoundingClientRect();
      const percorrido = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - caixa.top) / Math.max(1, caixa.height)));
      barra.style.width = percorrido * 100 + "%";

      // O título ativo é o último que já passou do topo da área de leitura.
      let ativo = null;
      for (const item of titulos) {
        if (item.alvo && item.alvo.getBoundingClientRect().top <= 140) ativo = item;
      }

      titulos.forEach((item) => {
        if (item === ativo) item.link.setAttribute("aria-current", "true");
        else item.link.removeAttribute("aria-current");
      });

      if (ativo) {
        const sumario = ativo.link.parentElement;
        const fora = ativo.link.offsetTop < sumario.scrollTop || ativo.link.offsetTop > sumario.scrollTop + sumario.clientHeight - 40;
        if (fora) sumario.scrollTop = ativo.link.offsetTop - sumario.clientHeight / 2;
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (agendado) return;
        agendado = true;
        window.requestAnimationFrame(atualizar);
      },
      { passive: true }
    );

    atualizar();
  }

  // -------------------------------------------------------------------------
  // Conteúdo
  // -------------------------------------------------------------------------

  function mostrarTexto(conteudo) {
    const convertido = window.Markdown.converter(conteudo.markdown, {
      imagens: conteudo.imagens,
      links: conteudo.links,
    });

    codigos = convertido.codigos;
    artigo.innerHTML = convertido.html;

    desenharLateral(convertido.indice);
    desenharConcluir();
    desenharVizinhos();
    acompanharRolagem();

    // Endereço com âncora (#secao): a seção só existe agora, então rola até ela.
    if (window.location.hash) {
      const alvo = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (alvo) alvo.scrollIntoView();
    }
  }

  function carregarTexto() {
    const script = document.createElement("script");
    script.src = "assets/conteudo/" + apelido + ".js";

    script.onload = () => {
      const conteudo = window.CONTEUDO && window.CONTEUDO[apelido];
      if (conteudo) mostrarTexto(conteudo);
      else script.onerror();
    };

    script.onerror = () => {
      artigo.innerHTML =
        '<blockquote class="aviso aviso--cuidado"><p><strong>Não foi possível carregar este texto.</strong></p>' +
        "<p>O arquivo <code>assets/conteudo/" + h(apelido) + ".js</code> não foi encontrado. Rode " +
        "<code>node modulo/site/gerar-dados.js</code> para gerar o conteúdo de novo.</p></blockquote>";
    };

    document.head.appendChild(script);
  }

  // -------------------------------------------------------------------------
  // Eventos
  // -------------------------------------------------------------------------

  function alternarFoco(ligar) {
    const ativo = typeof ligar === "boolean" ? ligar : !document.body.classList.contains("modo-foco");
    document.body.classList.toggle("modo-foco", ativo);

    const botao = $("[data-foco]");
    if (botao) {
      botao.setAttribute("aria-pressed", String(ativo));
      botao.classList.toggle("is-ativo", ativo);
      $("span", botao).textContent = ativo ? "Sair do foco" : "Modo foco";
    }
  }

  document.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-lida]")) return alternarLida();
    if (evento.target.closest("[data-foco]")) return alternarFoco();

    // Botões dos blocos de código do artigo.
    const botao = evento.target.closest(".janela--leitura [data-acao]");
    if (!botao) return;

    const bloco = codigos[Number(botao.closest("[data-codigo]").dataset.codigo)];
    if (!bloco) return;

    if (botao.dataset.acao === "copiar") {
      window.Site.copiar(bloco.codigo).then((deuCerto) => {
        Pecas.confirmarNoBotao(botao, deuCerto ? "Copiado" : "Não deu");
      });
    }

    if (botao.dataset.acao === "rodar") {
      // O código vai no próprio endereço: funciona sem servidor e sem armazenamento.
      window.location.href = "laboratorio.html?de=" + encodeURIComponent(apelido) + "#c=" + encodeURIComponent(bloco.codigo);
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && document.body.classList.contains("modo-foco") && !$(".cortina")) {
      alternarFoco(false);
    }
  });

  desenharTopo();
  carregarTexto();
})();
