/*
  Ateliê R — a tela.

  O WebR (o R compilado para WebAssembly) roda num Web Worker próprio. O código
  de quem joga vai para atelie$avaliar(), no motor.R, que roda e confere; os
  gráficos voltam como imagens e são desenhados nos dois quadros.

  O progresso fica em localStorage, na chave 'atelie-r:v1', no formato
  { atual: id, resolvidos: [ids], respostas: { id: código }, tentativas: { id: n } }.
  O Caderno Tech lê o tamanho de `resolvidos` para mostrar o progresso.
*/
const WEBR = 'https://webr.r-wasm.org/v0.6.1/';
const CHAVE = 'atelie-r:v1';
const TEMPO_LIMITE = 10000;
const TAMANHO = { width: 480, height: 330, bg: 'white' };

const $ = (id) => document.getElementById(id);
const el = {
  posicao: $('posicao'), anterior: $('anterior'), seguinte: $('seguinte'), faseAtual: $('fase-atual'),
  menu: $('menu'), lista: $('lista-fases'), livre: $('abrir-livre'), apagar: $('apagar'),
  conceito: $('conceito'), titulo: $('titulo-fase'), texto: $('texto'),
  codigo: $('codigo'), numeros: $('numeros'),
  rodar: $('rodar'), recomecar: $('recomecar'), solucao: $('solucao'), proxima: $('proxima'),
  resultado: $('resultado'), console: $('console'),
  quadroModelo: $('quadro-modelo'), modelo: $('modelo'), modeloVazio: $('modelo-vazio'),
  meu: $('meu'), meuVazio: $('meu-vazio'), baixar: $('baixar'),
};

const fasePorId = new Map([...FASES, LIVRE].map((fase) => [fase.id, fase]));

// ---------- progresso (localStorage pode falhar: aba anônima, bloqueio etc.) ----------

const estadoNovo = () => ({ atual: FASES[0].id, resolvidos: [], respostas: {}, tentativas: {} });

function carregar() {
  const novo = estadoNovo();
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (!salvo || typeof salvo !== 'object') return novo;
    if (fasePorId.has(salvo.atual)) novo.atual = salvo.atual;
    if (Array.isArray(salvo.resolvidos)) novo.resolvidos = salvo.resolvidos.filter((id) => fasePorId.has(id));
    Object.assign(novo.respostas, salvo.respostas);
    Object.assign(novo.tentativas, salvo.tentativas);
  } catch {
    // sem progresso salvo: começa do zero
  }
  return novo;
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    // sem localStorage o jogo continua, só não lembra o progresso
  }
}

let estado = carregar();
const fase = () => fasePorId.get(estado.atual);
const posicaoDe = (id) => FASES.findIndex((item) => item.id === id);

// ---------- o R ----------

let sessao = null; // { r, pronta: Promise } — trocada inteira quando um código trava
let pronto = false;
let ocupado = false;
let rodada = 0; // muda a cada troca de fase: respostas atrasadas são descartadas

function ligarR() {
  pronto = false;
  atualizarRodar();
  const nova = {};
  nova.pronta = (async () => {
    const { WebR, ChannelType } = await import(WEBR + 'webr.mjs');
    // PostMessage funciona em qualquer servidor; os outros canais exigem cabeçalhos especiais
    nova.r = new WebR({ baseUrl: WEBR, channelType: ChannelType.PostMessage, interactive: false });
    await nova.r.init();
    const motor = await fetch('motor.R');
    if (!motor.ok) throw new Error('motor.R: ' + motor.status);
    await nova.r.evalRVoid(await motor.text());
  })();
  sessao = nova;

  nova.pronta.then(
    () => {
      if (sessao !== nova) return;
      pronto = true;
      atualizarRodar();
      pendurarModelo();
    },
    (erro) => {
      if (sessao !== nova) return;
      console.error(erro);
      el.rodar.textContent = 'R indisponível';
      el.modeloVazio.textContent = 'O quadro não chegou.';
      mostrar('falha', '<p><strong>Não consegui carregar o R.</strong> Ele vem da internet: confira a conexão e recarregue a página.</p>');
    },
  );
}

/** Roda um código no motor. Devolve { tipo, mensagem, linha, saida, imagem }. */
async function avaliar(codigo, conferir) {
  const { r } = sessao;
  const abrigo = await new r.Shelter();
  try {
    const captura = await abrigo.captureR('atelie$avaliar(codigo, conferir)', {
      env: { codigo, conferir },
      captureGraphics: TAMANHO,
      captureConditions: false,
    });
    const [tipo, mensagem, linha] = await captura.result.toArray();
    return {
      tipo,
      mensagem,
      linha: Number(linha) || null,
      saida: captura.output.filter((parte) => parte.type === 'stdout' || parte.type === 'stderr').map((parte) => parte.data).join('\n'),
      imagem: captura.images.at(-1) || null, // vários gráficos no mesmo código: vale o último
      quantas: captura.images.length,
    };
  } finally {
    abrigo.purge();
  }
}

/** Um laço infinito prende o R: passado o limite, a sessão é descartada e outra começa. */
function comLimite(promessa) {
  let relogio;
  const limite = new Promise((_, rejeitar) => {
    relogio = setTimeout(() => rejeitar(new Error('tempo')), TEMPO_LIMITE);
  });
  return Promise.race([promessa, limite]).finally(() => clearTimeout(relogio));
}

async function pendurarModelo() {
  const alvo = fase();
  const minha = rodada;
  if (alvo === LIVRE || !pronto) return;
  try {
    const { imagem } = await avaliar(alvo.solucao, '');
    if (minha === rodada && imagem) pintar(el.modelo, el.modeloVazio, imagem);
  } catch (erro) {
    console.error(erro);
    if (minha === rodada) el.modeloVazio.textContent = 'O quadro não chegou.';
  }
}

async function rodar() {
  if (!pronto || ocupado) return;
  const alvo = fase();
  const minha = rodada;
  guardarResposta();
  numerar();
  mostrar('', '');
  ocupado = true;
  atualizarRodar();

  try {
    const resposta = await comLimite(avaliar(el.codigo.value, alvo.conferir || ''));
    if (minha === rodada) receber(alvo, resposta);
  } catch (erro) {
    const travou = erro.message === 'tempo';
    if (travou) {
      sessao.r.close();
      ligarR();
    } else {
      console.error(erro);
    }
    if (minha === rodada) {
      mostrar(
        'falha',
        travou
          ? '<p><strong>O código passou de 10 segundos e foi interrompido.</strong> Deve haver um laço que nunca termina. O R está ligando de novo.</p>'
          : '<p><strong>Algo deu errado ao rodar o código.</strong> ' + formatar(erro.message) + '</p>',
      );
    }
  } finally {
    ocupado = false;
    atualizarRodar();
  }
}

// ---------- resultado ----------

function receber(alvo, { tipo, mensagem, linha, saida, imagem, quantas }) {
  el.console.textContent = saida;
  if (imagem) {
    pintar(el.meu, el.meuVazio, imagem);
    el.baixar.hidden = false;
  } else {
    limparMeu('Este código não desenhou nenhum gráfico.');
  }

  if (tipo === 'livre') {
    if (imagem) el.meu.scrollIntoView({ block: 'nearest' }); // no celular o quadro fica abaixo do editor
    if (quantas > 1) mostrar('', '<p>O código fez ' + quantas + ' gráficos; o quadro mostra o último. Para ver vários juntos, use <code>par(mfrow = c(1, 2))</code>.</p>');
    return;
  }

  if (tipo === 'certo') {
    if (!estado.resolvidos.includes(alvo.id)) estado.resolvidos.push(alvo.id);
    salvar();
    desenharMenu();
    const todas = estado.resolvidos.length === FASES.length;
    mostrar(
      'sucesso',
      todas
        ? '<p><strong>Exposição completa!</strong> Você resolveu as ' + FASES.length + ' fases. A <strong>Tela em branco</strong>, no menu de fases, é toda sua.</p>'
        : '<p><strong>Pode assinar o quadro.</strong> Mude cores, textos e números antes de seguir: é o melhor jeito de aprender.</p>',
    );
  } else {
    if (alvo !== LIVRE) estado.tentativas[alvo.id] = (estado.tentativas[alvo.id] || 0) + 1;
    salvar();
    const abertura = tipo === 'quase' ? 'Quase.' : linha ? 'Erro na linha ' + linha + '.' : 'Erro.';
    const dica = alvo.dica && tipo === 'quase' ? '<p class="dica">Dica: ' + alvo.dica + '</p>' : '';
    mostrar('falha', '<p><strong>' + abertura + '</strong> ' + formatar(mensagem) + '</p>' + dica);
    numerar(linha);
  }
  atualizarBotoes();
}

function mostrar(tipo, html) {
  el.resultado.className = 'resultado ' + tipo;
  el.resultado.innerHTML = html;
  if (html) el.resultado.scrollIntoView({ block: 'nearest' });
}

function pintar(tela, aviso, imagem) {
  tela.width = imagem.width;
  tela.height = imagem.height;
  tela.getContext('2d').drawImage(imagem, 0, 0);
  tela.hidden = false;
  aviso.hidden = true;
}

function limparMeu(aviso) {
  el.meu.hidden = true;
  el.baixar.hidden = true;
  el.meuVazio.hidden = false;
  el.meuVazio.textContent = aviso;
}

function escapar(texto) {
  return String(texto).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
}

/** As mensagens do motor marcam código com crases. */
const formatar = (texto) => escapar(texto).replace(/`([^`]+)`/g, '<code>$1</code>');

// ---------- editor ----------

function numerar(linhaComErro) {
  const quantas = el.codigo.value.split('\n').length;
  el.numeros.innerHTML = Array.from({ length: quantas }, (_, i) =>
    i + 1 === linhaComErro ? '<span class="erro">' + (i + 1) + '</span>' : i + 1,
  ).join('\n');
  el.codigo.style.height = 'auto';
  el.codigo.style.height = Math.max(150, el.codigo.scrollHeight) + 'px';
}

function guardarResposta() {
  estado.respostas[estado.atual] = el.codigo.value;
  salvar();
}

function trocarCodigo(codigo) {
  el.codigo.value = codigo;
  guardarResposta();
  numerar();
  el.codigo.focus();
}

el.codigo.addEventListener('input', () => {
  numerar();
  guardarResposta();
});

el.codigo.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter' && (evento.ctrlKey || evento.metaKey)) {
    evento.preventDefault();
    rodar();
  }
});

// ---------- fases ----------

function abrirFase(id) {
  rodada += 1;
  estado.atual = id;
  salvar();

  const aberta = fase();
  const livre = aberta === LIVRE;
  const posicao = posicaoDe(id);
  el.posicao.textContent = livre ? 'Modo livre' : 'Fase ' + (posicao + 1) + ' de ' + FASES.length;
  el.anterior.disabled = livre || posicao === 0;
  el.seguinte.disabled = livre || posicao === FASES.length - 1;
  el.conceito.textContent = aberta.conceito;
  el.titulo.textContent = aberta.titulo;
  el.texto.innerHTML = aberta.texto;
  document.title = 'Ateliê R · ' + aberta.titulo;

  el.codigo.value = estado.respostas[id] ?? aberta.inicial;
  numerar();
  mostrar('', '');
  el.console.textContent = '';
  limparMeu('Rode o código para ver o seu gráfico aqui.');
  el.quadroModelo.hidden = livre;
  el.modelo.hidden = true;
  el.modeloVazio.hidden = false;
  el.modeloVazio.textContent = 'Pendurando o quadro…';

  desenharMenu();
  fecharMenu();
  atualizarBotoes();
  pendurarModelo();
}

function desenharMenu() {
  el.livre.setAttribute('aria-current', String(estado.atual === LIVRE.id));
  el.lista.replaceChildren(
    ...FASES.map((item, i) => {
      const linha = document.createElement('li');
      const feita = estado.resolvidos.includes(item.id);
      linha.className = feita ? 'feita' : '';
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-current', String(item.id === estado.atual));
      botao.innerHTML =
        '<span class="num">' + (i + 1) + '</span><span>' + escapar(item.titulo) + '<small>' + escapar(item.conceito) + (feita ? ' · resolvida' : '') + '</small></span>';
      botao.addEventListener('click', () => abrirFase(item.id));
      linha.append(botao);
      return linha;
    }),
  );
}

function atualizarRodar() {
  el.rodar.disabled = !pronto || ocupado;
  el.rodar.textContent = !pronto ? 'Carregando o R…' : ocupado ? 'Rodando…' : 'Rodar';
}

function atualizarBotoes() {
  const { id } = fase();
  const resolvida = estado.resolvidos.includes(id);
  el.solucao.hidden = id === LIVRE.id || !(resolvida || (estado.tentativas[id] || 0) >= 3);
  el.proxima.hidden = !resolvida || posicaoDe(id) === FASES.length - 1;
}

function fecharMenu() {
  el.menu.hidden = true;
  el.faseAtual.setAttribute('aria-expanded', 'false');
}

const vizinha = (passo) => abrirFase(FASES[posicaoDe(estado.atual) + passo].id);

el.faseAtual.addEventListener('click', () => {
  el.menu.hidden = !el.menu.hidden;
  el.faseAtual.setAttribute('aria-expanded', String(!el.menu.hidden));
});
document.addEventListener('click', (evento) => {
  if (!el.menu.contains(evento.target) && !el.faseAtual.contains(evento.target)) fecharMenu();
});
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') fecharMenu();
});

el.anterior.addEventListener('click', () => vizinha(-1));
el.seguinte.addEventListener('click', () => vizinha(1));
el.proxima.addEventListener('click', () => vizinha(1));
el.livre.addEventListener('click', () => abrirFase(LIVRE.id));
el.rodar.addEventListener('click', rodar);
el.recomecar.addEventListener('click', () => trocarCodigo(fase().inicial));
el.solucao.addEventListener('click', () => {
  const { solucao, inicial } = fase();
  const atual = el.codigo.value.trim();
  if (atual !== inicial.trim() && atual !== solucao && !confirm('Trocar o seu código pela solução?')) return;
  trocarCodigo(solucao);
});
el.baixar.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'grafico-' + estado.atual + '.png';
  link.href = el.meu.toDataURL('image/png');
  link.click();
});
el.apagar.addEventListener('click', () => {
  if (!confirm('Apagar o progresso e os códigos de todas as fases?')) return;
  estado = estadoNovo();
  abrirFase(estado.atual);
});

// ---------- começo ----------

abrirFase(estado.atual);
ligarR();
