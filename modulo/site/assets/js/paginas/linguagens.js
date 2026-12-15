/**
 * linguagens.js — página "Linguagens" (linguagens.html)
 *
 * Um cartão por linguagem, com uma amostra de código real, os assuntos
 * praticados e as trilhas em que ela aparece. O campo e os chips filtram os
 * cartões sem recarregar a página.
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, plural, normalizar, url } = window.Site;
  const Pecas = window.Pecas;

  // Quantas linhas da amostra cabem no cartão sem ele ficar comprido demais.
  const LINHAS_DA_AMOSTRA = 9;

  let categoria = "todas";
  let consulta = "";

  // O texto em que o filtro procura, montado uma vez por linguagem.
  const palheiro = {};
  DADOS.linguagens.forEach((linguagem) => {
    palheiro[linguagem.id] = normalizar(
      [linguagem.nome, linguagem.etiqueta, linguagem.contexto]
        .concat(linguagem.destaques)
        .concat(linguagem.topicos.map((id) => window.Site.topico(id).titulo))
        .concat(linguagem.topicos.map((id) => window.Site.topico(id).destaques.join(" ")))
        .join(" ")
    );
  });

  function cartao(linguagem) {
    const amostra = window.Site.trecho(linguagem.amostra);

    return (
      '<article class="cartao linguagem">' +
      '<div class="linguagem__cabeca">' +
      Pecas.sigla(linguagem) +
      '<h3 class="linguagem__nome">' + h(linguagem.nome) + "</h3>" +
      '<span class="etiqueta etiqueta--lilas">' + h(linguagem.etiqueta) + "</span>" +
      '<span class="linguagem__contexto">' + h(linguagem.contexto) + "</span>" +
      "</div>" +
      '<div class="cartao__corpo">' +
      '<div class="fileira fileira--entre">' +
      '<span class="etiqueta">' + h(amostra.titulo.length > 34 ? amostra.titulo.slice(0, 33) + "…" : amostra.titulo) + "</span>" +
      '<span class="rotulo">' + plural(linguagem.total, "trecho") + "</span></div>" +
      Pecas.janela(amostra, { amostra: LINHAS_DA_AMOSTRA, compacta: true, rodape: false }) +
      '<div class="fileira" style="--vao:0.375rem">' +
      linguagem.destaques.map((nome) => '<span class="etiqueta etiqueta--fina">' + h(nome) + "</span>").join("") +
      "</div>" +
      '<div class="fileira rotulo" style="--vao:0.375rem;margin-top:auto">Trilhas:' +
      linguagem.topicos
        .map((id) => '<a class="link-seta" href="' + h(url.topico(id)) + '">' + h(window.Site.topico(id).titulo) + "</a>")
        .join('<span aria-hidden="true">·</span>') +
      "</div></div>" +
      '<div class="cartao__pe"><a class="botao botao--primario botao--bloco" href="' + h(url.snippets({ ling: linguagem.id })) + '">' +
      "Explorar " + h(linguagem.nome) + icone("seta-direita") + "</a></div>" +
      "</article>"
    );
  }

  function desenhar() {
    const termos = normalizar(consulta).split(/\s+/).filter(Boolean);

    const visiveis = DADOS.linguagens.filter(
      (linguagem) =>
        (categoria === "todas" || linguagem.categoria === categoria) &&
        termos.every((termo) => palheiro[linguagem.id].indexOf(termo) !== -1)
    );

    $("[data-linguagens]").innerHTML = visiveis.map(cartao).join("");
    $("[data-vazio]").hidden = visiveis.length > 0;
    $("[data-contagem]").textContent = visiveis.length + " de " + DADOS.linguagens.length;

    $$("[data-categorias] .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.categoria === categoria));
    });
  }

  function desenharFixos() {
    $("[data-placar]").innerHTML =
      '<span class="rotulo">Total indexado</span>' +
      '<span class="placar__numero">' + plural(DADOS.linguagens.length, "linguagem", "linguagens") + "</span>" +
      '<span class="mono texto-pequeno">' + DADOS.trechos.length + " trechos de código</span>";

    const opcoes = [{ id: "todas", titulo: "Todas" }].concat(DADOS.categoriasDeLinguagem);

    $("[data-categorias]").innerHTML = opcoes
      .map((opcao) => {
        const total =
          opcao.id === "todas"
            ? DADOS.linguagens.length
            : DADOS.linguagens.filter((linguagem) => linguagem.categoria === opcao.id).length;

        return (
          '<button type="button" class="chip chip--roxo" data-categoria="' + opcao.id + '" aria-pressed="false">' +
          h(opcao.titulo) + " (" + total + ")</button>"
        );
      })
      .join("");
  }

  $("[data-categorias]").addEventListener("click", (evento) => {
    const chip = evento.target.closest(".chip");
    if (!chip) return;

    categoria = chip.dataset.categoria;
    desenhar();
  });

  const campo = $("[data-consulta]");

  campo.addEventListener("input", () => {
    consulta = campo.value;
    desenhar();
  });

  campo.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape" || !campo.value) return;

    evento.stopPropagation();
    campo.value = "";
    consulta = "";
    desenhar();
  });

  desenharFixos();
  desenhar();
})();
