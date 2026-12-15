/**
 * realce.js — destacador de sintaxe caseiro.
 *
 * O site roda sem dependências, então em vez de carregar uma biblioteca pronta
 * o realce é feito aqui: para cada linguagem existe uma lista de padrões, e o
 * primeiro que casar vence.
 *
 * Regra importante: todos os padrões usam grupos NÃO capturantes `(?:...)`.
 * O montador embrulha cada padrão em um grupo capturante próprio para
 * descobrir qual deles casou, e um grupo extra escondido no meio quebraria
 * essa contagem.
 */
(function () {
  "use strict";

  // Nomes usados nos arquivos (```ts, ```sh…) → linguagem que o realce conhece.
  const APELIDOS = {
    js: "javascript",
    javascript: "javascript",
    jsx: "javascript",
    mjs: "javascript",
    node: "javascript",
    ts: "typescript",
    tsx: "typescript",
    typescript: "typescript",
    java: "java",
    cpp: "cpp",
    "c++": "cpp",
    c: "cpp",
    py: "python",
    r: "r",
    rscript: "r",
    python: "python",
    sql: "sql",
    postgres: "sql",
    postgresql: "sql",
    html: "html",
    xml: "html",
    svg: "html",
    css: "css",
    scss: "css",
    go: "go",
    golang: "go",
    cobol: "cobol",
    cbl: "cobol",
    jcl: "cobol",
    bash: "bash",
    sh: "bash",
    shell: "bash",
    zsh: "bash",
    console: "bash",
    terminal: "bash",
    json: "json",
    jsonc: "json",
    yaml: "yaml",
    yml: "yaml",
    saida: "saida",
    md: "texto",
    markdown: "texto",
    txt: "texto",
    text: "texto",
    texto: "texto",
    "": "texto",
  };

  const ROTULOS = {
    javascript: "JavaScript",
    typescript: "TypeScript",
    java: "Java",
    cpp: "C++",
    python: "Python",
    r: "R",
    sql: "SQL",
    html: "HTML",
    css: "CSS",
    go: "Go",
    cobol: "COBOL",
    bash: "Terminal",
    json: "JSON",
    yaml: "YAML",
    saida: "Saída",
    texto: "Texto",
  };

  const JS =
    "const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|" +
    "class|extends|new|this|super|import|export|default|from|as|try|catch|finally|" +
    "throw|typeof|instanceof|await|async|yield|delete|in|of|void|null|undefined|true|false|static|get|set";

  const PALAVRAS = {
    javascript: JS,
    typescript:
      JS +
      "|type|interface|enum|implements|readonly|declare|namespace|abstract|private|public|" +
      "protected|keyof|infer|satisfies|is|unknown|never|any|string|number|boolean|object|bigint",
    java:
      "public|private|protected|class|interface|abstract|final|static|void|new|return|" +
      "if|else|for|while|do|switch|case|default|break|continue|extends|implements|import|package|" +
      "this|super|try|catch|finally|throw|throws|enum|record|sealed|permits|instanceof|synchronized|" +
      "var|yield|int|long|double|float|boolean|char|byte|short|null|true|false",
    cpp:
      "class|struct|public|private|protected|template|typename|namespace|using|return|" +
      "if|else|for|while|do|switch|case|break|continue|new|delete|const|static|virtual|" +
      "override|int|long|double|float|bool|char|void|auto|unsigned|nullptr|true|false",
    python:
      "def|class|return|if|elif|else|for|while|break|continue|import|from|as|with|try|" +
      "except|finally|raise|lambda|yield|global|nonlocal|assert|pass|del|in|is|not|and|" +
      "or|None|True|False|self|async|await",
    r:
      "if|else|for|while|repeat|function|return|next|break|in|library|require|" +
      "TRUE|FALSE|NULL|NA|NA_integer_|NA_real_|NA_character_|Inf|NaN",
    sql:
      "SELECT|FROM|WHERE|GROUP|BY|ORDER|HAVING|JOIN|LEFT|RIGHT|INNER|OUTER|FULL|CROSS|ON|AS|" +
      "AND|OR|NOT|IN|EXISTS|BETWEEN|LIKE|ILIKE|IS|NULL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|" +
      "CREATE|TABLE|ALTER|DROP|DISTINCT|LIMIT|OFFSET|UNION|ALL|CASE|WHEN|THEN|ELSE|END|WITH|" +
      "COUNT|SUM|AVG|MIN|MAX|INTERVAL|DATE|BEGIN|COMMIT|ROLLBACK|DESC|ASC|PRIMARY|KEY|FOREIGN|" +
      "REFERENCES|INDEX|VIEW|OVER|PARTITION|DEFAULT|CONSTRAINT|UNIQUE|RETURNING",
    go:
      "break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go|goto|if|" +
      "import|interface|map|package|range|return|select|struct|switch|type|var|nil|true|false|iota",
    cobol:
      "IDENTIFICATION|ENVIRONMENT|DATA|PROCEDURE|DIVISION|SECTION|PROGRAM-ID|WORKING-STORAGE|" +
      "LINKAGE|FILE-CONTROL|INPUT-OUTPUT|FILE|FD|SD|SELECT|ASSIGN|ORGANIZATION|ACCESS|MODE|" +
      "SEQUENTIAL|INDEXED|DYNAMIC|RANDOM|RECORD|KEY|STATUS|PIC|PICTURE|VALUE|VALUES|OCCURS|TIMES|" +
      "REDEFINES|FILLER|COMP-3|COMP|BINARY|MOVE|TO|COMPUTE|ROUNDED|ADD|SUBTRACT|MULTIPLY|DIVIDE|" +
      "GIVING|REMAINDER|PERFORM|VARYING|FROM|BY|UNTIL|THRU|THROUGH|END-PERFORM|IF|THEN|ELSE|" +
      "END-IF|EVALUATE|WHEN|OTHER|END-EVALUATE|DISPLAY|ACCEPT|STOP|RUN|GOBACK|EXIT|OPEN|CLOSE|" +
      "READ|WRITE|REWRITE|DELETE|START|INPUT|OUTPUT|EXTEND|I-O|AT|END|NOT|AND|OR|INVALID|" +
      "END-READ|END-WRITE|CALL|USING|RETURNING|COPY|SORT|MERGE|RELEASE|RETURN|ASCENDING|" +
      "DESCENDING|STRING|UNSTRING|INSPECT|TALLYING|REPLACING|DELIMITED|INTO|SIZE|END-STRING|" +
      "END-UNSTRING|SET|INITIALIZE|SEARCH|ALL|IS|ZEROS|ZEROES|ZERO|SPACES|SPACE|HIGH-VALUES|" +
      "LOW-VALUES|FUNCTION|TRUE|FALSE|WITH|ON|ERROR|UPON|AFTER|BEFORE|ADVANCING|LINE|LINES|PAGE|" +
      "END-COMPUTE|END-CALL|CONTINUE|NEXT|SENTENCE|LEADING|TRAILING|POINTER|OF|IN|ARE|EQUAL|GREATER|LESS|THAN",
    bash:
      "if|then|else|elif|fi|for|do|done|while|case|esac|function|in|export|return|local|source",
  };

  const chave = (lista) => new RegExp("\\b(?:" + lista + ")\\b");

  // COBOL tem palavras com hífen (END-IF), e o \b enxergaria só o "END".
  const chaveComHifen = (lista) => new RegExp("(?<![A-Za-z0-9-])(?:" + lista + ")(?![A-Za-z0-9-])");

  const COMENTARIO_C = /\/\*[\s\S]*?\*\/|\/\/[^\n]*/;
  const TEXTO_C = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/;
  const NUMERO = /\b\d[\d_]*(?:\.\d+)?\b/;
  const TIPO = /\b[A-Z][A-Za-z0-9_]*\b/;
  const FUNCAO = /\b[a-zA-Z_$][\w$]*(?=\s*\()/;

  const PADROES = {
    javascript: [
      ["comentario", COMENTARIO_C],
      ["texto", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.javascript)],
      ["tipo", TIPO],
      ["funcao", FUNCAO],
    ],
    typescript: [
      ["comentario", COMENTARIO_C],
      ["texto", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["anotacao", /@[A-Za-z_]\w*/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.typescript)],
      ["tipo", TIPO],
      ["funcao", FUNCAO],
    ],
    java: [
      ["comentario", COMENTARIO_C],
      ["texto", /"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["anotacao", /@[A-Za-z_]\w*/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.java)],
      ["tipo", TIPO],
      ["funcao", FUNCAO],
    ],
    cpp: [
      ["comentario", COMENTARIO_C],
      ["texto", TEXTO_C],
      ["anotacao", /#\s*[a-z]+/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.cpp)],
      ["tipo", TIPO],
      ["funcao", FUNCAO],
    ],
    python: [
      ["comentario", /#[^\n]*/],
      ["texto", /(?:"""[\s\S]*?"""|'''[\s\S]*?''')|(?:[rfbu]{0,2})(?:"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/],
      ["anotacao", /@[A-Za-z_][\w.]*/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.python)],
      ["tipo", TIPO],
      ["funcao", /\b[a-zA-Z_]\w*(?=\s*\()/],
    ],
    r: [
      ["comentario", /#[^\n]*/],
      ["texto", /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/],
      ["numero", /\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?L?\b/],
      ["chave", chave(PALAVRAS.r)],
      ["anotacao", /%[^%\n]*%|<<?-|->>?|\|>/],
      ["funcao", /\b[a-zA-Z_.][\w.]*(?=\s*\()/],
    ],
    sql: [
      ["comentario", /--[^\n]*|\/\*[\s\S]*?\*\//],
      ["texto", /'(?:''|[^'])*'/],
      ["numero", /\b\d+(?:\.\d+)?\b/],
      ["chave", new RegExp("\\b(?:" + PALAVRAS.sql + ")\\b", "i")],
      ["funcao", /\b[a-zA-Z_]\w*(?=\s*\()/],
    ],
    go: [
      ["comentario", COMENTARIO_C],
      ["texto", /`[^`]*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
      ["numero", NUMERO],
      ["chave", chave(PALAVRAS.go)],
      ["tipo", /\b(?:string|int|int8|int16|int32|int64|uint|uint8|uint64|float32|float64|bool|error|byte|rune|any)\b|\b[A-Z][A-Za-z0-9_]*\b/],
      ["funcao", FUNCAO],
    ],
    cobol: [
      // O asterisco de comentário mora na coluna 7; nos recortes, a indentação
      // comum já foi removida, então ele pode estar mais à esquerda.
      ["comentario", /^ {0,6}\*[^\n]*|\*>[^\n]*/],
      ["texto", /"[^"\n]*"|'[^'\n]*'/],
      // A máscara que vem depois de PIC: 9(7)V99, ZZZ,ZZ9.99, X(30)…
      ["tipo", /(?<=PIC(?:TURE)? +)[-+$A-Z0-9(),/*]+(?:\.[A-Z0-9(),]+)*/],
      ["numero", /(?<![A-Za-z0-9-])\d+(?:\.\d+)?(?![A-Za-z0-9-])/],
      ["chave", chaveComHifen(PALAVRAS.cobol)],
      ["funcao", /(?<![A-Za-z0-9-])\d{4}-[A-Z0-9-]+/],
    ],
    css: [
      ["comentario", /\/\*[\s\S]*?\*\//],
      ["texto", TEXTO_C],
      ["anotacao", /@[a-z-]+/],
      ["tipo", /--[\w-]+/],
      ["chave", /[a-z-]+(?=\s*:[^:\n{]*[;\n}])/],
      ["numero", /#[0-9a-fA-F]{3,8}\b|-?\b\d*\.?\d+(?:px|rem|em|%|vh|vw|dvh|ms|s|deg|fr|ch)?\b/],
      ["funcao", /\b[a-z-]+(?=\()/],
    ],
    html: [
      ["comentario", /<!--[\s\S]*?-->/],
      ["anotacao", /<!DOCTYPE[^>]*>/i],
      ["chave", /<\/?[a-zA-Z][\w-]*|\/?>/],
      ["texto", /"(?:[^"]*)"|'(?:[^']*)'/],
      ["tipo", /\b[a-zA-Z-:@]+(?==)/],
    ],
    bash: [
      ["comentario", /(?:^|(?<=\s))#[^\n]*/],
      ["texto", TEXTO_C],
      ["tipo", /\$\{[^}\n]*\}|\$[A-Za-z_]\w*/],
      ["anotacao", /(?<=\s)--?[A-Za-z][\w-]*/],
      ["chave", chave(PALAVRAS.bash)],
      ["funcao", /^\s*(?:\$ )?(?:sudo )?[a-z][\w.-]*/],
    ],
    json: [
      ["comentario", /\/\/[^\n]*/],
      ["tipo", /"(?:\\.|[^"\\\n])*"(?=\s*:)/],
      ["texto", /"(?:\\.|[^"\\\n])*"/],
      ["numero", /-?\b\d+(?:\.\d+)?\b/],
      ["chave", /\b(?:true|false|null)\b/],
    ],
    yaml: [
      ["comentario", /#[^\n]*/],
      ["tipo", /^[ \t-]*[\w.-]+(?=\s*:)/],
      ["texto", TEXTO_C],
      ["numero", /\b\d+(?:\.\d+)?\b/],
      ["chave", /\b(?:true|false|null|yes|no)\b/],
    ],
    texto: [
      ["linha", /[│┌┐└┘├┤┬┴┼─▼▲►◄]+|-->|->|=>|→|←/],
      ["chave", /\[[^\]\n]*\]/],
      ["tipo", /\b[A-ZÀ-Ú][A-ZÀ-Ú ]{2,}\b/],
    ],
  };

  // Monta (e guarda) o regexão de cada linguagem. O "m" faz ^ e $ valerem por
  // linha, o que alguns padrões (COBOL, bash, YAML) precisam.
  const cache = {};

  function regexDe(linguagem) {
    if (cache[linguagem]) return cache[linguagem];

    const padroes = PADROES[linguagem];
    const semCaixa = linguagem === "sql";
    const fonte = padroes.map((par) => "(" + par[1].source + ")");

    cache[linguagem] = new RegExp(fonte.join("|"), semCaixa ? "gmi" : "gm");
    return cache[linguagem];
  }

  function escapar(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /**
   * Quebra o código em pedaços { tipo, texto }.
   * O texto que não casa com nenhum padrão vira um pedaço de tipo null.
   */
  function separarPedacos(codigo, linguagem) {
    const padroes = PADROES[linguagem];
    if (!padroes) return [{ tipo: null, texto: codigo }];

    let regex;
    try {
      regex = regexDe(linguagem);
    } catch (erro) {
      // Navegador sem suporte a algum recurso de regex: mostra sem realce.
      return [{ tipo: null, texto: codigo }];
    }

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

  /** Linguagem canônica a partir do nome escrito no arquivo. */
  function linguagem(apelido) {
    const nome = String(apelido || "").toLowerCase();
    return APELIDOS[nome] || (PADROES[nome] ? nome : "texto");
  }

  /** Nome de exibição: "typescript" → "TypeScript". */
  function rotulo(apelido) {
    const nome = String(apelido || "").toLowerCase();
    return ROTULOS[linguagem(nome)] === "Texto" && nome && !APELIDOS[nome] ? nome : ROTULOS[linguagem(nome)];
  }

  /** Recebe código cru e devolve HTML com as marcações de realce (sem linhas). */
  function realcar(codigo, apelido) {
    return separarPedacos(codigo, linguagem(apelido))
      .map((pedaco) => envolver(pedaco.tipo, pedaco.texto))
      .join("");
  }

  /**
   * Numera as linhas e devolve o HTML completo do bloco de código.
   *
   * O realce é feito no código inteiro de uma vez (senão um comentário de
   * várias linhas se perderia) e só depois o resultado é fatiado linha a linha.
   *
   * opcoes.limite   mostra só as primeiras N linhas
   * opcoes.numeros  false esconde a numeração
   */
  function bloco(codigo, apelido, opcoes) {
    const config = opcoes || {};
    const canonica = linguagem(apelido);
    const linhas = [[]];

    separarPedacos(String(codigo), canonica).forEach((pedaco) => {
      pedaco.texto.split("\n").forEach((parte, indice) => {
        if (indice > 0) linhas.push([]);
        if (parte !== "") linhas[linhas.length - 1].push(envolver(pedaco.tipo, parte));
      });
    });

    const limite = config.limite || linhas.length;
    const largura = String(Math.min(linhas.length, limite)).length;

    const corpo = linhas
      .slice(0, limite)
      .map(
        (partes, indice) =>
          '<span class="linha">' +
          (config.numeros === false
            ? ""
            : '<span class="linha__numero">' + String(indice + 1).padStart(Math.max(2, largura), "0") + "</span>") +
          '<span class="linha__texto">' +
          (partes.join("") || " ") +
          "</span></span>"
      )
      .join("");

    return '<pre class="codigo" data-linguagem="' + canonica + '"><code>' + corpo + "</code></pre>";
  }

  window.Realce = {
    realcar: realcar,
    bloco: bloco,
    escapar: escapar,
    linguagem: linguagem,
    rotulo: rotulo,
  };
})();
