/**
 * postits.js — o mural de post-its.
 *
 *     PostIts.montar(elemento)                       todas as notas
 *     PostIts.montar(elemento, { leitura: apelido }) só as daquele texto
 *
 * Uma nota escrita dentro de uma leitura fica presa a ela e, no mural da página
 * inicial, vira um atalho de volta. Tudo fica no navegador (Estudo.notas).
 */
(function () {
  "use strict";

  const { $, $$, h, icone, plural, url, Estudo } = window.Site;

  const CORES = [
    { id: "manteiga", nome: "Amarelo" },
    { id: "menta", nome: "Verde" },
    { id: "rosa", nome: "Rosa" },
    { id: "lilas", nome: "Lilás" },
  ];

  const LIMITE = 280;

  function montar(alvo, opcoes) {
    const apelido = (opcoes && opcoes.leitura) || "";
    let cor = CORES[0].id;
    let apagada = null; // { nota, posicao } da última remoção, para desfazer

    alvo.innerHTML =
      '<article class="cartao postits">' +
      '<div class="cartao__cabeca"><h2 class="cartao__titulo">' + icone("nota") + (apelido ? "Notas deste texto" : "Post-its") + "</h2>" +
      '<span class="texto-pequeno" data-quantas aria-live="polite"></span></div>' +
      '<div class="cartao__corpo">' +
      '<form class="postits__novo">' +
      '<textarea class="campo" rows="2" maxlength="' + LIMITE + '" aria-label="Escrever um post-it" placeholder="' +
      (apelido ? "Uma dúvida ou ideia sobre este texto…" : "Anote um lembrete de estudo…") + '"></textarea>' +
      '<div class="fileira fileira--entre">' +
      '<div class="postits__cores" role="group" aria-label="Cor do post-it">' +
      CORES.map(
        (item) =>
          '<button type="button" class="postits__cor" data-cor="' + item.id + '" aria-label="' + item.nome + '" aria-pressed="' +
          (item.id === cor) + '"></button>'
      ).join("") +
      "</div>" +
      '<button type="submit" class="botao botao--pequeno botao--secundario">' + icone("nota") + "Fixar</button>" +
      "</div></form>" +
      '<div class="postits__mural" data-mural></div>' +
      "</div></article>";

    const formulario = $("form", alvo);
    const campo = $("textarea", alvo);
    const mural = $("[data-mural]", alvo);

    function desenhar() {
      const notas = Estudo.notas(apelido);

      $("[data-quantas]", alvo).textContent = plural(notas.length, "nota");
      mural.innerHTML =
        (apagada
          ? '<div class="postits__desfazer"><span>Post-it removido.</span><button type="button" class="link-seta" data-desfazer>Desfazer</button></div>'
          : "") +
        notas
          .map((nota) => {
            const origem = !apelido && nota.leitura ? window.Site.leitura(nota.leitura) : null;
            const corDaNota = CORES.some((item) => item.id === nota.cor) ? nota.cor : CORES[0].id;

            return (
              '<div class="postit" data-cor="' + corDaNota + '"><div><p>' + h(nota.texto) + "</p>" +
              (origem ? '<a href="' + h(url.leitura(nota.leitura)) + '">' + h(origem.titulo) + "</a>" : "") +
              '</div><button type="button" data-apagar="' + h(nota.id) + '" aria-label="Apagar post-it">' + icone("fechar") + "</button></div>"
            );
          })
          .join("");
    }

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const texto = campo.value.trim();
      if (!texto) return campo.focus();

      const nota = { id: Date.now().toString(36), texto, cor };
      if (apelido) nota.leitura = apelido;

      Estudo.guardarNota(nota);
      apagada = null;
      campo.value = "";
      desenhar();
      campo.focus();
    });

    // Enter fixa; Shift+Enter quebra a linha.
    campo.addEventListener("keydown", (evento) => {
      if (evento.key !== "Enter" || evento.shiftKey || evento.isComposing) return;
      evento.preventDefault();
      formulario.requestSubmit();
    });

    alvo.addEventListener("click", (evento) => {
      const bolinha = evento.target.closest(".postits__cor");
      if (bolinha) {
        cor = bolinha.dataset.cor;
        $$(".postits__cor", alvo).forEach((item) => item.setAttribute("aria-pressed", String(item === bolinha)));
        return;
      }

      const apagar = evento.target.closest("[data-apagar]");
      if (apagar) {
        apagada = Estudo.apagarNota(apagar.dataset.apagar);
        desenhar();
        const desfazer = $("[data-desfazer]", mural);
        if (desfazer) desfazer.focus();
        return;
      }

      if (evento.target.closest("[data-desfazer]") && apagada) {
        Estudo.guardarNota(apagada.nota, apagada.posicao);
        apagada = null;
        desenhar();
      }
    });

    desenhar();
  }

  window.PostIts = { montar };
})();
