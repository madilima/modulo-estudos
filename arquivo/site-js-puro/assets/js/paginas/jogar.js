/**
 * jogar.js — o palco do playground (jogar.html?d=flexbox-miau)
 *
 * Abre uma demo do repositório dentro de uma moldura (iframe), com reinício,
 * tela cheia e, no caso do jogo, o progresso acompanhado ao vivo.
 *
 * A demo roda como ela é: os arquivos originais não são copiados nem
 * alterados, só carregados a partir da pasta em que moram.
 */
(function () {
  "use strict";

  const { DADOS, $, h, icone, url, param, Guarda } = window.Site;
  const Pecas = window.Pecas;

  const demo = window.Site.demo(param("d"));

  // -------------------------------------------------------------------------
  // Demo inexistente
  // -------------------------------------------------------------------------

  if (!demo) {
    $("[data-topo]").innerHTML =
      '<h1 class="titulo-pagina">Demo <span class="marca-texto">não encontrada</span></h1>' +
      '<p class="texto-grande">Esse endereço não corresponde a nada no playground. Escolha uma das demos abaixo.</p>';
    $("[data-palco]").innerHTML = '<div class="grade-demos">' + DADOS.demos.map(Pecas.cartaoDemo).join("") + "</div>";
    return;
  }

  const categoria = DADOS.categoriasDeDemo.find((item) => item.id === demo.categoria);
  const ehJogo = demo.categoria === "jogo";

  document.title = demo.titulo + " · Playground · Módulo Estudos";

  // -------------------------------------------------------------------------
  // Cabeçalho
  // -------------------------------------------------------------------------

  $("[data-topo]").innerHTML =
    '<nav class="caminho" aria-label="Você está em"><a href="playground.html">Playground Interativo</a><span>/</span>' +
    "<span>" + h(categoria.titulo) + "</span></nav>" +
    '<div class="fileira fileira--entre" style="--vao:1rem">' +
    '<div class="pilha" style="--vao:0.5rem">' +
    '<h1 class="titulo-pagina" style="font-size:clamp(1.5rem,1.1rem + 1.6vw,2.125rem)">' + h(demo.titulo) + "</h1>" +
    '<div class="fileira" style="--vao:0.375rem">' +
    '<span class="etiqueta etiqueta--roxo">' + icone(Pecas.ICONE_DA_CATEGORIA[demo.categoria]) + h(categoria.titulo) + "</span>" +
    demo.tecnologias.map((nome) => '<span class="etiqueta etiqueta--neutro">' + h(nome) + "</span>").join("") +
    "</div></div>" +
    '<div class="fileira" style="--vao:0.625rem">' +
    '<button type="button" class="botao" data-reiniciar>' + icone("recarregar") + "Reiniciar</button>" +
    '<button type="button" class="botao" data-tela-cheia>' + icone("tela-cheia") + "Tela cheia</button>" +
    '<a class="botao" href="' + h(demo.url) + '" target="_blank" rel="noopener">' + icone("externo") + "Nova aba</a>" +
    Pecas.botaoSalvar("demo", demo.id, { classe: "botao" }) +
    "</div></div>";

  // -------------------------------------------------------------------------
  // Palco
  // -------------------------------------------------------------------------

  $("[data-palco]").innerHTML =
    '<div class="palco" data-moldura>' +
    '<div class="janela__barra">' +
    '<span class="janela__esquerda"><span class="janela__luzes" aria-hidden="true"><i></i><i></i><i></i></span>' +
    '<span class="janela__titulo">' + h(demo.caminho) + "</span></span>" +
    '<span class="palco__status" data-status>Carregando</span></div>' +
    '<div class="palco__tela" data-tela></div></div>';

  const moldura = $("[data-moldura]");
  const tela = $("[data-tela]");
  const status = $("[data-status]");

  function carregar() {
    status.textContent = "Carregando";

    const quadro = document.createElement("iframe");
    quadro.title = demo.titulo;
    quadro.setAttribute("allow", "fullscreen; autoplay");
    quadro.addEventListener("load", () => {
      status.textContent = "Rodando";
      // O teclado vai direto para a demo (o jogo é todo digitado).
      try {
        quadro.contentWindow.focus();
      } catch (erro) {
        /* demo de outra origem: o clique dentro dela resolve */
      }
    });
    quadro.src = demo.url;

    tela.innerHTML = "";
    tela.appendChild(quadro);
  }

  /** Algumas demos disparam caixas de diálogo ao carregar: essas esperam um clique. */
  function mostrarInicio() {
    status.textContent = "Em espera";
    tela.innerHTML =
      '<div class="palco__inicio">' +
      '<span class="caixa-icone caixa-icone--grande">' + icone(Pecas.ICONE_DA_CATEGORIA[demo.categoria]) + "</span>" +
      '<strong class="titulo-secao">' + h(demo.titulo) + "</strong>" +
      '<p style="max-width:28rem">' + h(demo.descricao) + "</p>" +
      '<button type="button" class="botao botao--lilas" data-iniciar>' + icone("play") + "Iniciar</button></div>";
  }

  if (demo.iniciarComClique) mostrarInicio();
  else carregar();

  // -------------------------------------------------------------------------
  // Informações
  // -------------------------------------------------------------------------

  function resolvidosNoJogo() {
    if (!demo.progresso) return 0;
    const salvo = Guarda.ler(demo.progresso.chave, null);
    return salvo && Array.isArray(salvo.resolvidos) ? salvo.resolvidos.length : 0;
  }

  function htmlDoProgresso() {
    const feitos = resolvidosNoJogo();
    return Pecas.progresso(feitos, demo.progresso.total, feitos + " de " + demo.progresso.total + " níveis resolvidos");
  }

  const outras = DADOS.demos.filter((item) => item.categoria === demo.categoria && item.id !== demo.id);
  const posicao = DADOS.demos.filter((item) => item.categoria === demo.categoria).findIndex((item) => item.id === demo.id);
  // As próximas da mesma categoria, dando a volta no fim da lista.
  const sugestoes = outras.slice(posicao).concat(outras.slice(0, posicao)).slice(0, 3);

  $("[data-info]").innerHTML =
    '<section class="cartao">' +
    '<div class="cartao__cabeca cartao__cabeca--lilas"><h2 class="cartao__titulo">' + icone(ehJogo ? "jogo" : "lampada") +
    (ehJogo ? "Como jogar" : "Sobre esta demo") + "</h2></div>" +
    '<div class="cartao__corpo">' +
    '<p style="font-size:1rem;line-height:1.6">' + h(demo.descricao) + "</p>" +
    (demo.comoUsar
      ? '<ol class="passos">' + demo.comoUsar.map((passo) => "<li><span>" + h(passo) + "</span></li>").join("") + "</ol>"
      : "") +
    (demo.progresso ? '<div data-progresso>' + htmlDoProgresso() + "</div>" : "") +
    "</div></section>" +
    '<div class="pilha" style="--vao:1.5rem">' +
    '<section class="cartao cartao--suave">' +
    '<div class="cartao__cabeca"><h2 class="cartao__titulo">' + icone("codigo") + "Código-fonte</h2></div>" +
    '<div class="cartao__corpo">' +
    '<span class="projeto__caminho">' + h(demo.caminho) + "</span>" +
    '<p class="texto-pequeno">A demo roda a partir dos arquivos originais do repositório, sem cópia nem adaptação.</p>' +
    '<div class="fileira" style="--vao:0.5rem">' +
    '<a class="botao botao--pequeno" href="' + h(demo.github) + '" target="_blank" rel="noopener">' + icone("github") + "Ver no GitHub</a>" +
    (demo.leitura
      ? '<a class="botao botao--pequeno botao--lilas" href="' + h(url.leitura(demo.leitura)) + '">' + icone("livro") + "Ler o README</a>"
      : "") +
    "</div></div></section>" +
    (sugestoes.length
      ? '<section class="cartao">' +
        '<div class="cartao__cabeca cartao__cabeca--suave"><h2 class="cartao__titulo">' + icone("play") + "Mais " +
        h(categoria.titulo.toLowerCase()) + '</h2><a class="link-seta" href="playground.html">Ver tudo</a></div>' +
        '<div class="lista-leituras">' +
        sugestoes
          .map(
            (item) =>
              '<a class="leitura-linha" href="' + h(url.jogar(item.id)) + '">' +
              '<span class="caixa-icone">' + icone(Pecas.ICONE_DA_CATEGORIA[item.categoria]) + "</span>" +
              '<span class="leitura-linha__texto"><span class="leitura-linha__titulo">' + h(item.titulo) + "</span>" +
              '<span class="leitura-linha__resumo">' + h(item.descricao) + "</span></span>" +
              '<span class="leitura-linha__meta">' + icone("seta-direita") + "</span></a>"
          )
          .join("") +
        "</div></section>"
      : "") +
    (ehJogo ? "<section data-postits></section>" : "") +
    "</div>";

  if (ehJogo) window.PostIts.montar($("[data-postits]"));

  // -------------------------------------------------------------------------
  // Eventos
  // -------------------------------------------------------------------------

  document.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-iniciar]") || evento.target.closest("[data-reiniciar]")) {
      carregar();
      return;
    }

    if (evento.target.closest("[data-tela-cheia]")) {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (moldura.requestFullscreen) moldura.requestFullscreen().catch(() => window.open(demo.url, "_blank", "noopener"));
      else window.open(demo.url, "_blank", "noopener");
    }
  });

  // O jogo grava o progresso no localStorage a cada nível resolvido; como a
  // moldura é outra janela da mesma origem, o evento "storage" chega aqui.
  if (demo.progresso) {
    window.addEventListener("storage", (evento) => {
      if (evento.key !== demo.progresso.chave) return;
      const caixa = $("[data-progresso]");
      if (caixa) caixa.innerHTML = htmlDoProgresso();
    });
  }
})();
