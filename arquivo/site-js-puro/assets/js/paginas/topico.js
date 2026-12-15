/**
 * topico.js — página de uma trilha (topico.html?t=javascript)
 *
 * Mostra a trilha na ordem de estudo: material de leitura agrupado, projetos e
 * uma amostra dos trechos de código, com o progresso de quem está lendo.
 */
(function () {
  "use strict";

  const { DADOS, $, h, icone, plural, duracao, url, param, Estudo } = window.Site;
  const Pecas = window.Pecas;

  // Quantos trechos aparecem aqui antes do link para o catálogo completo.
  const TRECHOS_NA_PAGINA = 3;

  const topico = window.Site.topico(param("t"));

  // -------------------------------------------------------------------------
  // Trilha inexistente
  // -------------------------------------------------------------------------

  if (!topico) {
    $("[data-faixa-abas]").hidden = true;
    $("[data-topo]").innerHTML =
      '<h1 class="titulo-pagina">Trilha <span class="marca-texto">não encontrada</span></h1>' +
      '<p class="texto-grande">O endereço não corresponde a nenhuma trilha. Escolha uma das ' + DADOS.topicos.length + " abaixo.</p>";
    $("[data-corpo]").innerHTML =
      '<div class="lista-trilhas">' +
      DADOS.topicos.map(Pecas.cartaoTopico).join("") + "</div>";
    return;
  }

  document.title = "Módulo Estudos · " + topico.titulo;

  const area = DADOS.areas.find((item) => item.id === topico.area);
  const trechos = DADOS.trechos.filter((trecho) => trecho.topico === topico.id);

  // A trilha de projetos também lista o que foi publicado fora deste repositório.
  const mostraPublicados = topico.id === "projetos" && DADOS.publicados.length > 0;

  // -------------------------------------------------------------------------
  // Cabeçalho
  // -------------------------------------------------------------------------

  function desenharTopo() {
    const andamento = Estudo.progresso(topico);
    const proxima = Estudo.proxima(topico);

    const botao = proxima
      ? '<a class="botao botao--primario botao--bloco" href="' + h(url.leitura(proxima.apelido)) + '">' +
        (andamento.feitas > 0 ? "Continuar" : "Começar a ler") + icone("seta-direita") + "</a>"
      : andamento.total > 0
        ? '<span class="etiqueta etiqueta--menta" style="align-self:flex-start">' + icone("check") + "Trilha concluída</span>"
        : "";

    $("[data-topo]").innerHTML =
      '<nav class="caminho" aria-label="Você está em"><a href="index.html">Tópicos de Estudo</a><span>/</span>' +
      "<span>" + h(area.titulo) + "</span><span>/</span>" +
      '<span class="etiqueta etiqueta--lilas">Trilha ' + topico.numero + "</span></nav>" +
      '<div class="trilha-topo">' +
      '<div class="pilha" style="--vao:0.875rem">' +
      '<div class="trilha-topo__titulo">' + Pecas.sigla(topico) +
      '<div><h1 class="titulo-pagina">' + h(topico.titulo) + "</h1>" +
      '<span class="abertura__comando">' + h(topico.subtitulo) + "</span></div></div>" +
      '<p class="texto-grande" style="max-width:46rem">' + h(topico.descricao) + "</p>" +
      '<div class="fileira" style="--vao:0.375rem">' +
      topico.destaques.map((nome) => '<span class="etiqueta etiqueta--neutro etiqueta--fina">' + h(nome) + "</span>").join("") +
      "</div></div>" +
      (andamento.total > 0
        ? '<div class="cartao cartao--claro"><div class="cartao__corpo">' +
          Pecas.progresso(andamento.feitas, andamento.total) +
          '<span class="rotulo fileira" style="--vao:0.375rem;color:var(--tinta-2)">' + icone("relogio") +
          duracao(topico.minutos) + " de leitura no total</span>" +
          (proxima ? '<span class="texto-pequeno"><strong>A seguir:</strong> ' + h(proxima.titulo) + "</span>" : "") +
          botao + "</div></div>"
        : "") +
      "</div>";
  }

  // -------------------------------------------------------------------------
  // Atalhos
  // -------------------------------------------------------------------------

  function desenharAbas() {
    const abas = [];

    if (topico.materiais.length) abas.push(["material", "livro", "Material de estudo", topico.materiais.length]);
    if (topico.projetos.length) abas.push(["projetos", "pasta", "Projetos", topico.projetos.length]);
    if (mostraPublicados) abas.push(["publicados", "externo", "No ar", DADOS.publicados.length]);
    if (trechos.length) abas.push(["trechos", "chaves", "Trechos de código", trechos.length]);

    $("[data-abas]").innerHTML = abas
      .map(
        ([id, nomeDoIcone, titulo, total]) =>
          '<a class="chip" href="#' + id + '">' + icone(nomeDoIcone) + titulo + " (" + total + ")</a>"
      )
      .join("");
  }

  // -------------------------------------------------------------------------
  // Material de estudo
  // -------------------------------------------------------------------------

  function secaoMaterial() {
    if (topico.materiais.length === 0) return "";

    // Os materiais já vêm ordenados por grupo; aqui só separamos os blocos.
    const grupos = [];
    topico.materiais.forEach((material) => {
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.nome === material.grupo) ultimo.itens.push(material);
      else grupos.push({ nome: material.grupo, itens: [material] });
    });

    return (
      '<section class="secao" id="material">' +
      '<div class="secao-cabeca"><div class="secao-cabeca__titulo">' +
      '<span class="caixa-icone caixa-icone--grande">' + icone("livro") + "</span>" +
      '<div><h2 class="titulo-secao">Material de estudo</h2>' +
      '<p class="secao-cabeca__sub">' + plural(topico.materiais.length, "texto") + " em ordem de leitura · " +
      duracao(topico.minutos) + "</p></div></div></div>" +
      '<div class="pilha" style="--vao:1.5rem">' +
      grupos
        .map((grupo) => {
          const lidos = grupo.itens.filter((material) => Estudo.lida(material.apelido)).length;
          const minutos = grupo.itens.reduce((soma, material) => soma + material.minutos, 0);

          return (
            '<article class="cartao grupo-leituras">' +
            '<div class="cartao__cabeca"><h3 class="cartao__titulo">' + h(grupo.nome) + "</h3>" +
            '<span class="fileira" style="--vao:0.5rem"><span class="rotulo">' + duracao(minutos) + "</span>" +
            '<span class="etiqueta ' + (lidos === grupo.itens.length ? "etiqueta--menta" : "etiqueta--neutro") + '">' +
            lidos + "/" + grupo.itens.length + " lidos</span></span></div>" +
            '<div class="lista-leituras">' + grupo.itens.map((material) => Pecas.linhaLeitura(material)).join("") + "</div>" +
            "</article>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  // -------------------------------------------------------------------------
  // Projetos
  // -------------------------------------------------------------------------

  function secaoProjetos() {
    if (topico.projetos.length === 0) return "";

    return (
      '<section class="secao" id="projetos">' +
      '<div class="secao-cabeca"><div class="secao-cabeca__titulo">' +
      '<span class="caixa-icone caixa-icone--grande">' + icone("pasta") + "</span>" +
      '<div><h2 class="titulo-secao">Projetos</h2>' +
      '<p class="secao-cabeca__sub">Onde o assunto saiu do texto e virou código.</p></div></div></div>' +
      '<div class="grade-projetos">' +
      topico.projetos
        .map(
          (projeto) =>
            '<article class="cartao projeto"><div class="cartao__corpo">' +
            '<div class="fileira" style="--vao:0.375rem">' +
            projeto.tecnologias.map((nome) => '<span class="etiqueta etiqueta--lilas">' + h(nome) + "</span>").join("") +
            "</div>" +
            '<h3 class="titulo-cartao">' + h(projeto.nome) + "</h3>" +
            '<p class="texto-pequeno">' + h(projeto.descricao) + "</p>" +
            '<span class="projeto__caminho">' + h(projeto.caminho) + "</span>" +
            '<div class="projeto__acoes">' +
            (projeto.demo
              ? '<a class="botao botao--pequeno botao--primario" href="' + h(url.jogar(projeto.demo)) + '">' + icone("play") + "Abrir aqui</a>"
              : "") +
            (projeto.leitura
              ? '<a class="botao botao--pequeno" href="' + h(url.leitura(projeto.leitura)) + '">' + icone("livro") + "Ler o projeto</a>"
              : "") +
            '<a class="botao botao--pequeno" href="' + h(projeto.github) + '" target="_blank" rel="noopener">' + icone("github") + "Código</a>" +
            "</div></div></article>"
        )
        .join("") +
      "</div></section>"
    );
  }

  // -------------------------------------------------------------------------
  // Publicados (só na trilha de projetos)
  // -------------------------------------------------------------------------

  function secaoPublicados() {
    if (!mostraPublicados) return "";

    return (
      '<section class="secao" id="publicados">' +
      '<div class="secao-cabeca"><div class="secao-cabeca__titulo">' +
      '<span class="caixa-icone caixa-icone--grande">' + icone("externo") + "</span>" +
      '<div><h2 class="titulo-secao">No ar</h2>' +
      '<p class="secao-cabeca__sub">O que saiu do estudo e virou aplicação, em outros repositórios.</p></div></div>' +
      '<a class="link-seta" href="' + h(DADOS.perfil.github) + '" target="_blank" rel="noopener">GitHub' + icone("externo") + "</a></div>" +
      '<div class="grade-projetos">' +
      DADOS.publicados
        .map(
          (projeto) =>
            '<article class="cartao cartao--suave projeto"><div class="cartao__corpo">' +
            '<div class="fileira" style="--vao:0.375rem">' +
            projeto.tecnologias.map((nome) => '<span class="etiqueta etiqueta--neutro">' + h(nome) + "</span>").join("") +
            "</div>" +
            '<h3 class="titulo-cartao">' + h(projeto.nome) + "</h3>" +
            '<p class="texto-pequeno">' + h(projeto.descricao) + "</p>" +
            '<div class="projeto__acoes">' +
            (projeto.site
              ? '<a class="botao botao--pequeno botao--primario" href="' + h(projeto.site) + '" target="_blank" rel="noopener">' + icone("externo") + "Abrir o site</a>"
              : "") +
            '<a class="botao botao--pequeno" href="' + h(projeto.repositorio) + '" target="_blank" rel="noopener">' + icone("github") + "Código</a>" +
            "</div></div></article>"
        )
        .join("") +
      "</div>" +
      (DADOS.repositorios.length
        ? '<div class="cartao" style="margin-top:1.5rem"><div class="cartao__cabeca cartao__cabeca--suave">' +
          '<h3 class="cartao__titulo">' + icone("github") + "Outros repositórios</h3>" +
          '<span class="rotulo">' + DADOS.repositorios.length + "</span></div>" +
          '<div class="lista-leituras">' +
          DADOS.repositorios
            .map(
              (repositorio) =>
                '<a class="leitura-linha" href="' + h(DADOS.perfil.github + "/" + repositorio.nome) + '" target="_blank" rel="noopener">' +
                '<span class="leitura-linha__texto"><span class="leitura-linha__titulo mono">' + h(repositorio.nome) + "</span>" +
                '<span class="leitura-linha__resumo">' + h(repositorio.nota) + "</span></span>" +
                '<span class="leitura-linha__meta"><span class="etiqueta etiqueta--fina">' + h(repositorio.linguagem) + "</span>" +
                icone("externo") + "</span></a>"
            )
            .join("") +
          "</div></div>"
        : "") +
      "</section>"
    );
  }

  // -------------------------------------------------------------------------
  // Trechos
  // -------------------------------------------------------------------------

  function secaoTrechos() {
    if (trechos.length === 0) return "";

    // Os recortes escolhidos à mão vêm antes dos arquivos inteiros.
    const vitrine = trechos
      .slice()
      .sort((a, b) => (a.tipo === "trecho" ? 0 : 1) - (b.tipo === "trecho" ? 0 : 1))
      .slice(0, TRECHOS_NA_PAGINA);

    return (
      '<section class="secao" id="trechos">' +
      '<div class="secao-cabeca"><div class="secao-cabeca__titulo">' +
      '<span class="caixa-icone caixa-icone--grande">' + icone("chaves") + "</span>" +
      '<div><h2 class="titulo-secao">Trechos de código</h2>' +
      '<p class="secao-cabeca__sub">Recortados dos arquivos reais do repositório.</p></div></div>' +
      '<a class="link-seta" href="' + h(url.snippets({ t: topico.id })) + '">Ver os ' + trechos.length + icone("seta-direita") + "</a></div>" +
      '<div class="pilha" style="--vao:1.5rem">' +
      vitrine
        .map(
          (trecho) =>
            '<article class="cartao snippet"><div class="cartao__corpo">' +
            '<div><h3 class="snippet__titulo">' + h(trecho.titulo) + "</h3>" +
            (trecho.nota ? '<p class="texto-pequeno" style="margin-top:0.25rem">' + h(trecho.nota) + "</p>" : "") +
            "</div>" + Pecas.janela(trecho) + "</div></article>"
        )
        .join("") +
      (trechos.length > TRECHOS_NA_PAGINA
        ? '<a class="botao botao--lilas" style="align-self:flex-start" href="' + h(url.snippets({ t: topico.id })) + '">' +
          "Ver todos os " + trechos.length + " trechos desta trilha" + icone("seta-direita") + "</a>"
        : "") +
      "</div></section>"
    );
  }

  // -------------------------------------------------------------------------

  function desenhar() {
    desenharTopo();
    $("[data-corpo]").innerHTML = secaoMaterial() + secaoProjetos() + secaoPublicados() + secaoTrechos();
  }

  desenharAbas();
  desenhar();

  // Voltar de uma leitura pode devolver a página guardada, com o progresso antigo.
  window.addEventListener("pageshow", (evento) => {
    if (evento.persisted) desenhar();
  });
})();
