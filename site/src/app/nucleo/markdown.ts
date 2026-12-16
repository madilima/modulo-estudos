/**
 * markdown.ts — conversor de markdown para HTML, escrito à mão.
 *
 * Cobre o que os resumos do repositório realmente usam: títulos, listas
 * (aninhadas, com código e com caixas de marcar), tabelas, citações e avisos,
 * linhas divisórias, blocos de código com realce, gabaritos escondidos em
 * <details> e a formatação de dentro da linha.
 *
 * A conversão é recursiva: o conteúdo de uma citação, de um item de lista ou
 * de um <details> passa pelo mesmo analisador de blocos do documento.
 *
 *     converter(texto, { imagens, links }) → { html, indice, codigos }
 *
 * `indice` alimenta o sumário lateral e `codigos` guarda o texto cru de cada
 * bloco de código (para os botões de copiar e rodar).
 */
import * as Realce from './realce';

export interface EntradaIndice {
  nivel: number;
  texto: string;
  apelido: string;
}

export interface BlocoDeCodigo {
  codigo: string;
  linguagem: string;
}

interface Contexto {
  imagens: Record<string, string | null>;
  links: Record<string, string | null>;
  indice: EntradaIndice[];
  usados: Record<string, boolean>;
  codigos: BlocoDeCodigo[];
}

export interface Convertido {
  html: string;
  indice: EntradaIndice[];
  codigos: BlocoDeCodigo[];
}

function escapar(valor: unknown): string {
  return String(valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Transforma um título em identificador para o link do sumário. */
function apelidar(texto: string, usados: Record<string, boolean>): string {
  const base =
    texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "secao";

  let apelido = base;
  for (let contador = 2; usados[apelido]; contador++) apelido = base + "-" + contador;

  usados[apelido] = true;
  return apelido;
}

// -------------------------------------------------------------------------
// Dentro da linha
// -------------------------------------------------------------------------

// Marcas que guardam pedaços já prontos enquanto o resto da linha é
// formatado. Precisam ser caracteres que jamais aparecem no texto original.
const RESERVA = "\u0000";
const QUEBRA = "\u0001";

// HTML que os resumos usam de verdade e que é seguro deixar passar.
const TAGS_PERMITIDAS = /&lt;(\/?)(b|strong|i|em|u|s|del|mark|kbd|sub|sup|small)&gt;/gi;

export function inline(texto: string, contexto?: Partial<Contexto>): string {
  const ctx: Partial<Contexto> = contexto || {};
  const guardados: string[] = [];
  const guardar = (html: string) => RESERVA + (guardados.push(html) - 1) + RESERVA;

  // O código entre crases sai da frente primeiro e só volta no fim. Fatiar a
  // linha seria mais simples, mas quebraria casos como **`read_csv()`**: os
  // asteriscos cairiam em pedaços diferentes e nunca formariam um negrito.
  let saida = String(texto).replace(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g, (_todo: string, _cerca: string, miolo: string) =>
    guardar('<code translate="no">' + escapar(miolo.replace(/^ (.+) $/, "$1")) + "</code>")
  );

  saida = escapar(saida);

  // Imagens antes dos links: a sintaxe delas é a mesma, com ! na frente.
  saida = saida.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, (_todo: string, alt: string, origem: string) => {
    const chave = origem.replace(/&amp;/g, "&");
    const imagens = ctx.imagens || {};
    const resolvida = Object.prototype.hasOwnProperty.call(imagens, chave) ? imagens[chave] : chave;

    if (!resolvida || resolvida === "#ausente") {
      return guardar('<span class="imagem-ausente">Imagem não versionada: ' + (alt || origem) + "</span>");
    }

    return guardar('<img src="' + escapar(resolvida) + '" alt="' + alt + '" loading="lazy">');
  });

  saida = saida.replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, (_todo: string, rotulo: string, destino: string) => {
    const chave = destino.replace(/&amp;/g, "&");
    const links = ctx.links || {};
    const mapeado = Object.prototype.hasOwnProperty.call(links, chave);

    // Link para um arquivo que não existe no repositório: fica só o texto.
    if (mapeado && links[chave] === null) return rotulo;

    const href = (mapeado ? links[chave] : chave) as string;
    const externo = /^https?:/i.test(href);

    return (
      guardar('<a href="' + escapar(href) + '"' + (externo ? ' target="_blank" rel="noopener"' : "") + ">") +
      rotulo +
      guardar("</a>")
    );
  });

  // Endereços soltos no texto e <https://...>.
  saida = saida.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, (_todo: string, url: string) =>
    guardar('<a href="' + url + '" target="_blank" rel="noopener">' + url + "</a>")
  );
  saida = saida.replace(/(^|[\s(])(https?:\/\/[^\s<]*[^\s<.,;:!?)\]*_])/g, (_todo: string, antes: string, url: string) =>
    antes + guardar('<a href="' + url + '" target="_blank" rel="noopener">' + url + "</a>")
  );

  saida = saida
    // O grupo opcional é preguiçoso (??) para que **C**reate, **R**ead vire
    // dois negritos curtos, e não um só indo do primeiro ao último asterisco.
    .replace(/\*\*\*([^\s*](?:.*?[^\s*])??)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*([^\s*](?:.*?[^\s])??)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w*])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/(^|[^\w_])__([^\s_](?:.*?[^\s_])?)__(?!\w)/g, "$1<strong>$2</strong>")
    .replace(/(^|[^\w_])_([^\s_](?:[^_\n]*[^\s_])?)_(?!\w)/g, "$1<em>$2</em>")
    .replace(/~~([^~]+)~~/g, "<del>$1</del>")
    .replace(TAGS_PERMITIDAS, "<$1$2>")
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>")
    .split(QUEBRA)
    .join("<br>");

  // As marcas podem estar aninhadas (um link com código dentro), então a
  // troca repete até não sobrar nenhuma.
  const marca = new RegExp(RESERVA + "(\\d+)" + RESERVA, "g");
  while (marca.test(saida)) {
    saida = saida.replace(marca, (_todo: string, indice: string) => guardados[Number(indice)]);
  }

  return saida;
}

// -------------------------------------------------------------------------
// Reconhecimento de blocos
// -------------------------------------------------------------------------

const CERCA = /^(\s*)(`{3,}|~{3,})\s*([^`]*)$/;
const TITULO = /^ {0,3}(#{1,6}) +(.*)$/;
const DIVISORIA = /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/;
const ITEM = /^(\s*)([-*+]|\d{1,4}[.)])( +|\t)(.*)$/;
const CITACAO = /^\s{0,3}>/;
const DETALHES = /^\s*<details/i;
const SEPARADOR_DE_TABELA = /^\s*\|?\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)*\|?\s*$/;

const recuoDe = (linha: string): number => (linha.match(/^\s*/) as RegExpMatchArray)[0].replace(/\t/g, "    ").length;

/** "1. ```go": o item já abre um bloco de código na própria linha do marcador. */
function cercaDoItem(linha: string): string | null {
  const item = linha.match(ITEM);
  const cerca = item && item[4].match(/^(`{3,}|~{3,})/);
  return cerca ? cerca[1][0] : null;
}

/**
 * Acompanha se estamos dentro de um bloco de código enquanto as linhas de uma
 * lista ou de um <details> são colhidas. Recebe o estado atual (o caractere
 * da cerca aberta, ou null) e devolve o estado depois desta linha.
 */
function seguirCerca(linha: string, aberta: string | null): string | null {
  const cerca = linha.match(CERCA);
  if (aberta) return cerca && cerca[2][0] === aberta && cerca[3].trim() === "" ? null : aberta;
  return cerca ? cerca[2][0] : cercaDoItem(linha);
}

function comecaTabela(linhas: string[], i: number): boolean {
  return (
    linhas[i].indexOf("|") !== -1 &&
    i + 1 < linhas.length &&
    linhas[i + 1].indexOf("-") !== -1 &&
    SEPARADOR_DE_TABELA.test(linhas[i + 1])
  );
}

/** Uma linha que abre um bloco novo interrompe o parágrafo que vinha antes. */
function abreBloco(linhas: string[], i: number): boolean {
  const linha = linhas[i];
  const item = linha.match(ITEM);

  return (
    CERCA.test(linha) ||
    TITULO.test(linha) ||
    DIVISORIA.test(linha) ||
    CITACAO.test(linha) ||
    DETALHES.test(linha) ||
    comecaTabela(linhas, i) ||
    // Só marcador ou "1." interrompem um parágrafo: "2019. Foi o ano…" não.
    Boolean(item && (!/\d/.test(item[2]) || /^1[.)]$/.test(item[2])))
  );
}

// --- código ----------------------------------------------------------------

function montarCodigo(codigo: string, informado: string, ctx: Contexto): string {
  const nome = informado.split(/\s/)[0].toLowerCase();
  const linguagem = Realce.linguagem(nome);
  const indice = ctx.codigos.push({ codigo: codigo, linguagem: linguagem }) - 1;

  if (linguagem === "saida") {
    return (
      '<div class="saida"><span class="saida__rotulo">Saída</span><pre translate="no">' + escapar(codigo) + "</pre></div>"
    );
  }

  return (
    '<figure class="janela janela--leitura" data-codigo="' + indice + '">' +
    '<figcaption class="janela__barra">' +
    '<span class="janela__titulo" translate="no">' + escapar(Realce.rotulo(nome)) + "</span>" +
    '<span class="janela__acoes">' +
    (linguagem === "javascript"
      ? '<button type="button" class="janela__botao" data-acao="rodar">Rodar</button>'
      : "") +
    '<button type="button" class="janela__botao" data-acao="copiar">Copiar</button>' +
    "</span></figcaption>" +
    Realce.bloco(codigo, linguagem) +
    "</figure>"
  );
}

// --- tabelas -----------------------------------------------------------------

/** Separa as células respeitando `código | com barra` e barras escapadas. */
function celulas(linha: string): string[] {
  const partes: string[] = [];
  let atual = "";
  let crases = 0;

  const texto = linha.trim().replace(/^\|/, "").replace(/\|\s*$/, "");

  for (let i = 0; i < texto.length; i++) {
    const letra = texto[i];

    if (letra === "\\" && texto[i + 1] === "|") {
      atual += "|";
      i += 1;
    } else if (letra === "`") {
      crases += 1;
      atual += letra;
    } else if (letra === "|" && crases % 2 === 0) {
      partes.push(atual.trim());
      atual = "";
    } else {
      atual += letra;
    }
  }

  partes.push(atual.trim());
  return partes;
}

function montarTabela(linhas: string[], ctx: Contexto): string {
  const alinhamentos = celulas(linhas[1]).map((marca) =>
    /^:-+:$/.test(marca) ? "center" : /-+:$/.test(marca) ? "right" : ""
  );
  const atributo = (indice: number) => (alinhamentos[indice] ? ' style="text-align:' + alinhamentos[indice] + '"' : "");

  const cabecalho = celulas(linhas[0])
    .map((celula, indice) => "<th" + atributo(indice) + ">" + inline(celula, ctx) + "</th>")
    .join("");

  const corpo = linhas
    .slice(2)
    .map(
      (linha) =>
        "<tr>" +
        celulas(linha)
          .map((celula, indice) => "<td" + atributo(indice) + ">" + inline(celula, ctx) + "</td>")
          .join("") +
        "</tr>"
    )
    .join("");

  return (
    '<div class="tabela-rolagem"><table><thead><tr>' + cabecalho + "</tr></thead><tbody>" + corpo + "</tbody></table></div>"
  );
}

// --- citações e avisos -------------------------------------------------------

// O primeiro símbolo ou a primeira palavra em negrito define o tipo do aviso.
const AVISOS: [string, RegExp][] = [
  ["dica", /^(?:💡|🇧🇷|✨|\*\*(?:🇧🇷 )?(?:Dica|Lembre|Regra prática)[^*]*\*\*)/i],
  ["cuidado", /^(?:⚠️|⚠|❗|🚨|\*\*(?:Atenção|Cuidado|Importante)[^*]*\*\*)/i],
  ["certo", /^✅/],
  ["errado", /^❌/],
  ["nota", /^(?:📌|📄|📝|ℹ️|🔎|\*\*(?:Observação|Nota|Módulo|Resposta direta)[^*]*\*\*)/i],
];

function montarCitacao(linhas: string[], ctx: Contexto): string {
  const primeira = (linhas.find((linha) => linha.trim() !== "") || "").trim();
  const aviso = AVISOS.find((par) => par[1].test(primeira));

  return (
    '<blockquote class="aviso' + (aviso ? " aviso--" + aviso[0] : "") + '">' + blocos(linhas, ctx) + "</blockquote>"
  );
}

// --- <details> -----------------------------------------------------------------

function montarDetalhes(linhas: string[], ctx: Contexto): string {
  let texto = linhas.join("\n");
  const aberto = /^\s*<details[^>]*\bopen\b/i.test(texto);

  texto = texto.replace(/^\s*<details[^>]*>/i, "").replace(/<\/details>\s*$/i, "");

  let resumo = "Ver mais";
  texto = texto.replace(/^\s*<summary>([\s\S]*?)<\/summary>/i, (_todo: string, miolo: string) => {
    resumo = miolo.trim();
    return "";
  });

  return (
    '<details class="detalhes"' + (aberto ? " open" : "") + ">" +
    "<summary>" + inline(resumo, ctx) + "</summary>" +
    '<div class="detalhes__corpo">' + blocos(texto.split("\n"), ctx) + "</div></details>"
  );
}

// --- listas ----------------------------------------------------------------------

function montarLista(linhas: string[], ctx: Contexto): string {
  const base = recuoDe(linhas[0]);
  const primeiro = linhas[0].match(ITEM) as RegExpMatchArray;
  const ordenada = /\d/.test(primeiro[2]);
  const inicio = ordenada ? parseInt(primeiro[2], 10) : 1;

  const itens: { recuo: number; linhas: string[] }[] = [];
  let emCodigo: string | null = null;
  let solta = false;

  linhas.forEach((linha, indice) => {
    const dentroDeCodigo = emCodigo;
    emCodigo = seguirCerca(linha, emCodigo);

    const achado = dentroDeCodigo ? null : linha.match(ITEM);

    if (achado && recuoDe(linha) === base) {
      // Linha em branco entre dois itens: a lista é "solta" (itens em <p>).
      if (indice > 0 && linhas[indice - 1].trim() === "") solta = true;

      itens.push({
        recuo: base + achado[2].length + Math.min(achado[3].replace(/\t/g, "    ").length, 4),
        linhas: [achado[4]],
      });
      return;
    }

    itens[itens.length - 1].linhas.push(linha);
  });

  const html = itens
    .map((item) => {
      // Tira do começo de cada linha o recuo que pertence ao item.
      const conteudo = item.linhas.map((linha, indice) => {
        if (indice === 0) return linha;
        let resto = linha;
        let tirados = 0;
        while (tirados < item.recuo && /^[ \t]/.test(resto)) {
          tirados += resto[0] === "\t" ? 4 : 1;
          resto = resto.slice(1);
        }
        return resto;
      });

      while (conteudo.length && conteudo[conteudo.length - 1].trim() === "") conteudo.pop();

      let marcado: boolean | null = null;
      const caixa = conteudo[0].match(/^\[( |x|X)\]\s+(.*)$/);
      if (caixa) {
        marcado = caixa[1] !== " ";
        conteudo[0] = caixa[2];
      }

      let corpo = blocos(conteudo, ctx);

      // Lista "justa": o texto do item não ganha <p> em volta.
      if (!solta) corpo = corpo.replace(/^<p>([\s\S]*?)<\/p>/, "$1");

      if (marcado === null) return "<li>" + corpo + "</li>";

      return (
        '<li class="tarefa' + (marcado ? " tarefa--feita" : "") + '">' +
        '<span class="tarefa__caixa" aria-hidden="true"></span>' +
        '<span class="tarefa__texto">' + corpo + "</span></li>"
      );
    })
    .join("");

  const etiqueta = ordenada ? "ol" : "ul";
  const temTarefa = html.indexOf('class="tarefa') !== -1;

  return (
    "<" + etiqueta +
    (ordenada && inicio !== 1 ? ' start="' + inicio + '"' : "") +
    (temTarefa ? ' class="lista-tarefas"' : "") +
    ">" + html + "</" + etiqueta + ">"
  );
}

/** Junta as linhas que pertencem à lista que começa em `i`. */
function colherLista(linhas: string[], i: number): { colhidas: string[]; proximo: number } {
  const base = recuoDe(linhas[i]);
  const colhidas: string[] = [];
  let emCodigo: string | null = null;

  while (i < linhas.length) {
    const linha = linhas[i];

    if (emCodigo) {
      emCodigo = seguirCerca(linha, emCodigo);
      colhidas.push(linha);
      i += 1;
      continue;
    }

    if (linha.trim() === "") {
      // A linha em branco só continua a lista se o que vem depois ainda for dela.
      let proxima = i + 1;
      while (proxima < linhas.length && linhas[proxima].trim() === "") proxima += 1;
      if (proxima >= linhas.length) break;

      const recuo = recuoDe(linhas[proxima]);
      const outroItem = ITEM.test(linhas[proxima]) && recuo === base;
      if (!(recuo > base || outroItem)) break;

      colhidas.push(linha);
      i += 1;
      continue;
    }

    const recuo = recuoDe(linha);
    const ehItem = ITEM.test(linha);

    if (recuo > base || (ehItem && recuo === base)) {
      emCodigo = seguirCerca(linha, null);
    } else if (colhidas.length === 0 || abreBloco(linhas, i) || linhas[i - 1].trim() === "") {
      // Recuo menor e não é continuação "preguiçosa" de um parágrafo do item.
      break;
    }

    colhidas.push(linha);
    i += 1;
  }

  return { colhidas: colhidas, proximo: i };
}

// -------------------------------------------------------------------------
// Analisador de blocos
// -------------------------------------------------------------------------

function blocos(linhas: string[], ctx: Contexto): string {
  const saida: string[] = [];
  let i = 0;

  while (i < linhas.length) {
    const linha = linhas[i];

    if (linha.trim() === "") {
      i += 1;
      continue;
    }

    // --- bloco de código ---------------------------------------------------
    const cerca = linha.match(CERCA);
    if (cerca) {
      const recuo = cerca[1].length;
      const fecha = new RegExp("^\\s*" + cerca[2][0] + "{" + cerca[2].length + ",}\\s*$");
      const corpo: string[] = [];

      i += 1;
      while (i < linhas.length && !fecha.test(linhas[i])) {
        corpo.push(linhas[i].replace(new RegExp("^[ \\t]{0," + recuo + "}"), ""));
        i += 1;
      }
      i += 1;

      saida.push(montarCodigo(corpo.join("\n"), cerca[3].trim(), ctx));
      continue;
    }

    // --- <details> ---------------------------------------------------------
    if (DETALHES.test(linha)) {
      const dentro: string[] = [];
      let profundidade = 0;
      let emCodigo: string | null = null;

      do {
        const atual = linhas[i];
        const dentroDeCodigo = emCodigo;
        emCodigo = seguirCerca(atual, emCodigo);

        if (!dentroDeCodigo && !emCodigo) {
          profundidade += (atual.match(/<details/gi) || []).length;
          profundidade -= (atual.match(/<\/details>/gi) || []).length;
        }

        dentro.push(atual);
        i += 1;
      } while (i < linhas.length && profundidade > 0);

      saida.push(montarDetalhes(dentro, ctx));
      continue;
    }

    // --- título ------------------------------------------------------------
    // O espaço depois do # é obrigatório: linhas como `#<TAB>Pergunta` são
    // tabelas escritas à mão, não títulos.
    const titulo = linha.match(TITULO);
    if (titulo) {
      const nivel = titulo[1].length;
      const puro = titulo[2].replace(/\s*#+\s*$/, "");
      const semMarca = puro.replace(/[`*_]/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
      const apelido = apelidar(semMarca, ctx.usados);

      if (nivel <= 3) ctx.indice.push({ nivel: nivel, texto: semMarca, apelido: apelido });

      saida.push("<h" + nivel + ' id="' + apelido + '">' + inline(puro, ctx) + "</h" + nivel + ">");
      i += 1;
      continue;
    }

    // --- linha divisória ---------------------------------------------------
    if (DIVISORIA.test(linha)) {
      saida.push("<hr>");
      i += 1;
      continue;
    }

    // --- tabela ------------------------------------------------------------
    if (comecaTabela(linhas, i)) {
      const tabela: string[] = [];
      while (i < linhas.length && linhas[i].trim() !== "" && linhas[i].indexOf("|") !== -1) {
        tabela.push(linhas[i]);
        i += 1;
      }
      saida.push(montarTabela(tabela, ctx));
      continue;
    }

    // --- citação -----------------------------------------------------------
    if (CITACAO.test(linha)) {
      const citacao: string[] = [];

      while (i < linhas.length) {
        if (CITACAO.test(linhas[i])) {
          citacao.push(linhas[i].replace(/^\s{0,3}>\s?/, ""));
          i += 1;
          continue;
        }

        // Continuação preguiçosa: linha sem `>` que ainda pertence à citação
        // (acontece quando um **negrito** começa em uma linha e fecha na outra).
        if (linhas[i].trim() === "" || abreBloco(linhas, i)) break;

        citacao.push(linhas[i].trim());
        i += 1;
      }

      saida.push(montarCitacao(citacao, ctx));
      continue;
    }

    // --- lista -------------------------------------------------------------
    if (ITEM.test(linha)) {
      const lista = colherLista(linhas, i);
      saida.push(montarLista(lista.colhidas, ctx));
      i = lista.proximo;
      continue;
    }

    // --- parágrafo ---------------------------------------------------------
    // A primeira linha entra sempre, antes de qualquer teste: é ela que
    // garante o avanço do laço.
    const paragrafo = [linha];
    i += 1;

    while (i < linhas.length && linhas[i].trim() !== "" && !abreBloco(linhas, i)) {
      paragrafo.push(linhas[i]);
      i += 1;
    }

    // Dois espaços (ou uma barra invertida) no fim da linha forçam a quebra.
    const texto = paragrafo
      .map((parte, indice) => {
        const ultima = indice === paragrafo.length - 1;
        const forcada = !ultima && (/ {2,}$/.test(parte) || /\\$/.test(parte));
        return parte.trim().replace(/\\$/, "") + (ultima ? "" : forcada ? QUEBRA : " ");
      })
      .join("");

    saida.push("<p>" + inline(texto, ctx) + "</p>");
  }

  return saida.join("\n");
}

// -------------------------------------------------------------------------

export function converter(
  markdown: string,
  opcoes?: { imagens?: Record<string, string | null>; links?: Record<string, string | null> },
): Convertido {
  const config = opcoes || {};
  const ctx: Contexto = {
    imagens: config.imagens || {},
    links: config.links || {},
    indice: [],
    usados: {},
    codigos: [],
  };

  const html = blocos(String(markdown).replace(/\r\n/g, "\n").split("\n"), ctx);

  return { html: html, indice: ctx.indice, codigos: ctx.codigos };
}
