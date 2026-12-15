/**
 * playground.js — página "Playground Interativo" (playground.html)
 *
 * Vitrine do que roda dentro do site: o jogo em destaque, a entrada do
 * laboratório de JavaScript e a galeria de demos separada por categoria.
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, plural, url, Guarda } = window.Site;
  const Pecas = window.Pecas;

  let categoria = "todas";

  // -------------------------------------------------------------------------
  // Jogo em destaque
  // -------------------------------------------------------------------------

  function desenharJogo() {
    const jogo = DADOS.demos.find((demo) => demo.destaque);
    if (!jogo) return;

    let resolvidos = 0;
    if (jogo.progresso) {
      const salvo = Guarda.ler(jogo.progresso.chave, null);
      if (salvo && Array.isArray(salvo.resolvidos)) resolvidos = salvo.resolvidos.length;
    }

    // A cena é uma resposta de verdade do jogo: o CSS ao lado é o que deixa os
    // gatos exatamente onde estão desenhados.
    const css = "#tapete {\n  display: flex;\n  justify-content: space-around;\n  align-items: flex-end;\n}";

    $("[data-jogo]").innerHTML =
      '<article class="jogo-destaque">' +
      '<div class="jogo-destaque__texto">' +
      '<div class="fileira" style="--vao:0.375rem"><span class="etiqueta etiqueta--roxo">' + icone("jogo") + "Jogo</span>" +
      (jogo.progresso ? '<span class="etiqueta etiqueta--lilas">' + jogo.progresso.total + " níveis</span>" : "") +
      jogo.tecnologias.map((nome) => '<span class="etiqueta etiqueta--fina">' + h(nome) + "</span>").join("") + "</div>" +
      '<h2 class="titulo-pagina" style="font-size:2rem">' + h(jogo.titulo) + "</h2>" +
      '<p class="texto-grande">' + h(jogo.descricao) + "</p>" +
      (jogo.progresso
        ? Pecas.progresso(resolvidos, jogo.progresso.total, resolvidos + " de " + jogo.progresso.total + " níveis resolvidos")
        : "") +
      '<div class="fileira" style="--vao:0.75rem;margin-top:auto">' +
      '<a class="botao botao--primario" href="' + h(url.jogar(jogo.id)) + '">' + icone("play") +
      (resolvidos > 0 ? "Continuar jogando" : "Jogar agora") + "</a>" +
      (jogo.leitura ? '<a class="botao" href="' + h(url.leitura(jogo.leitura)) + '">' + icone("livro") + "Como funciona por dentro</a>" : "") +
      "</div></div>" +
      '<div class="jogo-destaque__cena" aria-hidden="true">' +
      '<div class="janela"><div class="janela__barra"><span class="janela__esquerda"><span class="janela__luzes"><i></i><i></i><i></i></span>' +
      '<span class="janela__titulo">nivel-07.css</span></span></div>' +
      window.Realce.bloco(css, "css", { numeros: false }) + "</div>" +
      '<div class="tapete">' + Pecas.gato("#ffffff", "#211921") + Pecas.gato("#3a2340", "#a37cfe") + Pecas.gato("#fee9a0", "#211921") + "</div>" +
      "</div></article>";
  }

  // -------------------------------------------------------------------------
  // Laboratório
  // -------------------------------------------------------------------------

  function desenharLaboratorio() {
    const exemplos = window.LABORATORIO || [];
    const origens = exemplos.map((exemplo) => exemplo.leitura).filter((id, i, lista) => lista.indexOf(id) === i);

    $("[data-laboratorio]").innerHTML =
      '<article class="cartao cartao--suave" style="height:100%">' +
      '<div class="cartao__cabeca cartao__cabeca--lilas"><h2 class="cartao__titulo">' + icone("terminal") + "Laboratório JS</h2>" +
      '<span class="etiqueta etiqueta--neutro">' + plural(exemplos.length, "exemplo") + "</span></div>" +
      '<div class="cartao__corpo">' +
      '<p class="texto-pequeno" style="font-size:0.875rem">Um editor e um console para rodar JavaScript sem instalar nada. Os exemplos vêm dos blocos de código de ' +
      plural(origens.length, "resumo") + " e podem ser editados à vontade.</p>" +
      '<div class="console__tela" style="min-height:0;font-size:0.75rem">' +
      '<div class="console__linha">const dobro = (n) =&gt; n * 2</div>' +
      '<div class="console__linha">[1, 2, 3].map(dobro)</div>' +
      '<div class="console__linha console__linha--fim">[ 2, 4, 6 ]</div></div>' +
      '<a class="botao botao--primario botao--bloco" style="margin-top:auto" href="' + h(url.laboratorio()) + '">Abrir o laboratório' +
      icone("seta-direita") + "</a>" +
      "</div></article>";
  }

  // -------------------------------------------------------------------------
  // Galeria
  // -------------------------------------------------------------------------

  function desenharCategorias() {
    const opcoes = [{ id: "todas", titulo: "Tudo" }].concat(DADOS.categoriasDeDemo);

    $("[data-categorias]").innerHTML = opcoes
      .map((opcao) => {
        const total =
          opcao.id === "todas" ? DADOS.demos.length : DADOS.demos.filter((demo) => demo.categoria === opcao.id).length;

        return (
          '<button type="button" class="chip" data-categoria="' + opcao.id + '" aria-pressed="' + (opcao.id === categoria) + '">' +
          h(opcao.titulo) + " (" + total + ")</button>"
        );
      })
      .join("");
  }

  function desenharGaleria() {
    $("[data-galeria]").innerHTML = DADOS.categoriasDeDemo
      .filter((item) => categoria === "todas" || item.id === categoria)
      .map((item) => {
        const demos = DADOS.demos.filter((demo) => demo.categoria === item.id);

        return (
          "<div>" +
          '<div class="fileira" style="--vao:0.625rem;margin-bottom:1rem">' +
          '<span class="caixa-icone">' + icone(Pecas.ICONE_DA_CATEGORIA[item.id]) + "</span>" +
          '<h3 class="titulo-cartao">' + h(item.titulo) + "</h3>" +
          '<span class="etiqueta">' + demos.length + "</span>" +
          '<span class="texto-pequeno">' + h(item.descricao) + "</span></div>" +
          '<div class="grade-demos">' + demos.map(Pecas.cartaoDemo).join("") + "</div></div>"
        );
      })
      .join("");

    $$("[data-categorias] .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.categoria === categoria));
    });
  }

  $("[data-categorias]").addEventListener("click", (evento) => {
    const chip = evento.target.closest(".chip");
    if (!chip) return;

    categoria = chip.dataset.categoria;
    desenharGaleria();
  });

  // Voltar do jogo pode devolver a página guardada, com o progresso antigo.
  window.addEventListener("pageshow", (evento) => {
    if (evento.persisted) desenharJogo();
  });

  $("[data-placar]").innerHTML =
    '<span class="rotulo">No ar agora</span>' +
    '<span class="placar__numero">' + plural(DADOS.demos.length, "demo") + "</span>" +
    '<span class="mono texto-pequeno">' + DADOS.categoriasDeDemo.length + " categorias · 1 laboratório</span>";

  desenharJogo();
  desenharLaboratorio();
  desenharCategorias();
  desenharGaleria();
})();
