/*
  Miau.py — o Python, rodando num Web Worker.

  O Pyodide (o Python compilado para WebAssembly) é carregado aqui, fora da
  página: assim um laço infinito trava só este worker, e a página continua
  respondendo. Se o código passar do tempo, o jogo.js encerra o worker e cria
  outro.

  Mensagens:
    recebe  { id, codigo, nivel }
    envia   { tipo: 'pronto' } quando o Python terminou de carregar
            { tipo: 'resultado', id, resultado } ou { tipo: 'falha', id, mensagem }
*/
// A linha 0.29 carrega como script clássico de worker (importScripts); o
// pyodide.js das versões 314+ não carrega assim.
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';

const carregando = (async () => {
  importScripts(PYODIDE + 'pyodide.js');
  const python = await loadPyodide({ indexURL: PYODIDE });
  const resposta = await fetch('motor.py');
  python.runPython(await resposta.text());
  postMessage({ tipo: 'pronto' });
  return python;
})();

carregando.catch((erro) => {
  postMessage({ tipo: 'erro-carregamento', mensagem: String(erro) });
});

onmessage = async (evento) => {
  const { id, codigo, nivel } = evento.data;
  try {
    const python = await carregando;
    const rodar = python.globals.get('rodar');
    const texto = rodar(codigo, JSON.stringify(nivel));
    rodar.destroy();
    postMessage({ tipo: 'resultado', id, resultado: JSON.parse(texto) });
  } catch (erro) {
    postMessage({ tipo: 'falha', id, mensagem: String(erro) });
  }
};
