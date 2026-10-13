/**
 * leitura.js — página que mostra um texto de estudo inteiro.
 *
 * O apelido do texto vem da URL (leitura.html?a=modulo-javascript-resumo).
 * O markdown mora em um arquivo próprio dentro de assets/conteudo/, carregado
 * sob demanda por uma tag <script> — assim funciona também abrindo o arquivo
 * direto do disco, sem servidor, onde um fetch seria bloqueado.
 */
(function () {
  "use strict";

  const { dados, texto } = window.Comum;
  const alvo = document.querySelector("[data-leitura]");

  const apelido = new URLSearchParams(window.location.search).get("a");

  // Procura a ficha do texto pedido, guardando o tópico a que ele pertence.
  const achado = dados.topicos.reduce(function (encontrado, topico) {
    if (encontrado) return encontrado;

    const indice = topico.materiais.findIndex(function (material) {
      return material.apelido === apelido;
    });

    return indice === -1 ? null : { topico: topico, indice: indice };
  }, null);

  if (!achado) {
    alvo.innerHTML =
      '<p class="aviso" style="margin-top:9rem">Texto não encontrado. ' +
      '<a href="index.html#topicos" style="color:var(--destaque)">Voltar aos tópicos</a>.</p>';
    window.Comum.montarCasca("leitura");
    window.Comum.ligarNavegacao();
    return;
  }

  const topico = achado.topico;
  const material = topico.materiais[achado.indice];
  const anterior = topico.materiais[achado.indice - 1] || null;
  const proximo = topico.materiais[achado.indice + 1] || null;

  document.title = material.titulo + " · " + topico.titulo;

  // -------------------------------------------------------------------------
  // Carregamento do markdown
  // -------------------------------------------------------------------------

  function carregar(quandoPronto) {
    if (window.CONTEUDO && window.CONTEUDO[material.apelido]) {
      quandoPronto(window.CONTEUDO[material.apelido]);
      return;
    }

    const script = document.createElement("script");
    // O apelido veio da lista gerada, não direto da URL — não dá para apontar
    // essa tag para um arquivo qualquer.
    script.src = "assets/conteudo/" + material.apelido + ".js";

    script.onload = function () {
      quandoPronto(window.CONTEUDO && window.CONTEUDO[material.apelido]);
    };

    script.onerror = function () {
      quandoPronto(null);
    };

    document.head.appendChild(script);
  }

  // -------------------------------------------------------------------------
  // Montagem
  // -------------------------------------------------------------------------

  function elo(material, rotulo, classe) {
    if (!material) return "<span></span>";

    return (
      '<a class="' +
      classe +
      '" href="leitura.html?a=' +
      texto(material.apelido) +
      '"><span>' +
      rotulo +
      "</span><strong>" +
      texto(material.titulo) +
      "</strong></a>"
    );
  }

  function montar(conteudo) {
    if (!conteudo) {
      alvo.innerHTML =
        '<p class="aviso" style="margin-top:9rem">Não consegui carregar ' +
        texto(material.caminho) +
        ". Rode <code>node site/gerar-dados.js</code> para regerar os textos.</p>";
      return;
    }

    const resultado = window.Markdown.converter(conteudo.markdown, {
      imagens: conteudo.imagens,
    });

    const sumario = resultado.indice
      .filter(function (item) {
        return item.nivel >= 2;
      })
      .map(function (item) {
        return (
          '<a class="sumario__item sumario__item--n' +
          item.nivel +
          '" href="#' +
          texto(item.apelido) +
          '">' +
          texto(item.texto) +
          "</a>"
        );
      })
      .join("");

    alvo.innerHTML =
      '<div class="leitura__capa">' +
      '<a class="voltar" href="topico.html?t=' +
      texto(topico.id) +
      '">← ' +
      texto(topico.titulo) +
      "</a>" +
      "<h1>" +
      texto(material.titulo) +
      "</h1>" +
      '<div class="leitura__meta">' +
      '<span class="marcador">' +
      texto(topico.titulo) +
      "</span>" +
      (material.formato === "notebook" ? '<span class="marcador">notebook</span>' : "") +
      "<span>" +
      material.minutos +
      " min de leitura</span>" +
      "<span>" +
      material.palavras.toLocaleString("pt-BR") +
      " palavras</span>" +
      '<span class="caminho">' +
      texto(material.caminho) +
      "</span>" +
      "</div></div>" +
      '<div class="leitura__grade">' +
      (sumario
        ? '<aside class="sumario"><p class="sumario__titulo">Nesta página</p>' +
          sumario +
          "</aside>"
        : "<div></div>") +
      '<article class="prosa">' +
      resultado.html +
      "</article>" +
      "</div>" +
      '<nav class="paginacao" aria-label="Outros textos do tópico">' +
      elo(anterior, "← Anterior", "") +
      elo(proximo, "Próximo →", "direita") +
      "</nav>";

    marcarSumario();
  }

  /** Destaca no sumário a seção que está sendo lida. */
  function marcarSumario() {
    const itens = Array.prototype.slice.call(document.querySelectorAll(".sumario__item"));
    if (itens.length === 0) return;

    const secoes = itens
      .map(function (item) {
        return document.getElementById(decodeURIComponent(item.getAttribute("href").slice(1)));
      })
      .filter(Boolean);

    const conferir = function () {
      let ativo = 0;

      secoes.forEach(function (secao, indice) {
        if (secao.getBoundingClientRect().top <= 140) ativo = indice;
      });

      itens.forEach(function (item, indice) {
        item.classList.toggle("ativo", indice === ativo);
      });
    };

    window.addEventListener("scroll", conferir, { passive: true });
    conferir();
  }

  window.Comum.montarCasca("leitura");
  window.Comum.ligarNavegacao();
  carregar(montar);
})();
