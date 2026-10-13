/**
 * markdown.js — conversor de markdown para HTML, escrito à mão.
 *
 * Cobre o que os resumos da pasta `formacao` realmente usam: títulos, listas
 * (inclusive aninhadas), tabelas, citações, linhas divisórias, blocos de código
 * com realce e a formatação inline (negrito, itálico, código, links, imagens).
 *
 * O retorno traz também o índice dos títulos, usado pelo sumário lateral da
 * página de leitura.
 */
(function () {
  "use strict";

  // Nomes de linguagem usados nos arquivos → linguagens que o realce conhece.
  const APELIDOS = {
    js: "javascript",
    javascript: "javascript",
    jsx: "javascript",
    ts: "javascript",
    node: "javascript",
    java: "java",
    cpp: "cpp",
    "c++": "cpp",
    c: "cpp",
    py: "python",
    python: "python",
    sql: "sql",
    postgres: "sql",
    postgresql: "sql",
    html: "html",
    xml: "html",
    md: "texto",
    markdown: "texto",
    bash: "texto",
    sh: "texto",
    shell: "texto",
    console: "texto",
    txt: "texto",
    "": "texto",
  };

  function escapar(valor) {
    return String(valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Transforma um título em identificador para o link do sumário. */
  function apelidar(texto, usados) {
    const base =
      texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "secao";

    let apelido = base;
    let contador = 2;

    while (usados[apelido]) {
      apelido = base + "-" + contador;
      contador += 1;
    }

    usados[apelido] = true;
    return apelido;
  }

  // -------------------------------------------------------------------------
  // Formatação inline
  // -------------------------------------------------------------------------

  // Marca usada para guardar o código entre crases enquanto o resto da linha
  // é formatado. Precisa ser algo que jamais apareça no texto original.
  const RESERVA = "\u0000";

  /**
   * Aplica a formatação de dentro da linha.
   *
   * O código entre crases sai da frente primeiro, virando uma marca, e só volta
   * no fim. Fatiar a linha em pedaços seria mais simples, mas quebraria casos
   * comuns nos resumos, como **`read_csv()`**: os dois asteriscos cairiam em
   * pedaços diferentes e nunca formariam um negrito.
   */
  function inline(texto, imagens) {
    const guardados = [];

    let saida = String(texto).replace(/`+[^`]*`+/g, function (trecho) {
      guardados.push(trecho.replace(/^`+|`+$/g, ""));
      return RESERVA + (guardados.length - 1) + RESERVA;
    });

    saida = escapar(saida);

    // Imagens antes dos links: a sintaxe delas é a mesma, com ! na frente.
    saida = saida.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, function (todo, alt, origem) {
      const resolvida =
        imagens && Object.prototype.hasOwnProperty.call(imagens, origem)
          ? imagens[origem]
          : origem;

      if (!resolvida) {
        return (
          '<span class="imagem-ausente">Imagem não versionada: ' +
          escapar(alt || origem) +
          "</span>"
        );
      }

      return '<img src="' + escapar(resolvida) + '" alt="' + escapar(alt) + '" loading="lazy">';
    });

    saida = saida.replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, function (todo, rotulo, destino) {
      const externo = /^https?:/i.test(destino);
      return (
        '<a href="' +
        escapar(destino) +
        '"' +
        (externo ? ' target="_blank" rel="noopener"' : "") +
        ">" +
        rotulo +
        "</a>"
      );
    });

    saida = saida
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*\w])\*([^*\n]+)\*/g, "$1<em>$2</em>")
      .replace(/~~([^~]+)~~/g, "<del>$1</del>");

    return saida.replace(new RegExp(RESERVA + "(\\d+)" + RESERVA, "g"), function (todo, indice) {
      return "<code>" + escapar(guardados[Number(indice)]) + "</code>";
    });
  }

  // -------------------------------------------------------------------------
  // Listas
  // -------------------------------------------------------------------------

  const ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

  /**
   * Monta uma lista (com sublistas) a partir das linhas já separadas.
   * A profundidade vem da indentação: cada 2 espaços valem um nível.
   */
  function montarLista(linhas, imagens) {
    const raiz = { nivel: 0, ordenada: false, itens: [] };
    const pilha = [raiz];
    let primeira = true;

    linhas.forEach(function (linha) {
      const achado = linha.match(ITEM);

      if (!achado) {
        // Continuação do item anterior (texto solto na linha de baixo).
        const atual = pilha[pilha.length - 1];
        const ultimo = atual.itens[atual.itens.length - 1];
        if (ultimo) ultimo.texto += " " + linha.trim();
        return;
      }

      const nivel = Math.floor(achado[1].replace(/\t/g, "  ").length / 2);
      const ordenada = /\d/.test(achado[2]);

      // O primeiro item decide se a lista de fora é numerada ou com marcadores.
      if (primeira) {
        raiz.ordenada = ordenada;
        primeira = false;
      }

      while (pilha.length > 1 && pilha[pilha.length - 1].nivel > nivel) {
        pilha.pop();
      }

      let atual = pilha[pilha.length - 1];

      if (atual.nivel < nivel) {
        const nova = { nivel: nivel, ordenada: ordenada, itens: [] };
        const anterior = atual.itens[atual.itens.length - 1];

        if (anterior) {
          anterior.filha = nova;
        } else {
          atual.itens.push({ texto: "", filha: nova });
        }

        pilha.push(nova);
        atual = nova;
      }

      atual.itens.push({ texto: achado[3], filha: null });
    });

    function desenhar(lista) {
      const etiqueta = lista.ordenada ? "ol" : "ul";
      const corpo = lista.itens
        .map(function (item) {
          return (
            "<li>" +
            inline(item.texto, imagens) +
            (item.filha ? desenhar(item.filha) : "") +
            "</li>"
          );
        })
        .join("");

      return "<" + etiqueta + ">" + corpo + "</" + etiqueta + ">";
    }

    return raiz.itens.length === 0 ? "" : desenhar(raiz);
  }

  // -------------------------------------------------------------------------
  // Tabelas
  // -------------------------------------------------------------------------

  function celulas(linha) {
    return linha
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map(function (celula) {
        return celula.trim();
      });
  }

  function montarTabela(linhas, imagens) {
    const cabecalho = celulas(linhas[0]);
    const corpo = linhas.slice(2);

    const cabecalhoHtml = cabecalho
      .map(function (celula) {
        return "<th>" + inline(celula, imagens) + "</th>";
      })
      .join("");

    const corpoHtml = corpo
      .map(function (linha) {
        const colunas = celulas(linha)
          .map(function (celula) {
            return "<td>" + inline(celula, imagens) + "</td>";
          })
          .join("");
        return "<tr>" + colunas + "</tr>";
      })
      .join("");

    return (
      '<div class="tabela-rolagem"><table><thead><tr>' +
      cabecalhoHtml +
      "</tr></thead><tbody>" +
      corpoHtml +
      "</tbody></table></div>"
    );
  }

  // -------------------------------------------------------------------------
  // Documento
  // -------------------------------------------------------------------------

  function converter(markdown, opcoes) {
    const config = opcoes || {};
    const imagens = config.imagens || {};
    const linhas = String(markdown).replace(/\r\n/g, "\n").split("\n");

    const saida = [];
    const indice = [];
    const usados = {};

    let i = 0;

    while (i < linhas.length) {
      const linha = linhas[i];

      // --- bloco de código ---------------------------------------------------
      if (/^\s*```/.test(linha)) {
        const marcado = (linha.trim().replace(/^```/, "").trim() || "").toLowerCase();
        const linguagem = APELIDOS[marcado] || (window.Realce ? marcado : "texto");
        const corpo = [];

        i += 1;
        while (i < linhas.length && !/^\s*```/.test(linhas[i])) {
          corpo.push(linhas[i]);
          i += 1;
        }
        i += 1;

        saida.push(
          '<div class="bloco-codigo">' +
            (marcado ? '<span class="bloco-codigo__ling">' + escapar(marcado) + "</span>" : "") +
            window.Realce.bloco(corpo.join("\n"), linguagem) +
            "</div>"
        );
        continue;
      }

      // --- título ------------------------------------------------------------
      // O espaco depois do # e obrigatorio: linhas como `#<TAB>Pergunta` sao
      // tabelas escritas na mao, nao titulos.
      const titulo = linha.match(/^ {0,3}(#{1,6}) +(.*)$/);
      if (titulo) {
        const nivel = titulo[1].length;
        const puro = titulo[2].replace(/\s*#+\s*$/, "");
        const apelido = apelidar(puro.replace(/[`*_[\]()]/g, ""), usados);

        if (nivel <= 3) {
          indice.push({ nivel: nivel, texto: puro.replace(/[`*_]/g, ""), apelido: apelido });
        }

        saida.push(
          "<h" + nivel + ' id="' + apelido + '">' + inline(puro, imagens) + "</h" + nivel + ">"
        );
        i += 1;
        continue;
      }

      // --- linha divisória ---------------------------------------------------
      if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(linha)) {
        saida.push("<hr>");
        i += 1;
        continue;
      }

      // --- tabela ------------------------------------------------------------
      if (/^\s*\|/.test(linha) && i + 1 < linhas.length && /^\s*\|?[\s:|-]+\|/.test(linhas[i + 1])) {
        const bloco = [];
        while (i < linhas.length && /^\s*\|/.test(linhas[i])) {
          bloco.push(linhas[i]);
          i += 1;
        }
        saida.push(montarTabela(bloco, imagens));
        continue;
      }

      // --- citação -----------------------------------------------------------
      if (/^\s*>/.test(linha)) {
        const bloco = [];

        while (i < linhas.length) {
          const atual = linhas[i];

          if (/^\s*>/.test(atual)) {
            bloco.push(atual.replace(/^\s*>\s?/, ""));
            i += 1;
            continue;
          }

          // Continuação preguiçosa: linha sem `>` que ainda pertence à citação.
          // É o que acontece quando um **negrito** começa em uma linha e fecha
          // na de baixo — sem isto, a marcação ficaria aberta e apareceria crua.
          const continua =
            atual.trim() !== "" &&
            !/^\s*(```|#{1,6} |\|)/.test(atual) &&
            !ITEM.test(atual);

          if (!continua) break;

          bloco.push(atual.trim());
          i += 1;
        }

        saida.push("<blockquote>" + inline(bloco.join(" "), imagens) + "</blockquote>");
        continue;
      }

      // --- lista -------------------------------------------------------------
      if (ITEM.test(linha)) {
        const bloco = [];
        while (i < linhas.length && (ITEM.test(linhas[i]) || /^\s{2,}\S/.test(linhas[i]))) {
          bloco.push(linhas[i]);
          i += 1;
        }
        saida.push(montarLista(bloco, imagens));
        continue;
      }

      // --- parágrafo ---------------------------------------------------------
      if (linha.trim() === "") {
        i += 1;
        continue;
      }

      // A primeira linha entra sempre, antes de qualquer teste: é ela que
      // garante o avanço do laço. Sem isso, uma linha que começa com `|` mas
      // não é tabela cairia aqui, não casaria com a condição de baixo e
      // deixaria o índice parado para sempre.
      const paragrafo = [linha.trim()];
      i += 1;

      while (
        i < linhas.length &&
        linhas[i].trim() !== "" &&
        !/^\s*(```|#{1,6} |>|\|)/.test(linhas[i]) &&
        !ITEM.test(linhas[i])
      ) {
        paragrafo.push(linhas[i].trim());
        i += 1;
      }

      saida.push("<p>" + inline(paragrafo.join(" "), imagens) + "</p>");
    }

    return { html: saida.join("\n"), indice: indice };
  }

  window.Markdown = { converter: converter, inline: inline };
})();
