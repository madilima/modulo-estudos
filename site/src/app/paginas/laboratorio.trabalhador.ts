// @ts-nocheck — esta função não roda no Angular, roda dentro do worker.
/**
 * O programa que roda DENTRO do worker do laboratório: a função é transformada
 * em texto (`trabalhador.toString()`) e vira o arquivo do worker. Por isso não
 * pode usar nada de fora do próprio corpo (nem imports, nem tipos), e fica em
 * JavaScript "à moda antiga" (var, function).
 */
export function trabalhador(emQuadro) {
  var postar = function (mensagem) {
    if (emQuadro) parent.postMessage(mensagem, "*");
    else self.postMessage(mensagem);
  };

  // Mostra valores do jeito que o console do Node mostraria.
  function inspecionar(valor, nivel, vistos) {
    if (valor === null) return "null";
    if (valor === undefined) return "undefined";

    var tipo = typeof valor;
    if (tipo === "string") return nivel > 0 ? "'" + valor + "'" : valor;
    if (tipo === "bigint") return String(valor) + "n";
    if (tipo === "number" || tipo === "boolean") return String(valor);
    if (tipo === "symbol") return valor.toString();
    if (tipo === "function") {
      return /^class\s/.test(Function.prototype.toString.call(valor))
        ? "[class " + (valor.name || "anônima") + "]"
        : "[Function: " + (valor.name || "anônima") + "]";
    }

    if (valor instanceof Error) return valor.name + ": " + valor.message;
    if (valor instanceof Date) return isNaN(valor) ? "Invalid Date" : valor.toISOString();
    if (valor instanceof RegExp) return String(valor);
    if (vistos.indexOf(valor) !== -1) return "[Circular]";
    if (nivel > 3) return Array.isArray(valor) ? "[Array]" : "[Object]";

    var proximos = vistos.concat([valor]);
    var dentro = function (item) {
      return inspecionar(item, nivel + 1, proximos);
    };

    if (Array.isArray(valor)) {
      return valor.length ? "[ " + Array.prototype.map.call(valor, dentro).join(", ") + " ]" : "[]";
    }
    if (valor instanceof Map) {
      var pares = [];
      valor.forEach(function (v, k) {
        pares.push(dentro(k) + " => " + dentro(v));
      });
      return "Map(" + valor.size + ") {" + (pares.length ? " " + pares.join(", ") + " " : "") + "}";
    }
    if (valor instanceof Set) {
      var itens = [];
      valor.forEach(function (v) {
        itens.push(dentro(v));
      });
      return "Set(" + valor.size + ") {" + (itens.length ? " " + itens.join(", ") + " " : "") + "}";
    }

    var nome = valor.constructor && valor.constructor.name;
    var prefixo = nome && nome !== "Object" ? nome + " " : "";
    var chaves = Object.keys(valor);

    return chaves.length
      ? prefixo +
          "{ " +
          chaves
            .map(function (chave) {
              return (/^[A-Za-z_$][\w$]*$/.test(chave) ? chave : "'" + chave + "'") + ": " + dentro(valor[chave]);
            })
            .join(", ") +
          " }"
      : prefixo + "{}";
  }

  function enviar(tipo, argumentos) {
    postar({
      tipo: tipo,
      texto: Array.prototype.map
        .call(argumentos, function (item) {
          return inspecionar(item, 0, []);
        })
        .join(" "),
    });
  }

  var metodos = { log: "log", info: "log", debug: "log", dir: "log", table: "log", warn: "aviso", error: "erro" };
  Object.keys(metodos).forEach(function (metodo) {
    console[metodo] = function () {
      enviar(metodos[metodo], arguments);
    };
  });

  console.assert = function (condicao) {
    if (!condicao) enviar("erro", ["Assertion failed:"].concat(Array.prototype.slice.call(arguments, 1)));
  };

  // Não há janela para caixas de diálogo: o que seria um alert vira uma linha.
  self.alert = function () {
    enviar("log", arguments);
  };
  self.prompt = function () {
    return null;
  };
  self.confirm = function () {
    return false;
  };

  self.addEventListener("unhandledrejection", function (evento) {
    var motivo = evento.reason;
    postar({ tipo: "erro", texto: "Promise rejeitada: " + (motivo && motivo.message ? motivo.message : String(motivo)) });
  });

  self.addEventListener("message", function (evento) {
    if (typeof evento.data !== "string") return;

    try {
      // eval indireto: o código roda no escopo global do worker, como um script.
      (0, eval)(evento.data);
    } catch (erro) {
      postar({ tipo: "erro", texto: erro && erro.name ? erro.name + ": " + erro.message : String(erro) });
    }

    postar({ tipo: "fim" });
  });
}
