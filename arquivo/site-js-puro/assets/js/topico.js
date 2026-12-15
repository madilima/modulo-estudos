/**
 * topico.js — monta a página de um tópico. O tópico vem da query string
 * (topico.html?t=big-data); sem parâmetro válido, cai no primeiro.
 */
(function () {
  "use strict";

  const { dados, texto, acharTopico } = window.Comum;

  const parametro = new URLSearchParams(window.location.search).get("t");
  const topico = acharTopico(parametro) || dados.topicos[0];
  const posicao = dados.topicos.indexOf(topico);

  document.title = topico.titulo + " · " + dados.perfil.nome;

  // -------------------------------------------------------------------------
  // Capa
  // -------------------------------------------------------------------------

  /** Quantos dos textos do tópico são notebooks (.ipynb). */
  function contarNotebooks() {
    return topico.materiais.filter(function (material) {
      return material.formato === "notebook";
    }).length;
  }

  function montarCapa() {
    document.querySelector("[data-numero]").textContent =
      topico.numero + " / " + String(dados.topicos.length).padStart(2, "0");
    document.querySelector("[data-titulo]").textContent = topico.titulo;
    document.querySelector("[data-subtitulo]").textContent = topico.subtitulo;
    document.querySelector("[data-descricao]").textContent = topico.descricao;

    document.querySelector("[data-etiquetas]").innerHTML = topico.destaques
      .map(function (destaque) {
        return '<span class="etiqueta">' + texto(destaque) + "</span>";
      })
      .join("");

    document.querySelector("[data-ficha]").innerHTML =
      "<dl>" +
      "<div><dt>Pastas no repositório</dt><dd>" +
      topico.pastas.map(texto).join("<br>") +
      "</dd></div>" +
      "<div><dt>Material</dt><dd>" +
      topico.materiais.length +
      " textos" +
      (contarNotebooks() ? " · " + contarNotebooks() + " notebooks" : "") +
      "</dd></div>" +
      "<div><dt>Projetos</dt><dd>" +
      (topico.projetos.length || "nenhum ainda") +
      "</dd></div>" +
      "<div><dt>Trechos exibidos</dt><dd>" +
      topico.trechos.length +
      "</dd></div>" +
      "</dl>";
  }

  // -------------------------------------------------------------------------
  // Seções
  // -------------------------------------------------------------------------

  function montarTrechos() {
    const alvo = document.querySelector("[data-trechos]");

    alvo.innerHTML = topico.trechos
      .map(function (trecho, indice) {
        return (
          '<article class="trecho-grande revela" data-indice="' +
          indice +
          '">' +
          '<div class="trecho-grande__topo"><div>' +
          "<h3>" +
          texto(trecho.titulo) +
          "</h3>" +
          '<p class="caminho">' +
          texto(trecho.arquivo) +
          " · " +
          texto(trecho.referencia) +
          "</p></div>" +
          '<div class="acoes">' +
          '<span class="marcador">' +
          texto(trecho.linguagem) +
          "</span>" +
          '<button class="botao botao--pequeno" data-copiar="' +
          indice +
          '">Copiar</button>' +
          '<button class="botao botao--pequeno" data-ampliar="' +
          indice +
          '">Ampliar</button>' +
          "</div></div>" +
          (trecho.nota ? '<p class="trecho-grande__nota">' + texto(trecho.nota) + "</p>" : "") +
          '<div class="trecho-grande__codigo">' +
          window.Realce.bloco(trecho.codigo, trecho.linguagem) +
          "</div></article>"
        );
      })
      .join("");

    alvo.addEventListener("click", function (evento) {
      const ampliar = evento.target.closest("[data-ampliar]");
      if (ampliar) {
        window.Comum.abrirLupa(topico.trechos[Number(ampliar.dataset.ampliar)]);
        return;
      }

      const copiar = evento.target.closest("[data-copiar]");
      if (copiar) {
        window.Comum.copiarTexto(topico.trechos[Number(copiar.dataset.copiar)].codigo, copiar);
      }
    });
  }

  function montarMateriais() {
    const alvo = document.querySelector("[data-materiais]");

    alvo.innerHTML = topico.materiais
      .map(function (material, indice) {
        return (
          '<li><a href="leitura.html?a=' +
          texto(material.apelido) +
          '">' +
          '<span class="material__indice">' +
          String(indice + 1).padStart(2, "0") +
          "</span>" +
          '<span class="material__corpo">' +
          '<span class="nome">' +
          texto(material.titulo) +
          (material.formato === "notebook" ? '<span class="selo-nb">notebook</span>' : "") +
          "</span>" +
          (material.resumo ? '<span class="material__resumo">' + texto(material.resumo) + "</span>" : "") +
          '<span class="caminho">' +
          texto(material.caminho) +
          "</span>" +
          "</span>" +
          '<span class="material__tempo">' +
          material.minutos +
          " min</span>" +
          "</a></li>"
        );
      })
      .join("");
  }

  function montarProjetos() {
    const secao = document.querySelector("[data-secao-projetos]");
    const alvo = document.querySelector("[data-projetos]");

    if (topico.projetos.length === 0) {
      secao.remove();
      return;
    }

    alvo.innerHTML = topico.projetos
      .map(function (projeto, indice) {
        return (
          '<div class="projeto revela">' +
          '<span class="projeto__indice">' +
          String(indice + 1).padStart(2, "0") +
          "</span>" +
          '<h3 class="projeto__nome">' +
          texto(projeto.nome) +
          "</h3>" +
          '<div><p class="projeto__texto">' +
          texto(projeto.descricao) +
          '</p><span class="projeto__caminho">' +
          texto(projeto.caminho) +
          "</span></div>" +
          '<span class="projeto__tags">' +
          texto(projeto.tecnologias.join(" · ")) +
          "</span></div>"
        );
      })
      .join("");
  }

  /**
   * Renumera os rótulos das seções que sobraram na página.
   * Tópico sem projeto perde a seção de exemplos, e sem isto a numeração
   * pularia de "01 — Leitura" direto para "03 — Código".
   */
  function renumerarSecoes() {
    const rotulos = document.querySelectorAll("main section.secao .rotulo");

    rotulos.forEach(function (rotulo, indice) {
      const legenda = rotulo.textContent.split("—")[1];
      if (!legenda) return;

      rotulo.textContent = String(indice + 1).padStart(2, "0") + " —" + legenda;
    });
  }

  function montarPaginacao() {
    const total = dados.topicos.length;
    const anterior = dados.topicos[(posicao - 1 + total) % total];
    const proximo = dados.topicos[(posicao + 1) % total];

    document.querySelector("[data-paginacao]").innerHTML =
      '<a href="topico.html?t=' +
      texto(anterior.id) +
      '"><span>← Anterior</span><strong>' +
      texto(anterior.titulo) +
      "</strong></a>" +
      '<a class="direita" href="topico.html?t=' +
      texto(proximo.id) +
      '"><span>Próximo →</span><strong>' +
      texto(proximo.titulo) +
      "</strong></a>";
  }

  // -------------------------------------------------------------------------
  // Início
  // -------------------------------------------------------------------------

  window.Comum.montarCasca("topico");
  montarCapa();
  montarMateriais();
  montarProjetos();
  montarTrechos();
  renumerarSecoes();
  montarPaginacao();
  window.Comum.ligarNavegacao();
  window.Comum.revelar();
})();
