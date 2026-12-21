/*
  Testa as fases com o R instalado na máquina, usando o mesmo motor do jogo:

    node jogos/atelie-r/verificar.js

  Em cada fase, a solução precisa passar e o código inicial não pode passar.
  A lista CASOS confere outras respostas aceitas e as mensagens de erro.
*/
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { FASES, LIVRE } = require('./fases.js');

// [fase, código, tipo esperado, trecho da mensagem]
const CASOS = [
  ['primeiro-histograma', 'with(trees, hist(Height))', 'certo'],
  ['primeiro-histograma', 'altura <- trees$Height\nhist(altura)', 'certo'],
  ['primeiro-histograma', 'hist(trees$Volume)', 'quase', 'outra coluna'],
  ['primeiro-histograma', 'x <- 1\nhist(arvores$Height)', 'erro', 'não conhece `arvores`', '2'],
  ['primeiro-histograma', 'hist(trees)', 'erro', 'coluna de números'],
  ['primeiro-histograma', 'histograma(trees$Height)', 'erro', '`histograma()`'],
  ['primeiro-histograma', 'hist(trees$Height', 'sintaxe', 'falta fechar'],
  ['primeiro-histograma', '', 'quase', '`hist()`'],
  ['primeiro-histograma', '<b>oi', 'sintaxe', 'esperava encontrar `<`'],
  ['primeiro-histograma', 'hist(trees$Height))', 'sintaxe', 'fechando a mais'],
  ['titulo-e-rotulos', 'hist(trees$Height main = "a")', 'sintaxe', 'vírgula'],
  ['titulo-e-rotulos', 'hist(trees$Height, main = "a, xlab = 1)', 'sintaxe', 'aspas'],
  ['titulo-e-rotulos', 'hist(trees$Height, main = "a", xlab = "b", ylab = "c", col = "azul")', 'erro', 'cor `azul`'],
  ['mais-faixas', 'hist(trees$Height, 20)', 'certo'],
  ['curva-de-densidade', 'plot(density(trees$Height), main = "x")', 'certo'],
  ['a-curva-que-sumiu', 'hist(trees$Height, prob = TRUE)\nlines(density(trees$Height))', 'certo'],
  ['a-curva-que-sumiu', 'lines(density(trees$Height))', 'erro', 'Ainda não há gráfico'],
  ['dispersao', 'plot(Volume ~ Girth, data = trees)', 'certo'],
  ['dispersao', 'plot(trees$Volume, trees$Girth)', 'quase', 'trocados'],
  ['rotulos-trocados', 'plot(trees$Volume, trees$Girth, xlab = "Volume", ylab = "Diâmetro")', 'certo'],
  ['ligue-os-pontos', 'plot(BOD$Time, BOD$demand)\nlines(BOD$Time, BOD$demand)', 'certo'],
  ['ligue-os-pontos', 'plot(BOD$Time, BOD$demand, type = "l")', 'quase', 'pontos sumiram'],
  ['pontos-escondidos', 'plot(jitter(mtcars$cyl), mtcars$gear)', 'quase', 'eixo y'],
  ['cor-por-categoria', 'plot(CO2$conc, CO2$uptake, col = "red")', 'quase', 'mesma cor'],
  ['cor-por-categoria', 'plot(CO2$conc, CO2$uptake, col = ifelse(CO2$Treatment == "chilled", "blue", "orange"))', 'certo'],
  ['cor-por-categoria', 'plot(CO2$conc, CO2$uptake, col = CO2$Type)', 'quase', 'não seguem'],
  ['legenda', 'plot(CO2$conc, CO2$uptake, col = CO2$Treatment)\nlegend("topleft", legend = c("chilled", "nonchilled"), col = 1:2, pch = 1)', 'quase', 'trocada'],
  ['legenda', 'plot(CO2$conc, CO2$uptake, col = CO2$Treatment)\nlegend("topleft", c("normal", "frio"), fill = 1:2)', 'certo'],
  ['boxplot-por-grupo', 'boxplot(mtcars$mpg ~ mtcars$cyl)', 'certo'],
  ['boxplot-por-grupo', 'boxplot(split(mtcars$mpg, mtcars$cyl))', 'certo'],
  ['boxplot-por-grupo', 'boxplot(mtcars$mpg)', 'quase', 'uma caixa só'],
  ['adeus-pizza', 'barplot(table(mtcars$cyl))', 'quase', 'fora de ordem'],
  ['adeus-pizza', 'barplot(sort(table(mtcars$cyl)), horiz = TRUE)', 'certo'],
  ['painel', 'hist(trees$Height, main = "a")\nplot(trees$Girth, trees$Volume, main = "b")', 'quase', 'dividir a tela'],
  ['livre', LIVRE.inicial, 'livre'],
];

const testes = [];
for (const fase of FASES) {
  testes.push([fase.id, fase.solucao, 'certo'], [fase.id, fase.inicial, '!certo']);
}
testes.push(...CASOS);

const conferir = Object.fromEntries([...FASES, LIVRE].map((fase) => [fase.id, fase.conferir || '']));
const texto = (valor) => JSON.stringify(valor); // o escape do JSON também vale em R
const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'atelie-'));
const roteiro = path.join(pasta, 'testes.R');

fs.writeFileSync(
  roteiro,
  [
    `source(${texto(path.join(__dirname, 'motor.R'))}, encoding = "UTF-8")`,
    'pdf(NULL)',
    ...testes.map(([id, codigo]) =>
      `invisible(capture.output(r <- atelie$avaliar(${texto(codigo)}, ${texto(conferir[id])}))); invisible(dev.off()); pdf(NULL); cat("\\n@@", r[1], "\\t", r[2], "\\t", r[3], sep = "")`),
  ].join('\n'),
);

const saida = execFileSync('Rscript', [roteiro], {
  encoding: 'utf8',
  env: { ...process.env, LC_ALL: 'pt_BR.UTF-8', LANGUAGE: 'en' },
});
fs.rmSync(pasta, { recursive: true });

const respostas = saida.split('\n@@').slice(1).map((linha) => linha.split('\t').map((parte) => parte.trim()));
let falhas = respostas.length === testes.length ? 0 : 1;

testes.forEach(([id, codigo, esperado, trecho = '', linha = ''], i) => {
  const [tipo, mensagem, onde] = respostas[i] || ['nada'];
  const tipoCerto = esperado === '!certo' ? tipo !== 'certo' && tipo !== 'sintaxe' : tipo === esperado;
  if (tipoCerto && (mensagem || '').includes(trecho) && (!linha || onde === linha)) return;
  falhas += 1;
  console.log(`✗ ${id}: esperava ${esperado} ${trecho}\n  código: ${codigo}\n  veio: ${tipo} | ${mensagem} | linha ${onde}\n`);
});

console.log(falhas ? `${falhas} falha(s) em ${testes.length} testes` : `✓ ${FASES.length} fases, ${testes.length} testes`);
process.exitCode = falhas ? 1 : 0;
