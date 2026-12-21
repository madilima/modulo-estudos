/**
 * gerar-dados.js — lê o repositório e gera tudo o que o Caderno Tech consome.
 *
 * Nada aqui inventa conteúdo: cada texto, trecho de código e demo exibido no
 * site vem de um arquivo que existe no repositório. O que entra (e com que
 * descrição) está declarado em `manifesto.js`; este arquivo só executa.
 *
 * Uso, a partir da raiz do repositório:
 *     npm run dados          (o mesmo que: node site/ferramentas/gerar-dados.js)
 *
 * Saída, em site/public/dados/ (o Angular publica a pasta public/ como está):
 *     indice.json               índice do site (trilhas, fichas, linguagens, demos, quiz)
 *     codigos.json              o código de cada trecho + exemplos do laboratório
 *     conteudo/*.json           um arquivo por texto de estudo, carregado sob demanda
 *     conteudo/imagens/         gráficos extraídos dos notebooks
 *
 * Se um arquivo citado no manifesto sumir ou um recorte sair do lugar, o
 * script falha alto — de propósito, para o site nunca mostrar conteúdo errado.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const manifesto = require("./manifesto");

const RAIZ = path.resolve(__dirname, "..", "..");
const PASTA_DADOS = path.join(__dirname, "..", "public", "dados");
const PASTA_CONTEUDO = path.join(PASTA_DADOS, "conteudo");
const PASTA_IMAGENS = path.join(PASTA_CONTEUDO, "imagens");

// Imagens e demos moram fora do site, nas pastas do repositório. O angular.json
// publica essas pastas debaixo de "repo/", então é esse o prefixo dos endereços.
const ATE_A_RAIZ = "repo/";

// ---------------------------------------------------------------------------
// Arquivos
// ---------------------------------------------------------------------------

const completo = (relativo) => path.join(RAIZ, relativo);
const existe = (relativo) => fs.existsSync(completo(relativo));
const ehPasta = (relativo) => existe(relativo) && fs.statSync(completo(relativo)).isDirectory();

function exigir(relativo, contexto) {
  if (!existe(relativo)) {
    throw new Error("Não existe no repositório: " + relativo + " (" + contexto + ")");
  }
}

function lerTexto(relativo) {
  return fs.readFileSync(completo(relativo), "utf8").replace(/\r\n/g, "\n");
}

function lerLinhas(relativo) {
  return lerTexto(relativo).split("\n");
}

const ordemNatural = (a, b) => a.localeCompare(b, "pt-BR", { numeric: true });

/** Caminha por uma pasta devolvendo todos os arquivos, já sem as pastas ignoradas. */
function listarArquivos(pasta) {
  const base = (pasta || "").replace(/\/$/, "");

  return fs
    .readdirSync(completo(base), { withFileTypes: true })
    .sort((a, b) => ordemNatural(a.name, b.name))
    .reduce((lista, item) => {
      const relativo = base ? base + "/" + item.name : item.name;

      if (item.isDirectory()) {
        const ignorada =
          manifesto.ignorarPastas.indexOf(item.name) !== -1 ||
          manifesto.ignorarPastas.indexOf(relativo) !== -1;
        return ignorada ? lista : lista.concat(listarArquivos(relativo));
      }

      lista.push(relativo);
      return lista;
    }, []);
}

// ---------------------------------------------------------------------------
// Recortes de código
// ---------------------------------------------------------------------------

/** Remove a indentação comum a todas as linhas, para o código não nascer torto. */
function desindentar(linhas) {
  const comConteudo = linhas.filter((linha) => linha.trim() !== "");
  if (comConteudo.length === 0) return linhas;

  const menor = comConteudo.reduce(
    (atual, linha) => Math.min(atual, linha.match(/^[ \t]*/)[0].length),
    Infinity
  );

  return linhas.map((linha) => linha.slice(menor));
}

/** Tira linhas em branco do começo e do fim. */
function aparar(linhas) {
  const copia = [...linhas];
  while (copia.length && copia[0].trim() === "") copia.shift();
  while (copia.length && copia[copia.length - 1].trim() === "") copia.pop();
  return copia;
}

const arrumar = (linhas) => aparar(desindentar(linhas)).join("\n");

/** Recorta um intervalo de linhas (1-indexado, inclusivo) de um arquivo. */
function recortarLinhas(arquivo, inicio, fim) {
  const linhas = lerLinhas(arquivo);
  if (fim > linhas.length) {
    throw new Error(arquivo + " tem só " + linhas.length + " linhas (pedido até " + fim + ")");
  }
  return arrumar(linhas.slice(inicio - 1, fim));
}

/** Devolve todos os blocos ``` de um markdown, com a linguagem e os títulos acima deles. */
function blocosDoMarkdown(texto) {
  const linhas = texto.split("\n");
  const blocos = [];

  let titulo = "";
  let subtitulo = "";
  let i = 0;

  while (i < linhas.length) {
    const linha = linhas[i];

    const nivel2 = linha.match(/^ {0,3}## +(.*)$/);
    if (nivel2) {
      titulo = limpar(nivel2[1]);
      subtitulo = "";
      i += 1;
      continue;
    }

    const nivel3 = linha.match(/^ {0,3}#{3,4} +(.*)$/);
    if (nivel3) {
      subtitulo = limpar(nivel3[1]);
      i += 1;
      continue;
    }

    const cerca = linha.match(/^\s*(```+|~~~+)(.*)$/);
    if (!cerca) {
      i += 1;
      continue;
    }

    const marcado = cerca[2].trim().toLowerCase().split(/\s/)[0];
    const corpo = [];

    i += 1;
    while (i < linhas.length && !new RegExp("^\\s*" + cerca[1][0] + "{3,}\\s*$").test(linhas[i])) {
      corpo.push(linhas[i]);
      i += 1;
    }
    i += 1;

    blocos.push({ marcado, titulo, subtitulo, codigo: arrumar(corpo) });
  }

  return blocos;
}

/** Recorta o N-ésimo bloco de código de um arquivo markdown. */
function recortarBloco(arquivo, indice) {
  const bloco = blocosDoMarkdown(lerTexto(arquivo))[indice];
  if (!bloco) throw new Error("Bloco " + indice + " não existe em " + arquivo);
  return bloco.codigo;
}

// Nomes de linguagem usados nos arquivos → linguagens que o site conhece.
const LINGUAGENS = {
  js: "javascript",
  javascript: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  ts: "typescript",
  tsx: "typescript",
  typescript: "typescript",
  java: "java",
  cpp: "cpp",
  "c++": "cpp",
  c: "cpp",
  py: "python",
  python: "python",
  sql: "sql",
  html: "html",
  css: "css",
  go: "go",
  golang: "go",
  cobol: "cobol",
  cbl: "cobol",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  "": "texto",
};

/**
 * Transforma cada bloco de código de um markdown em um trecho, usando os
 * títulos acima dele como nome. Serve para arquivos que são uma coleção de
 * soluções — o do LeetCode, por exemplo, onde cada `##` é um problema e cada
 * `###` é a linguagem da solução.
 */
function trechosDoMarkdown(arquivo, opcoes) {
  const config = opcoes || {};

  return blocosDoMarkdown(lerTexto(arquivo))
    .map((bloco, indice) => ({ bloco, indice }))
    .filter(({ bloco }) => bloco.codigo)
    .map(({ bloco, indice }) => ({
      titulo: bloco.titulo || path.basename(arquivo, ".md"),
      nota: bloco.subtitulo ? "Solução em " + bloco.subtitulo : config.nota || "",
      linguagem: LINGUAGENS[bloco.marcado] || bloco.marcado || "texto",
      arquivo,
      referencia: "bloco " + (indice + 1),
      tipo: "trecho",
      codigo: bloco.codigo,
    }));
}

/** Resolve um trecho descrito no manifesto para o formato usado pelo site. */
function montarTrecho(trecho) {
  exigir(trecho.arquivo, "trecho “" + trecho.titulo + "”");

  let codigo;
  let referencia;

  if (trecho.inteiro) {
    codigo = arrumar(lerLinhas(trecho.arquivo));
    referencia = "arquivo completo";
  } else if (trecho.bloco !== undefined) {
    codigo = recortarBloco(trecho.arquivo, trecho.bloco);
    referencia = "bloco " + (trecho.bloco + 1);
  } else {
    codigo = recortarLinhas(trecho.arquivo, trecho.linhas[0], trecho.linhas[1]);
    referencia = "linhas " + trecho.linhas[0] + "–" + trecho.linhas[1];
  }

  if (!codigo.trim()) throw new Error("Trecho vazio: “" + trecho.titulo + "” em " + trecho.arquivo);

  if (trecho.contem && codigo.indexOf(trecho.contem) === -1) {
    throw new Error(
      "O trecho “" + trecho.titulo + "” saiu do lugar: não contém “" + trecho.contem + "” (" + trecho.arquivo + ")"
    );
  }

  return {
    titulo: trecho.titulo,
    nota: trecho.nota || "",
    linguagem: trecho.linguagem,
    arquivo: trecho.arquivo,
    referencia,
    tipo: "trecho",
    destaque: Boolean(trecho.destaque),
    codigo,
  };
}

// ---------------------------------------------------------------------------
// Arquivos de exemplo inteiros (um programa por capítulo)
// ---------------------------------------------------------------------------

/** Deixa uma frase toda em maiúsculas com cara de frase. */
function fraseNormal(texto) {
  const minusculo = texto.toLowerCase();
  return minusculo.charAt(0).toUpperCase() + minusculo.slice(1);
}

/** Sem comentário de abertura, o melhor título é o próprio nome do arquivo. */
function nomeLegivel(arquivo) {
  const base = path.basename(arquivo);
  const generico = /^(main|page|index|route|layout)\./.test(base);
  return generico ? path.basename(path.dirname(arquivo)) + "/" + base : base;
}

/**
 * Lê o comentário que abre o arquivo para tirar dele o título, a explicação e
 * o comando de execução ("Rode com: ..."). Os exemplos do repositório seguem
 * esse padrão, então o site não precisa repetir nada à mão.
 */
function descreverArquivo(arquivo, linhas, linguagem) {
  const comentario = [];

  for (const linha of linhas) {
    const limpa = linha.trim();

    // Diretivas que precisam ser a primeira linha do arquivo.
    if (/^["']use (server|client|strict)["'];?$/.test(limpa)) continue;
    if (limpa === "" && comentario.length === 0) continue;

    const achado =
      linguagem === "cobol"
        ? linha.match(/^.{6}\*(.*)$/)
        : limpa.match(/^(?:\/\/+|\/\*+|\*+\/?|#+)\s?(.*)$/);

    if (!achado) break;
    comentario.push(achado[1].replace(/\*+\/\s*$/, "").trim());
  }

  const texto = comentario.filter((parte) => !/^[*=\-_\s]*$/.test(parte));
  const rodarEm = texto.findIndex((parte) => /^Rode com:?/i.test(parte));
  const rodar =
    rodarEm === -1
      ? ""
      : (texto[rodarEm].replace(/^Rode com:?\s*/i, "") || texto[rodarEm + 1] || "").trim();

  // COBOL: o cabeçalho é uma ficha (PROGRAMA / OBJETIVO), toda em maiúsculas.
  if (linguagem === "cobol") {
    const inicio = texto.findIndex((parte) => /^OBJETIVO\s*:/i.test(parte));
    let objetivo = "";

    if (inicio !== -1) {
      const partes = [texto[inicio].replace(/^OBJETIVO\s*:\s*/i, "")];
      for (let i = inicio + 1; i < texto.length && !/^[A-Z ]+\s*:/.test(texto[i]); i++) {
        partes.push(texto[i]);
      }
      objetivo = fraseNormal(partes.join(" ").replace(/\s+/g, " ").trim());
    }

    return { titulo: nomeLegivel(arquivo), nota: objetivo, rodar };
  }

  const frases = texto.filter(
    (parte, indice) => indice !== rodarEm && !/^(go|java|node|npm|npx|curl)\s/.test(parte)
  );
  const titulo = (frases[0] || "").replace(/\.$/, "");
  const nota = frases.slice(1).join(" ").replace(/\s+/g, " ").trim();

  return {
    titulo: titulo && titulo.length <= 110 ? titulo : nomeLegivel(arquivo),
    nota: nota.length > 220 ? nota.slice(0, 217).trimEnd() + "…" : nota,
    rodar,
  };
}

/** Resolve a lista de arquivos de um grupo de exemplos do manifesto. */
function arquivosDoGrupo(grupo) {
  // Cada item pode ser só o caminho ou { arquivo, titulo, nota }.
  if (grupo.arquivos) {
    return grupo.arquivos.map((item) => {
      const ficha = typeof item === "string" ? { arquivo: item } : item;
      exigir(ficha.arquivo, "exemplos");
      return ficha;
    });
  }

  exigir(grupo.pasta, "exemplos");

  const achados = listarArquivos(grupo.pasta).filter((arquivo) => {
    const relativo = arquivo.slice(grupo.pasta.length);
    return grupo.filtro.test(relativo) && !(grupo.excluir && grupo.excluir.test(relativo));
  });

  if (achados.length === 0) throw new Error("Nenhum exemplo encontrado em " + grupo.pasta);
  return achados.map((arquivo) => ({ arquivo }));
}

function montarExemplos(topico) {
  return (topico.exemplos || []).reduce((lista, grupo) => {
    const trechos = arquivosDoGrupo(grupo).map((ficha) => {
      const arquivo = ficha.arquivo;
      const linhas = lerLinhas(arquivo);
      const descricao = descreverArquivo(arquivo, linhas, grupo.linguagem);

      return {
        titulo: ficha.titulo || descricao.titulo,
        nota: ficha.nota || descricao.nota,
        linguagem: grupo.linguagem,
        arquivo,
        referencia: "arquivo completo",
        tipo: "arquivo",
        rodar: descricao.rodar,
        codigo: aparar(linhas).join("\n"),
      };
    });

    return lista.concat(trechos);
  }, []);
}

// ---------------------------------------------------------------------------
// Textos de estudo (.md e .ipynb)
// ---------------------------------------------------------------------------

// Arquivos que abrem a lista do grupo, por serem a porta de entrada do assunto.
const PRIMEIROS = ["ESTUDO.md", "README.md", "resumo.md", "introducao.md", "OO.md", "aula0.md"];

// Os gráficos que o notebook guarda em base64 são gravados como .png de
// verdade em public/dados/conteudo/imagens/. Embutir o base64 no texto inflaria cada
// arquivo em vários MB; como arquivo, a imagem carrega só quando aparece.
const LIMITE_IMAGEM = 1024 * 1024;
const LIMITE_LINHAS_SAIDA = 30;

function prepararPastas() {
  fs.rmSync(PASTA_CONTEUDO, { recursive: true, force: true });
  fs.mkdirSync(PASTA_IMAGENS, { recursive: true });
}

/** Junta o `source` de uma célula, que o formato guarda como lista de linhas. */
const juntar = (fonte) => (Array.isArray(fonte) ? fonte.join("") : String(fonte || ""));

/** Corta uma saída longa, avisando quantas linhas ficaram de fora. */
function limitarSaida(texto) {
  const linhas = texto.replace(/\s+$/, "").split("\n");
  if (linhas.length <= LIMITE_LINHAS_SAIDA) return linhas.join("\n");

  return (
    linhas.slice(0, LIMITE_LINHAS_SAIDA).join("\n") +
    "\n… (+" +
    (linhas.length - LIMITE_LINHAS_SAIDA) +
    " linhas)"
  );
}

/**
 * Converte um notebook em markdown, para ele passar pelo mesmo caminho dos
 * resumos: célula de texto vira texto, célula de código vira bloco de código,
 * e a saída da execução (inclusive os gráficos) vem logo abaixo.
 */
function notebookParaMarkdown(caminho, apelido) {
  const notebook = JSON.parse(fs.readFileSync(completo(caminho), "utf8"));
  const partes = [];
  const imagens = {};
  let contador = 0;

  (notebook.cells || []).forEach((celula) => {
    const fonte = juntar(celula.source).replace(/\s+$/, "");

    if (celula.cell_type === "markdown") {
      // O Colab aceita `#Titulo` sem espaço; o markdown de verdade, não.
      if (fonte) partes.push(fonte.replace(/^( {0,3}#{1,6})([^#\s])/gm, "$1 $2"));
      return;
    }

    if (celula.cell_type !== "code") return;

    if (fonte) partes.push("```python\n" + fonte + "\n```");

    const saidas = [];
    const graficos = [];

    (celula.outputs || []).forEach((saida) => {
      if (saida.output_type === "stream") {
        saidas.push(juntar(saida.text));
        return;
      }

      if (saida.output_type === "error") {
        saidas.push((saida.traceback || []).join("\n").replace(/\u001b\[[0-9;]*m/g, ""));
        return;
      }

      const dados = saida.data || {};

      if (dados["image/png"]) {
        const bytes = Buffer.from(juntar(dados["image/png"]).replace(/\s/g, ""), "base64");

        if (bytes.length > LIMITE_IMAGEM) {
          graficos.push("![Gráfico grande demais para o site](#ausente)");
          return;
        }

        contador += 1;
        const nome = apelido + "-" + String(contador).padStart(2, "0") + ".png";
        fs.writeFileSync(path.join(PASTA_IMAGENS, nome), bytes);

        const referencia = "imagens/" + nome;
        imagens[referencia] = "dados/conteudo/" + referencia;
        graficos.push("![Gráfico gerado no notebook](" + referencia + ")");
        return;
      }

      if (dados["text/plain"]) saidas.push(juntar(dados["text/plain"]));
    });

    const texto = limitarSaida(saidas.join("\n"));
    if (texto.trim()) partes.push("```saida\n" + texto + "\n```");

    graficos.forEach((grafico) => partes.push(grafico));
  });

  return { markdown: partes.join("\n\n"), imagens };
}

/** Identificador curto e estável, usado nas URLs. */
function gerarApelido(texto) {
  return texto
    .replace(/\.(md|ipynb)$/i, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/** Tira a marcação de uma linha para poder usá-la como texto puro. */
function limpar(linha) {
  return linha
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/^>\s*/, "")
    .trim();
}

function nomeDoArquivo(caminho) {
  const base = path.basename(caminho).replace(/\.(md|ipynb)$/i, "");
  const nome = /^readme$/i.test(base) ? path.basename(path.dirname(caminho)) : base;
  return nome.replace(/[-_]+/g, " ").replace(/^\w/, (letra) => letra.toUpperCase());
}

/** Título do arquivo: o primeiro `# ` ou, na falta dele, o nome do arquivo. */
function tituloDe(linhas, caminho) {
  // Exige espaço depois do #: há arquivos com tabelas escritas com tabulação
  // (`#<TAB>Pergunta`) que não são título nenhum.
  let dentroDeCodigo = false;

  for (const linha of linhas) {
    if (/^\s*(```|~~~)/.test(linha)) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (dentroDeCodigo) continue;

    if (/^ {0,3}#{1,6} +\S/.test(linha)) {
      const titulo = limpar(linha.replace(/^ *#+ +/, "").replace(/\s*#+\s*$/, ""));
      if (titulo) return titulo;
    }
  }

  return nomeDoArquivo(caminho);
}

/** Primeira frase de conteúdo real, usada como chamada na listagem. */
function resumoDe(linhas) {
  let dentroDeCodigo = false;

  for (const linha of linhas) {
    if (/^\s*(```|~~~)/.test(linha)) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (dentroDeCodigo) continue;

    const conteudo = limpar(linha);
    if (!conteudo || /^\s*[#|>\-*=_<]/.test(linha) || /^\d+[.)]\s/.test(conteudo)) continue;

    // "macOS:" ou "Exemplo:" só anunciam o que vem depois; não servem de resumo.
    if (conteudo.length < 40 && /:$/.test(conteudo)) continue;

    return conteudo.length > 180 ? conteudo.slice(0, 177).trimEnd() + "…" : conteudo;
  }

  return "";
}

/**
 * Resolve as imagens citadas no texto. As que existem viram um caminho
 * relativo à pasta do site; as que não existem viram null, e a página de
 * leitura mostra um aviso no lugar de uma imagem quebrada.
 */
function mapearImagens(markdown, caminho) {
  const mapa = {};
  const pasta = path.posix.dirname(caminho);
  const regex = /!\[[^\]]*\]\(([^)\s]+)/g;
  let achado;

  while ((achado = regex.exec(markdown)) !== null) {
    const referencia = achado[1];

    if (/^(https?:|data:)/i.test(referencia)) {
      mapa[referencia] = referencia;
      continue;
    }

    const relativo = path.posix.join(pasta, decodeURI(referencia));
    mapa[referencia] = existe(relativo) ? ATE_A_RAIZ + encodeURI(relativo) : null;
  }

  return mapa;
}

/** Lê um .md ou um .ipynb e devolve tudo o que o site precisa saber sobre ele. */
function montarLeitura(caminho) {
  const notebook = /\.ipynb$/i.test(caminho);
  const apelido = gerarApelido(caminho);

  const convertido = notebook
    ? notebookParaMarkdown(caminho, apelido)
    : { markdown: lerTexto(caminho), imagens: null };

  const markdown = convertido.markdown;
  const linhas = markdown.split("\n");
  const palavras = markdown.split(/\s+/).filter(Boolean).length;

  return {
    apelido,
    caminho,
    formato: notebook ? "notebook" : "markdown",
    titulo: tituloDe(linhas, caminho),
    resumo: resumoDe(linhas),
    palavras,
    minutos: Math.max(1, Math.round(palavras / 200)),
    markdown,
    imagens: convertido.imagens || mapearImagens(markdown, caminho),
  };
}

// --- grupos dentro de uma trilha -------------------------------------------

const ROTULOS_DE_PASTA = {
  exercicios: "Exercícios",
  atividades: "Atividades",
  exemplos: "Exemplos",
  tarefa_final: "Tarefa final",
  docs: "Documentação",
  aula01: "Aula 1",
  aula02: "Aula 2",
  fundamentos: "Fundamentos",
  "estrutura-de-dados": "Estruturas de dados",
  "funcoes-e-modulos": "Funções e módulos",
  intermediario: "Intermediário",
  navegador: "No navegador",
  "do-script-ao-projeto": "Do script ao projeto",
  resumos: "Resumos",
  notebooks: "Notebooks",
  pandas: "pandas",
  numpy: "NumPy",
  "coletando-os-dados": "Coletando os dados",
  "analise-exploratoria": "Análise exploratória",
  "tratando-os-dados": "Tratando os dados",
  visualizacao: "Visualização",
  "transformando-dados-em-insights": "Transformando dados em insights",
};

// Ordem em que os grupos aparecem na página da trilha. O que não está aqui
// fica no meio, em ordem alfabética.
const PESO_DO_GRUPO = {
  "Visão geral": 0,
  "Capítulos": 1,
  "Aulas": 2,
  "Resumos": 3,
  // Trilhas divididas em pastas por nível (Python, SQL): do começo ao avançado.
  "Fundamentos": 10,
  "Estruturas de dados": 11,
  "Funções e módulos": 12,
  "Intermediário": 13,
  "No navegador": 14,
  "Do script ao projeto": 15,
  // Python para dados: as bibliotecas e depois as etapas de uma análise.
  "pandas": 20,
  "NumPy": 21,
  "Coletando os dados": 22,
  "Análise exploratória": 23,
  "Tratando os dados": 24,
  "Visualização": 25,
  "Transformando dados em insights": 26,
  "Exemplos": 80,
  "Exercícios": 81,
  "Desafios": 82,
  "Projetos": 83,
  "Questões e revisão": 90,
};

function rotuloDaPasta(pasta) {
  if (ROTULOS_DE_PASTA[pasta]) return ROTULOS_DE_PASTA[pasta];
  if (/projeto/i.test(pasta)) return "Projetos";
  if (/desafio/i.test(pasta)) return "Desafios";

  return pasta
    .replace(/^python_/, "")
    .replace(/[-_]+/g, " ")
    .replace(/^\w/, (letra) => letra.toUpperCase());
}

/** Decide em que grupo da trilha um texto aparece. */
function grupoDe(caminho, regra) {
  const [prefixo, , grupoFixo] = regra;
  if (grupoFixo) return grupoFixo;

  const resto = prefixo.endsWith("/") ? caminho.slice(prefixo.length) : path.posix.basename(caminho);
  const partes = resto.split("/");
  const arquivo = partes[partes.length - 1];

  if (partes.length > 1) return rotuloDaPasta(partes[0]);
  if (/^readme\.md$/i.test(arquivo)) return "Visão geral";
  if (/^\d{2}-/.test(arquivo)) return "Capítulos";
  if (/^aula[\d_-]/i.test(arquivo)) return "Aulas";
  if (/exercicio/i.test(arquivo)) return "Exercícios";
  if (/desafio/i.test(arquivo)) return "Desafios";
  if (/quiz|quest|gabarito|revisao/i.test(arquivo)) return "Questões e revisão";
  return "Resumos";
}

// Uma regra do manifesto pode fixar a posição do seu grupo com um quarto item
// (ex.: os projetos de uma trilha na ordem em que devem ser estudados).
const PESO_DA_REGRA = manifesto.regras.reduce((pesos, [, , grupo, peso]) => {
  if (grupo && peso !== undefined) pesos[grupo] = peso;
  return pesos;
}, {});

function compararLeituras(a, b) {
  const pesoGrupo = (leitura) => {
    if (PESO_DA_REGRA[leitura.grupo] !== undefined) return PESO_DA_REGRA[leitura.grupo];
    return PESO_DO_GRUPO[leitura.grupo] === undefined ? 50 : PESO_DO_GRUPO[leitura.grupo];
  };
  const pesoArquivo = (leitura) => (PRIMEIROS.indexOf(path.basename(leitura.caminho)) === -1 ? 1 : 0);

  const porGrupo = pesoGrupo(a) - pesoGrupo(b) || ordemNatural(a.grupo, b.grupo);
  if (porGrupo) return porGrupo;

  // Textos de projetos prontos ficam juntos, projeto por projeto: primeiro o
  // guia (ESTUDO.md), depois o README do projeto, os das subpastas e o resto.
  const projetoA = projetoPronto(a.caminho);
  const projetoB = projetoPronto(b.caminho);
  if (projetoA && projetoB) {
    return (
      ordemNatural(projetoA, projetoB) ||
      pesoNoProjeto(a.caminho) - pesoNoProjeto(b.caminho) ||
      ordemNatural(a.caminho, b.caminho)
    );
  }

  return pesoArquivo(a) - pesoArquivo(b) || ordemNatural(a.caminho, b.caminho);
}

function projetoPronto(caminho) {
  const achado = caminho.match(/^projetos\/prontos\/[^/]+\//);
  return achado ? achado[0] : null;
}

function pesoNoProjeto(caminho) {
  const indice = PRIMEIROS.indexOf(path.basename(caminho));
  return indice === -1 ? 1000 : indice * 10 + caminho.split("/").length;
}

/** Lê todos os textos do repositório e distribui entre as trilhas. */
function distribuirLeituras() {
  const porTopico = {};
  const semTrilha = [];

  listarArquivos("")
    .filter((caminho) => /\.(md|ipynb)$/i.test(caminho))
    .filter((caminho) => !manifesto.ignorarArquivos.some((padrao) => padrao.test(caminho)))
    .forEach((caminho) => {
      const regra = manifesto.regras.find((par) => caminho.indexOf(par[0]) === 0);

      if (!regra) {
        semTrilha.push(caminho);
        return;
      }

      const leitura = montarLeitura(caminho);
      leitura.topico = regra[1];
      leitura.grupo = grupoDe(caminho, regra);

      (porTopico[regra[1]] = porTopico[regra[1]] || []).push(leitura);
    });

  Object.keys(porTopico).forEach((id) => porTopico[id].sort(compararLeituras));

  return { porTopico, semTrilha };
}

// --- links entre textos -----------------------------------------------------

const noGitHub = (relativo, pasta) =>
  manifesto.perfil.repositorio +
  (pasta ? "/tree/" : "/blob/") +
  manifesto.perfil.ramo +
  "/" +
  encodeURI(relativo.replace(/\/$/, ""));

/**
 * Os resumos apontam uns para os outros com caminhos de arquivo
 * (`[capítulo 4](04-signals.md)`). Dentro do site esses links precisam abrir a
 * página de leitura correspondente; o que não é texto de estudo (código,
 * pastas) abre no GitHub; o que não existe vira texto simples.
 */
function mapearLinks(leitura, apelidoPorCaminho) {
  const mapa = {};
  const pasta = path.posix.dirname(leitura.caminho);
  const regex = /(^|[^!])\[[^\]]*\]\(([^)\s]+)[^)]*\)/g;
  let achado;

  while ((achado = regex.exec(leitura.markdown)) !== null) {
    const original = achado[2];
    if (/^(https?:|mailto:|tel:|#)/i.test(original) || mapa[original] !== undefined) continue;

    const [semAncora, ancora] = original.split("#");
    let alvo;

    try {
      alvo = path.posix.normalize(path.posix.join(pasta, decodeURI(semAncora)));
    } catch (erro) {
      mapa[original] = null;
      continue;
    }

    const sufixo = ancora ? "#" + ancora : "";
    const comoLeitura = apelidoPorCaminho[alvo] || apelidoPorCaminho[alvo.replace(/\/$/, "") + "/README.md"];

    if (comoLeitura) {
      // Relativo ao <base href>: o Caderno Tech intercepta o clique e navega pelo router.
      mapa[original] = "leitura/" + comoLeitura + sufixo;
    } else if (!alvo.startsWith("..") && existe(alvo)) {
      mapa[original] = noGitHub(alvo, ehPasta(alvo));
    } else {
      mapa[original] = null;
    }
  }

  return mapa;
}

/**
 * Cada texto vira um arquivo .json próprio em public/dados/conteudo/. A página
 * de leitura carrega só o que for pedido — assim abrir o site não custa vários
 * MB de markdown.
 */
function gravarConteudos(leituras, apelidoPorCaminho) {
  leituras.forEach((leitura) => {
    const corpo = {
      caminho: leitura.caminho,
      titulo: leitura.titulo,
      markdown: leitura.markdown,
      imagens: leitura.imagens,
      links: mapearLinks(leitura, apelidoPorCaminho),
    };

    fs.writeFileSync(path.join(PASTA_CONTEUDO, leitura.apelido + ".json"), JSON.stringify(corpo), "utf8");
  });
}

// ---------------------------------------------------------------------------
// Quiz: perguntas de múltipla escolha que já existem nos resumos
// ---------------------------------------------------------------------------

/**
 * Procura, nos textos, perguntas escritas assim:
 *
 *     ## 3. Pergunta?
 *     - [ ] alternativa
 *     - [x] **alternativa certa**
 *     **Explicação:** ...
 */
function extrairQuiz(leitura) {
  const linhas = leitura.markdown.split("\n");
  const perguntas = [];
  let atual = null;

  const fechar = () => {
    if (atual && atual.opcoes.length >= 2 && atual.corretas.length === 1) {
      perguntas.push({
        pergunta: atual.pergunta,
        opcoes: atual.opcoes,
        correta: atual.corretas[0],
        explicacao: atual.explicacao,
        leitura: leitura.apelido,
        topico: leitura.topico,
      });
    }
    atual = null;
  };

  linhas.forEach((linha) => {
    const titulo = linha.match(/^ {0,3}#{2,3} +(?:\d+[.)]\s*)?(.*)$/);
    if (titulo) {
      fechar();
      atual = { pergunta: limpar(titulo[1]), opcoes: [], corretas: [], explicacao: "" };
      return;
    }
    if (!atual) return;

    const opcao = linha.match(/^\s*[-*] \[( |x|X)\] (.*)$/);
    if (opcao) {
      if (opcao[1] !== " ") atual.corretas.push(atual.opcoes.length);
      atual.opcoes.push(limpar(opcao[2]));
      return;
    }

    const explicacao = linha.match(/^\*\*Explicação:?\*\*:?\s*(.*)$/);
    if (explicacao) atual.explicacao = limpar(explicacao[1]);
  });

  fechar();
  return perguntas;
}

// ---------------------------------------------------------------------------
// Laboratório: blocos de JavaScript dos resumos que rodam sozinhos
// ---------------------------------------------------------------------------

// Código assíncrono também fica de fora: o resultado só chegaria depois de o
// gerador já ter decidido se o bloco imprime alguma coisa.
const PRECISA_DE_AMBIENTE =
  /\b(require|import|export|fetch|document|window|prompt|alert|confirm|setTimeout|setInterval|process|localStorage|module|async|await|Promise)\b/;

/** Executa o código isolado e devolve o que ele imprimiu (ou null se não rodou). */
function rodarSozinho(codigo) {
  if (PRECISA_DE_AMBIENTE.test(codigo)) return null;

  const saidas = [];
  const registrar = (...partes) => saidas.push(partes.map(String).join(" "));
  const consoleFalso = {
    log: registrar,
    info: registrar,
    warn: registrar,
    error: registrar,
    debug: registrar,
    table: registrar,
    dir: registrar,
  };

  try {
    vm.runInNewContext(codigo, { console: consoleFalso }, { timeout: 250 });
  } catch (erro) {
    return null;
  }

  return saidas.length > 0 ? saidas : null;
}

function extrairLaboratorio(leituras) {
  const exemplos = [];
  const vistos = {};

  leituras
    .filter((leitura) => leitura.formato === "markdown")
    .forEach((leitura) => {
      blocosDoMarkdown(leitura.markdown).forEach((bloco) => {
        if (LINGUAGENS[bloco.marcado] !== "javascript") return;

        const linhas = bloco.codigo.split("\n").length;
        if (linhas < 4 || linhas > 70 || vistos[bloco.codigo]) return;
        if (!rodarSozinho(bloco.codigo)) return;

        vistos[bloco.codigo] = true;

        // "Aula 1.4 - Variáveis" + "2. Variáveis mutáveis (let)" → um nome só.
        const secao = bloco.titulo.replace(/^Aula [\d.]+\s*-\s*/i, "").replace(/^\d+[.)]\s*/, "");
        const parte = bloco.subtitulo.replace(/^\d+[.)]\s*/, "");
        const generica = !parte || /^(try it out|exemplo)$/i.test(parte);

        exemplos.push({
          id: "lab-" + (exemplos.length + 1),
          titulo: generica ? secao || leitura.titulo : parte,
          secao: generica ? (parte ? "Experimente" : "") : secao,
          leitura: leitura.apelido,
          origem: leitura.titulo,
          codigo: bloco.codigo,
        });
      });
    });

  return exemplos;
}

// ---------------------------------------------------------------------------
// Geração
// ---------------------------------------------------------------------------

/** Grava um JSON em public/dados/. Gerado: não edite à mão. */
function gravarJson(arquivo, conteudo) {
  fs.writeFileSync(path.join(PASTA_DADOS, arquivo), JSON.stringify(conteudo, null, 1) + "\n", "utf8");
}

function gerar() {
  prepararPastas();

  // 1. Textos de estudo ------------------------------------------------------
  const { porTopico, semTrilha } = distribuirLeituras();
  const todasAsLeituras = Object.keys(porTopico).reduce((lista, id) => lista.concat(porTopico[id]), []);

  const apelidoPorCaminho = {};
  todasAsLeituras.forEach((leitura) => {
    if (Object.values(apelidoPorCaminho).indexOf(leitura.apelido) !== -1) {
      throw new Error("Dois textos geraram o mesmo apelido: " + leitura.apelido);
    }
    apelidoPorCaminho[leitura.caminho] = leitura.apelido;
  });

  gravarConteudos(todasAsLeituras, apelidoPorCaminho);

  Object.keys(porTopico).forEach((id) => {
    if (!manifesto.topicos.some((topico) => topico.id === id)) {
      throw new Error("A regra aponta para uma trilha que não existe: " + id);
    }
  });

  /**
   * Acha o texto que explica um projeto: o guia de estudo (ESTUDO.md), se
   * houver; senão o README; senão o primeiro .md que mora na pasta.
   */
  function leituraDoProjeto(caminho) {
    if (apelidoPorCaminho[caminho]) return apelidoPorCaminho[caminho];
    if (!ehPasta(caminho)) return null;

    const pasta = caminho.replace(/\/$/, "");
    for (const nome of ["ESTUDO.md", "README.md"]) {
      if (apelidoPorCaminho[pasta + "/" + nome]) return apelidoPorCaminho[pasta + "/" + nome];
    }

    const direto = Object.keys(apelidoPorCaminho)
      .filter((arquivo) => path.posix.dirname(arquivo) === pasta)
      .sort(ordemNatural);

    return direto.length > 0 ? apelidoPorCaminho[direto[0]] : null;
  }

  // 2. Trilhas e trechos de código ------------------------------------------
  const trechos = [];
  const codigos = {};
  const idsDeDemo = manifesto.demos.map((demo) => demo.id);

  const topicos = manifesto.topicos.map((topico, indice) => {
    const usados = {};

    const doTopico = topico.trechos
      .map(montarTrecho)
      .concat(
        (topico.trechosDeArquivos || []).reduce((lista, fonte) => {
          exigir(fonte.arquivo, "trechosDeArquivos de " + topico.id);
          return lista.concat(trechosDoMarkdown(fonte.arquivo, fonte));
        }, [])
      )
      .concat(montarExemplos(topico));

    doTopico.forEach((trecho) => {
      const base = topico.id + "--" + gerarApelido(trecho.titulo).slice(0, 60);
      let id = base;
      for (let n = 2; usados[id]; n++) id = base + "-" + n;
      usados[id] = true;

      const { codigo, ...ficha } = trecho;
      codigos[id] = codigo;

      trechos.push({
        id,
        topico: topico.id,
        ...ficha,
        linhas: codigo.split("\n").length,
        executavel: trecho.linguagem === "javascript" && Boolean(rodarSozinho(codigo)),
      });
    });

    const projetos = topico.projetos.map((projeto) => {
      exigir(projeto.caminho, "projeto “" + projeto.nome + "”");
      if (projeto.demo && idsDeDemo.indexOf(projeto.demo) === -1) {
        throw new Error("O projeto “" + projeto.nome + "” aponta para uma demo que não existe: " + projeto.demo);
      }

      return {
        ...projeto,
        leitura: leituraDoProjeto(projeto.caminho),
        github: noGitHub(projeto.caminho, ehPasta(projeto.caminho)),
      };
    });

    const materiais = (porTopico[topico.id] || []).map(
      ({ markdown, imagens, topico: _topico, ...ficha }) => ficha
    );

    const { trechos: _t, trechosDeArquivos: _ta, exemplos: _e, ...base } = topico;

    return {
      ...base,
      numero: String(indice + 1).padStart(2, "0"),
      projetos,
      materiais,
      minutos: materiais.reduce((soma, material) => soma + material.minutos, 0),
      totalTrechos: doTopico.length,
    };
  });

  // 3. Linguagens ------------------------------------------------------------
  const linguagens = manifesto.linguagens.map((linguagem) => {
    const dela = trechos.filter((trecho) => trecho.linguagem === linguagem.id);
    if (dela.length === 0) throw new Error("Nenhum trecho na linguagem " + linguagem.id);

    linguagem.topicos.forEach((id) => {
      if (!topicos.some((topico) => topico.id === id)) {
        throw new Error("Linguagem " + linguagem.id + " cita uma trilha que não existe: " + id);
      }
    });

    const amostra = dela.find((trecho) => trecho.destaque) || dela.find((trecho) => trecho.linhas <= 30) || dela[0];

    return { ...linguagem, total: dela.length, amostra: amostra.id };
  });

  // 4. Playground ------------------------------------------------------------
  const demos = manifesto.demos.map((demo) => {
    exigir(demo.caminho, "demo “" + demo.titulo + "”");

    let leitura = null;
    if (demo.leitura) {
      leitura = apelidoPorCaminho[demo.leitura];
      if (!leitura) throw new Error("A demo “" + demo.titulo + "” cita um texto que não existe: " + demo.leitura);
    }

    return {
      ...demo,
      leitura,
      url: ATE_A_RAIZ + encodeURI(demo.caminho),
      github: noGitHub(path.posix.dirname(demo.caminho), true),
    };
  });

  // 5. Quiz e laboratório ----------------------------------------------------
  const quiz = todasAsLeituras.reduce((lista, leitura) => lista.concat(extrairQuiz(leitura)), []);
  const laboratorio = extrairLaboratorio(porTopico.javascript || []);

  // A página inicial e a de linguagens mostram poucos trechos: o código deles
  // vai junto no índice, para essas páginas não precisarem de codigos.json.
  const vitrine = {};
  trechos
    .filter((trecho) => trecho.destaque)
    .map((trecho) => trecho.id)
    .concat(linguagens.map((linguagem) => linguagem.amostra))
    .forEach((id) => {
      vitrine[id] = codigos[id];
    });

  // 6. Gravação --------------------------------------------------------------
  gravarJson("indice.json", {
      geradoEm: new Date().toISOString().slice(0, 10),
      perfil: manifesto.perfil,
      areas: manifesto.areas,
      topicos,
      trechos,
      vitrine,
      linguagens,
      categoriasDeLinguagem: manifesto.categoriasDeLinguagem,
      demos,
      categoriasDeDemo: manifesto.categoriasDeDemo,
      publicados: manifesto.publicados,
      repositorios: manifesto.repositorios,
      quiz,
  });

  gravarJson("codigos.json", { codigos, laboratorio });

  // 7. Relatório -------------------------------------------------------------
  if (semTrilha.length > 0) {
    console.log("Sem trilha (nenhuma regra casou):\n  " + semTrilha.join("\n  ") + "\n");
  }

  console.log(
    [
      topicos.length + " trilhas",
      todasAsLeituras.length + " textos",
      trechos.length + " trechos de código",
      topicos.reduce((soma, topico) => soma + topico.projetos.length, 0) + " projetos",
      demos.length + " demos",
      quiz.length + " perguntas de quiz",
      laboratorio.length + " exemplos de laboratório",
    ].join(" · ")
  );

  if (process.argv.indexOf("--conferir") !== -1) {
    console.log("\nTrechos escolhidos à mão (primeira e última linha de cada um):");
    trechos
      .filter((trecho) => trecho.tipo === "trecho" && trecho.topico !== "algoritmos")
      .forEach((trecho) => {
        const linhas = codigos[trecho.id].split("\n");
        console.log(
          "\n• " + trecho.id + "  [" + trecho.arquivo + ", " + trecho.referencia + "]\n    " +
            linhas[0] + "\n    " + linhas[linhas.length - 1]
        );
      });
  }
}

gerar();
