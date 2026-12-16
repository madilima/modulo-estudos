/*
  Café com Bug — confere todos os desafios compilando e rodando o Java de verdade.

      node jogos/cafe-com-bug/verificar.js

  Precisa de javac e java (17 ou mais novo) no PATH.

  'saida'        o programa compila, roda, e a saída é exatamente a opção correta
                 (e nenhuma outra opção é igual a ela)
  'compilacao'   o javac recusa, apontando a linha do bug
  'execucao'     compila, para com a exceção indicada, na linha do sintoma (ou do bug)
  'logica'       compila e roda, mas a saída é diferente da esperada
  e, para todo bug, o programa corrigido compila, roda e imprime o esperado.
*/
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const DESAFIOS = require('./desafios.js');

const JAVA_OPCOES = ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dsun.stdout.encoding=UTF-8'];

/** Número (1, 2, ...) da única linha que contém o trecho. */
function linhaDe(codigo, trecho) {
  const linhas = codigo.split('\n');
  const achadas = linhas.map((l, i) => (l.includes(trecho) ? i + 1 : 0)).filter(Boolean);
  if (achadas.length !== 1) throw new Error('o trecho "' + trecho + '" aparece em ' + achadas.length + ' linhas');
  return achadas[0];
}

function compilar(codigo) {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'cafe-com-bug-'));
  fs.writeFileSync(path.join(pasta, 'Main.java'), codigo);
  const resultado = spawnSync('javac', ['-encoding', 'UTF-8', '-d', pasta, path.join(pasta, 'Main.java')], {
    encoding: 'utf8',
  });
  return { pasta, ok: resultado.status === 0, erros: resultado.stderr };
}

function executar(pasta) {
  const resultado = spawnSync('java', [...JAVA_OPCOES, '-cp', pasta, 'Main'], { encoding: 'utf8', timeout: 10000 });
  return { ok: resultado.status === 0, saida: resultado.stdout.replace(/\s+$/, ''), erros: resultado.stderr };
}

function rodar(codigo) {
  const compilado = compilar(codigo);
  if (!compilado.ok) throw new Error('não compilou:\n' + compilado.erros);
  return executar(compilado.pasta);
}

function conferir(d) {
  if (d.tipo === 'saida') {
    if (!Array.isArray(d.opcoes) || d.opcoes[d.correta] === undefined) throw new Error('opção correta inexistente');
    const r = rodar(d.codigo);
    if (!r.ok) throw new Error('o programa falhou:\n' + r.erros);
    if (r.saida !== d.opcoes[d.correta]) {
      throw new Error('saída real:\n' + r.saida + '\n\nopção marcada:\n' + d.opcoes[d.correta]);
    }
    const repetidas = d.opcoes.filter((o) => o === r.saida).length;
    if (repetidas !== 1) throw new Error('mais de uma opção igual à saída real');
    return 'saída ok';
  }

  // bug
  if (d.motivos[d.motivo] === undefined) throw new Error('motivo certo inexistente');
  const linhaBug = linhaDe(d.codigo, d.bug);
  (d.tambem || []).forEach((t) => linhaDe(d.codigo, t));
  const linhaSintoma = d.sintoma ? linhaDe(d.codigo, d.sintoma) : linhaBug;

  const compilado = compilar(d.codigo);
  let detalhe;
  if (d.categoria === 'compilacao') {
    if (compilado.ok) throw new Error('era para não compilar, mas compilou');
    const linhas = [...compilado.erros.matchAll(/Main\.java:(\d+): error/g)].map((m) => Number(m[1]));
    if (!linhas.includes(linhaBug)) {
      throw new Error('o javac apontou a(s) linha(s) ' + linhas.join(', ') + ', não a ' + linhaBug + ':\n' + compilado.erros);
    }
    detalhe = 'não compila na linha ' + linhaBug;
  } else {
    if (!compilado.ok) throw new Error('não compilou:\n' + compilado.erros);
    const r = executar(compilado.pasta);
    if (d.categoria === 'execucao') {
      if (r.ok) throw new Error('era para lançar ' + d.excecao + ', mas rodou até o fim');
      if (!r.erros.includes(d.excecao)) throw new Error('exceção diferente:\n' + r.erros);
      if (!r.erros.includes('Main.java:' + linhaSintoma + ')')) {
        throw new Error('a exceção não passou pela linha ' + linhaSintoma + ':\n' + r.erros);
      }
      detalhe = d.excecao + ' na linha ' + linhaSintoma;
    } else if (d.categoria === 'logica') {
      if (!r.ok) throw new Error('era para rodar até o fim:\n' + r.erros);
      if (r.saida === d.esperado) throw new Error('o programa com bug já imprime o esperado');
      if (r.saida !== d.obtido) throw new Error('o campo obtido diz "' + d.obtido + '", mas a saída real é "' + r.saida + '"');
      detalhe = 'imprime "' + r.saida.replace(/\n/g, ' / ') + '" em vez de "' + d.esperado.replace(/\n/g, ' / ') + '"';
    } else {
      throw new Error('categoria desconhecida: ' + d.categoria);
    }
  }

  const corrigido = rodar(d.corrigido);
  if (!corrigido.ok) throw new Error('o corrigido falhou:\n' + corrigido.erros);
  if (corrigido.saida !== d.esperado) {
    throw new Error('o corrigido imprime:\n' + corrigido.saida + '\nesperado:\n' + d.esperado);
  }
  return detalhe + '; corrigido ok';
}

function main() {
  try {
    execFileSync('javac', ['-version'], { stdio: 'ignore' });
  } catch {
    console.error('javac não encontrado no PATH.');
    process.exit(2);
  }

  let problemas = 0;
  DESAFIOS.forEach((d, i) => {
    const nome = String(i + 1).padStart(2) + '. ' + d.titulo;
    try {
      console.log('ok    ' + nome + ' (' + conferir(d) + ')');
    } catch (erro) {
      problemas += 1;
      console.log('FALHA ' + nome + '\n' + String(erro.message).replace(/^/gm, '        '));
    }
  });
  console.log('\n' + DESAFIOS.length + ' desafios, ' + problemas + ' problema(s)');
  process.exit(problemas ? 1 : 0);
}

main();
