/**
 * realce.js — destacador de sintaxe caseiro.
 *
 * O site inteiro roda sem internet e sem dependências, então em vez de
 * carregar uma biblioteca pronta o realce é feito aqui: para cada linguagem
 * existe uma lista de padrões, e o primeiro que casar vence.
 *
 * Regra importante: todos os padrões usam grupos NÃO capturantes `(?:...)`.
 * O montador embrulha cada padrão em um grupo capturante próprio para
 * descobrir qual deles casou, e um grupo extra escondido no meio quebraria
 * essa contagem.
 */
(function () {
  "use strict";

  const PALAVRAS = {
    javascript:
      "const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|" +
      "class|extends|new|this|super|import|export|default|from|as|try|catch|finally|" +
      "throw|typeof|instanceof|await|async|yield|delete|in|of|void|null|undefined|true|false",
    java:
      "public|private|protected|class|interface|abstract|final|static|void|new|return|" +
      "if|else|for|while|do|switch|case|break|continue|extends|implements|import|package|" +
      "this|super|try|catch|finally|throw|throws|enum|record|instanceof|synchronized|" +
      "int|long|double|float|boolean|char|byte|short|null|true|false",
    cpp:
      "class|struct|public|private|protected|template|typename|namespace|using|return|" +
      "if|else|for|while|do|switch|case|break|continue|new|delete|const|static|virtual|" +
      "override|int|long|double|float|bool|char|void|auto|unsigned|nullptr|true|false",
    python:
      "def|class|return|if|elif|else|for|while|break|continue|import|from|as|with|try|" +
      "except|finally|raise|lambda|yield|global|nonlocal|assert|pass|del|in|is|not|and|" +
      "or|None|True|False|self",
    sql:
      "SELECT|FROM|WHERE|GROUP|BY|ORDER|HAVING|JOIN|LEFT|RIGHT|INNER|OUTER|FULL|ON|AS|" +
      "AND|OR|NOT|IN|EXISTS|BETWEEN|LIKE|IS|NULL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|" +
      "CREATE|TABLE|ALTER|DROP|DISTINCT|LIMIT|OFFSET|UNION|ALL|CASE|WHEN|THEN|END|" +
      "COUNT|SUM|AVG|MIN|MAX|INTERVAL|DATE|BEGIN|COMMIT|ROLLBACK|DESC|ASC",
  };

  function chave(lista) {
    return new RegExp("\\b(?:" + lista + ")\\b");
  }

  const PADROES = {
    javascript: [
      ["comentario", /\/\*[\s\S]*?\*\/|\/\/[^\n]*/],
      ["texto", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["numero", /\b\d[\d_]*(?:\.\d+)?\b/],
      ["chave", chave(PALAVRAS.javascript)],
      ["tipo", /\b[A-Z][A-Za-z0-9_]*\b/],
      ["funcao", /\b[a-zA-Z_$][\w$]*(?=\s*\()/],
    ],
    java: [
      ["comentario", /\/\*[\s\S]*?\*\/|\/\/[^\n]*/],
      ["texto", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["anotacao", /@[A-Za-z_]\w*/],
      ["numero", /\b\d[\d_]*(?:\.\d+)?\b/],
      ["chave", chave(PALAVRAS.java)],
      ["tipo", /\b[A-Z][A-Za-z0-9_]*\b/],
      ["funcao", /\b[a-zA-Z_$][\w$]*(?=\s*\()/],
    ],
    cpp: [
      ["comentario", /\/\*[\s\S]*?\*\/|\/\/[^\n]*/],
      ["texto", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["numero", /\b\d[\d_]*(?:\.\d+)?\b/],
      ["chave", chave(PALAVRAS.cpp)],
      ["tipo", /\b[A-Z][A-Za-z0-9_]*\b/],
      ["funcao", /\b[a-zA-Z_$][\w$]*(?=\s*\()/],
    ],
    python: [
      ["comentario", /#[^\n]*/],
      ["texto", /(?:"""[\s\S]*?"""|'''[\s\S]*?''')|(?:[rfbu]{0,2})(?:"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/],
      ["anotacao", /@[A-Za-z_]\w*/],
      ["numero", /\b\d[\d_]*(?:\.\d+)?\b/],
      ["chave", chave(PALAVRAS.python)],
      ["tipo", /\b[A-Z][A-Za-z0-9_]*\b/],
      ["funcao", /\b[a-zA-Z_]\w*(?=\s*\()/],
    ],
    sql: [
      ["comentario", /--[^\n]*|\/\*[\s\S]*?\*\//],
      ["texto", /'(?:''|[^'])*'/],
      ["numero", /\b\d+(?:\.\d+)?\b/],
      ["chave", chave(PALAVRAS.sql)],
      ["funcao", /\b[a-zA-Z_]\w*(?=\s*\()/],
    ],
    html: [
      ["comentario", /<!--[\s\S]*?-->/],
      ["chave", /<\/?[a-zA-Z][\w-]*|\/?>/],
      ["texto", /"(?:[^"]*)"|'(?:[^']*)'/],
      ["anotacao", /<!DOCTYPE[^>]*>/],
      ["tipo", /\b[a-zA-Z-]+(?==)/],
    ],
    texto: [
      ["linha", /[│┌┐└┘├┤┬┴┼─└└▼▲►◄|+]+|-->|->|=>/],
      ["chave", /\[[^\]\n]*\]/],
      ["tipo", /\b[A-ZÀ-Ú][A-ZÀ-Ú ]{2,}\b/],
    ],
  };

  // Monta (e guarda) o regexão de cada linguagem.
  const cache = {};

  function regexDe(linguagem) {
    if (cache[linguagem]) return cache[linguagem];

    const padroes = PADROES[linguagem];
    const fonte = padroes.map(function (par) {
      return "(" + par[1].source + ")";
    });

    cache[linguagem] = new RegExp(fonte.join("|"), "g");
    return cache[linguagem];
  }

  function escapar(texto) {
    return texto
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * Quebra o código em pedaços { tipo, texto }.
   * O texto que não casa com nenhum padrão vira um pedaço de tipo null.
   */
  function separarPedacos(codigo, linguagem) {
    const padroes = PADROES[linguagem];
    if (!padroes) return [{ tipo: null, texto: codigo }];

    const regex = regexDe(linguagem);
    const pedacos = [];
    let ultimo = 0;
    let achado;

    regex.lastIndex = 0;

    while ((achado = regex.exec(codigo)) !== null) {
      // Regex vazio casando em loop: proteção contra travar a página.
      if (achado[0] === "") {
        regex.lastIndex++;
        continue;
      }

      if (achado.index > ultimo) {
        pedacos.push({ tipo: null, texto: codigo.slice(ultimo, achado.index) });
      }

      // O índice do grupo que casou diz qual padrão venceu.
      let tipo = null;
      for (let i = 0; i < padroes.length; i++) {
        if (achado[i + 1] !== undefined) {
          tipo = padroes[i][0];
          break;
        }
      }

      pedacos.push({ tipo: tipo, texto: achado[0] });
      ultimo = achado.index + achado[0].length;
    }

    if (ultimo < codigo.length) {
      pedacos.push({ tipo: null, texto: codigo.slice(ultimo) });
    }

    return pedacos;
  }

  function envolver(tipo, texto) {
    const seguro = escapar(texto);
    return tipo ? '<span class="tk-' + tipo + '">' + seguro + "</span>" : seguro;
  }

  /**
   * Recebe código cru e devolve HTML com as marcações de realce.
   * Linguagem desconhecida cai no caminho seguro: só escapa e devolve.
   */
  function realcar(codigo, linguagem) {
    return separarPedacos(codigo, linguagem)
      .map(function (pedaco) {
        return envolver(pedaco.tipo, pedaco.texto);
      })
      .join("");
  }

  /**
   * Numera as linhas e devolve o HTML completo do bloco de código.
   *
   * O realce é feito no código inteiro de uma vez (senão um comentário
   * `/* ... *\/` de várias linhas se perderia) e só depois o resultado é
   * fatiado linha a linha — cada pedaço com quebra vira um span por linha.
   */
  function blocoDeCodigo(codigo, linguagem, opcoes) {
    const config = opcoes || {};
    const linhas = [[]];

    separarPedacos(codigo, linguagem).forEach(function (pedaco) {
      const partes = pedaco.texto.split("\n");
      partes.forEach(function (parte, indice) {
        if (indice > 0) linhas.push([]);
        if (parte !== "") {
          linhas[linhas.length - 1].push(envolver(pedaco.tipo, parte));
        }
      });
    });

    const limite = config.limite || linhas.length;
    const cortado = linhas.length > limite;

    const corpo = linhas
      .slice(0, limite)
      .map(function (partes, indice) {
        return (
          '<span class="linha"><span class="numero">' +
          String(indice + 1).padStart(2, "0") +
          '</span><span class="conteudo">' +
          (partes.join("") || " ") +
          "</span></span>"
        );
      })
      .join("\n");

    return (
      '<pre class="codigo' +
      (cortado ? " cortado" : "") +
      '" data-linguagem="' +
      linguagem +
      '"><code>' +
      corpo +
      "</code></pre>"
    );
  }

  window.Realce = { realcar: realcar, bloco: blocoDeCodigo, escapar: escapar };
})();
