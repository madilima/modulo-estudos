/*
  Miau.py — a tela.

  O código de quem joga vai para o trabalhador.js (Python no Pyodide), que
  devolve, para cada mapa, a lista de ações do gato. Aqui essa lista vira
  animação, e o resultado vira mensagem.

  O progresso fica em localStorage, na chave 'miau-py:v1', no formato
  { versao: 2, atual: id, resolvidos: [ids], respostas: { id: código }, tentativas: { id: n } }.
  As fases são guardadas pelo id (e não pela posição) para que fases novas
  possam entrar no meio sem bagunçar o progresso. O Caderno Tech lê o tamanho
  de `resolvidos` para mostrar o progresso.
*/
(() => {
  'use strict';

  const CHAVE = 'miau-py:v1';
  const TEMPO_LIMITE = 6000;
  const ANGULO = { norte: 0, leste: 90, sul: 180, oeste: 270 };
  const total = NIVEIS.length;

  const $ = (id) => document.getElementById(id);
  const el = {
    numero: $('numero'),
    total: $('total'),
    anterior: $('anterior'),
    seguinte: $('seguinte'),
    nivelAtual: $('nivel-atual'),
    menu: $('menu-niveis'),
    lista: $('lista-niveis'),
    apagar: $('apagar'),
    conceito: $('conceito'),
    titulo: $('titulo-fase'),
    texto: $('texto'),
    requisitos: $('requisitos'),
    codigo: $('codigo'),
    numeros: $('numeros'),
    rodar: $('rodar'),
    recomecar: $('recomecar'),
    solucao: $('solucao'),
    proximo: $('proximo'),
    resultado: $('resultado'),
    console: $('console'),
    abas: $('abas-mapas'),
    rapido: $('rapido'),
    palco: $('palco'),
    tabuleiro: $('tabuleiro'),
    legenda: $('legenda'),
    vitoria: $('vitoria'),
    fecharVitoria: $('fechar-vitoria'),
    anuncio: $('anuncio'),
  };

  // ---------- progresso (localStorage pode falhar: aba anônima, bloqueio etc.) ----------

  // A ordem das 13 primeiras fases, quando o progresso era guardado pela posição.
  const ORDEM_ANTIGA = [
    'primeiros-passos', 'virando-a-esquina', 'corredor-de-peixes', 'a-escada', 'volta-no-tapete',
    'modulo-gato', 'ate-a-parede', 'peixe-sim-peixe-nao', 'contando-peixes', 'mapa-do-tesouro',
    'o-bilhete', 'sem-if-nenhum', 'o-labirinto',
  ];
  const IDS = NIVEIS.map((nivel) => nivel.id);

  /** `nivel` é a posição da fase aberta; o resto é guardado pelo id da fase. */
  function estadoNovo() {
    return { nivel: 0, resolvidos: [], respostas: {}, tentativas: {} };
  }

  function idAtual() {
    return IDS[estado.nivel];
  }

  function carregar() {
    const estado = estadoNovo();
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      if (salvo && typeof salvo === 'object') {
        // formato antigo: posições no lugar dos ids
        const paraId = salvo.versao === 2 ? (chave) => chave : (chave) => ORDEM_ANTIGA[Number(chave)];
        const valido = (id) => IDS.includes(id);
        const atual = salvo.versao === 2 ? salvo.atual : ORDEM_ANTIGA[salvo.nivel];
        if (valido(atual)) estado.nivel = IDS.indexOf(atual);
        if (Array.isArray(salvo.resolvidos)) estado.resolvidos = salvo.resolvidos.map(paraId).filter(valido);
        for (const campo of ['respostas', 'tentativas']) {
          if (salvo[campo] && typeof salvo[campo] === 'object') {
            for (const [chave, valor] of Object.entries(salvo[campo])) {
              const id = paraId(chave);
              if (valido(id)) estado[campo][id] = valor;
            }
          }
        }
      }
    } catch {
      // sem progresso salvo: começa do zero
    }
    return estado;
  }

  function salvar() {
    try {
      const { nivel, ...resto } = estado;
      localStorage.setItem(CHAVE, JSON.stringify({ versao: 2, atual: IDS[nivel], ...resto }));
    } catch {
      // sem localStorage o jogo continua, só não lembra o progresso
    }
  }

  let estado = carregar();

  // ---------- o Python (Web Worker) ----------

  let trabalhador = null;
  let pronto = false;
  let pedido = 0;
  let relogio = null;
  let rodando = false;

  function criarTrabalhador() {
    pronto = false;
    atualizarBotaoRodar();
    trabalhador = new Worker('trabalhador.js');
    trabalhador.onerror = () => falhaAoCarregar();
    trabalhador.onmessage = (evento) => {
      const msg = evento.data;
      if (msg.tipo === 'pronto') {
        pronto = true;
        atualizarBotaoRodar();
      } else if (msg.tipo === 'erro-carregamento') {
        falhaAoCarregar();
      } else if (msg.id === pedido && rodando) {
        clearTimeout(relogio);
        rodando = false;
        atualizarBotaoRodar();
        if (msg.tipo === 'resultado') receber(msg.resultado);
        else mostrarResultado('falha', '<p>Algo deu errado ao rodar o código.</p><pre>' + escapar(msg.mensagem) + '</pre>');
      }
    };
  }

  function falhaAoCarregar() {
    if (pronto) return;
    mostrarResultado(
      'falha',
      '<p><strong>Não consegui carregar o Python.</strong></p><p>O Pyodide vem da internet: confira a conexão e recarregue a página.</p>',
    );
    el.rodar.disabled = true;
    el.rodar.textContent = 'Python indisponível';
  }

  function atualizarBotaoRodar() {
    el.rodar.disabled = !pronto || rodando;
    el.rodar.textContent = !pronto ? 'Carregando o Python…' : rodando ? 'Rodando…' : 'Rodar ▶';
  }

  function rodar() {
    if (!pronto || rodando) return;
    pararAnimacao();
    salvarResposta();
    marcarLinhaErro(null);
    el.resultado.className = 'resultado';
    el.resultado.innerHTML = '';
    el.console.textContent = '';

    const nivel = NIVEIS[estado.nivel];
    rodando = true;
    pedido += 1;
    atualizarBotaoRodar();

    relogio = setTimeout(() => {
      // laço infinito que não chama o gato: o worker fica preso, então é descartado
      trabalhador.terminate();
      rodando = false;
      criarTrabalhador();
      mostrarResultado(
        'falha',
        '<p><strong>O código passou de 6 segundos e foi interrompido.</strong></p><p>Deve haver um laço que nunca termina: confira a condição do <code>while</code>. O Python está sendo carregado de novo.</p>',
      );
    }, TEMPO_LIMITE);

    trabalhador.postMessage({
      id: pedido,
      codigo: el.codigo.value,
      nivel: { mapas: nivel.mapas, requisitos: nivel.requisitos, modulo: Boolean(nivel.modulo) },
    });
  }

  // ---------- resultado ----------

  async function receber(resultado) {
    const indice = estado.nivel;
    const id = idAtual();
    estado.tentativas[id] = (estado.tentativas[id] || 0) + 1;
    salvar();

    desenharRequisitos(resultado.requisitos);
    marcarAbas(resultado.mapas);

    // anima mapa por mapa e para no primeiro que falhar
    const token = novaAnimacao();
    let falhou = null;
    const saidas = [];
    for (let i = 0; i < resultado.mapas.length; i++) {
      const mapa = resultado.mapas[i];
      selecionarMapa(i);
      if (resultado.mapas.length > 1) saidas.push('— mapa ' + (i + 1) + ' —');
      saidas.push(...mapa.saida);
      el.console.textContent = saidas.join('\n');
      const terminou = await animar(mapa, token);
      if (!terminou) return;
      if (!mapa.sucesso) {
        falhou = { numero: i + 1, mapa };
        break;
      }
      if (i < resultado.mapas.length - 1) await esperar(450, token);
    }

    if (resultado.resolvido) {
      if (!estado.resolvidos.includes(id)) estado.resolvidos.push(id);
      salvar();
      desenharMenu();
      const ultimo = indice === total - 1;
      mostrarResultado(
        'sucesso',
        '<p><strong>Miau! Fase resolvida.</strong></p>' +
          (resultado.mapas.length > 1 ? '<p>O código funcionou em todos os mapas.</p>' : '') +
          (ultimo ? '' : '<p>Aperte <strong>Próxima fase</strong> para continuar.</p>'),
      );
      anunciar('Fase resolvida');
      el.proximo.hidden = ultimo;
      if (estado.resolvidos.length === total) el.vitoria.hidden = false;
    } else if (falhou) {
      const { mapa, numero } = falhou;
      const onde = resultado.mapas.length > 1 ? ' (mapa ' + numero + ')' : '';
      let html;
      if (mapa.erro) {
        html = '<p><strong>Erro' + onde + ':</strong> ' + escapar(mapa.erro.mensagem) + '</p>';
        if (mapa.erro.linha) {
          html += '<p class="linha-erro">Na linha ' + mapa.erro.linha + '.</p>';
          marcarLinhaErro(mapa.erro.linha);
        }
      } else {
        html = '<p><strong>Quase' + onde + '!</strong> ' + escapar(mapa.motivo) + '</p>';
      }
      mostrarResultado('falha', html);
      anunciar('Ainda não deu');
    } else {
      const faltando = resultado.requisitos.filter((r) => !r.ok).map((r) => r.texto);
      mostrarResultado(
        'falha',
        '<p><strong>O gato pegou tudo, mas falta cumprir a regra da fase:</strong> ' +
          escapar(faltando.join('; ')) +
          '.</p>',
      );
      anunciar('Falta cumprir a regra da fase');
    }
    atualizarBotaoSolucao();
  }

  function mostrarResultado(tipo, html) {
    el.resultado.className = 'resultado ' + tipo;
    el.resultado.innerHTML = html;
  }

  function desenharRequisitos(resultados) {
    const nivel = NIVEIS[estado.nivel];
    el.requisitos.innerHTML = '';
    nivel.requisitos.forEach((requisito, i) => {
      const item = document.createElement('li');
      item.textContent = requisito.texto;
      if (resultados) item.className = resultados[i].ok ? 'ok' : 'falhou';
      el.requisitos.appendChild(item);
    });
    el.requisitos.hidden = nivel.requisitos.length === 0;
  }

  function atualizarBotaoSolucao() {
    const id = idAtual();
    el.solucao.hidden = !(estado.resolvidos.includes(id) || (estado.tentativas[id] || 0) >= 3);
  }

  // ---------- tabuleiro ----------

  let mapaAtual = 0;
  let cena = null; // { gato, peixes: Map("x,y" -> elemento), angulo }

  function tamanhoDaCelula(colunas, linhas) {
    const largura = el.palco.clientWidth - 60;
    const altura = el.palco.clientHeight - 60;
    const celula = Math.floor(Math.min(largura / colunas, (altura > 120 ? altura : 9999) / linhas));
    return Math.max(30, Math.min(76, celula));
  }

  function desenharMapa(mapa) {
    const linhas = mapa.linhas;
    const colunas = Math.max(...linhas.map((l) => l.length));
    const celula = tamanhoDaCelula(colunas, linhas.length);
    el.tabuleiro.style.setProperty('--colunas', colunas);
    el.tabuleiro.style.setProperty('--celula', celula + 'px');
    el.tabuleiro.innerHTML = '';

    const peixes = new Map();
    let gatoX = 0;
    let gatoY = 0;
    linhas.forEach((linha, y) => {
      for (let x = 0; x < colunas; x++) {
        const c = linha[x] || '#';
        const casa = document.createElement('div');
        casa.className = 'casa' + ((x + y) % 2 ? ' escura' : '') + (c === '#' ? ' parede' : '');
        el.tabuleiro.appendChild(casa);
        if (c === 'P') {
          const peixe = document.createElement('div');
          peixe.className = 'peixe';
          peixe.innerHTML = SVG_PEIXE;
          peixe.style.transform = mover(x, y, celula);
          el.tabuleiro.appendChild(peixe);
          peixes.set(x + ',' + y, peixe);
        } else if (c === 'G') {
          gatoX = x;
          gatoY = y;
        }
      }
    });

    if (mapa.final) {
      const cama = document.createElement('div');
      cama.className = 'cama';
      cama.innerHTML = SVG_CAMA;
      cama.style.transform = mover(mapa.final[0], mapa.final[1], celula);
      el.tabuleiro.appendChild(cama);
    }

    const gato = document.createElement('div');
    gato.className = 'gato';
    gato.innerHTML = '<span class="rumo"></span>' + SVG_GATO;
    el.tabuleiro.appendChild(gato);

    cena = { gato, peixes, celula, angulo: ANGULO[mapa.direcao || 'leste'] };
    posicionarGato(gatoX, gatoY, true);
    girarGato(cena.angulo, true);

    const variaveis = mapa.variaveis
      ? Object.entries(mapa.variaveis)
          .map(([nome, valor]) => nome + ' = ' + JSON.stringify(valor).replace(/,/g, ', '))
          .join(' · ')
      : '';
    const fala = mapa.fala ? 'precisa miar "' + mapa.fala + '"' : '';
    const cama = mapa.final ? 'termine na caminha' : '';
    el.legenda.textContent = [variaveis, fala, cama].filter(Boolean).join(' · ');
  }

  function mover(x, y, celula) {
    return 'translate(' + x * celula + 'px, ' + y * celula + 'px)';
  }

  function posicionarGato(x, y, instantaneo) {
    const gato = cena.gato;
    if (instantaneo) gato.style.transition = 'none';
    gato.style.transform = mover(x, y, cena.celula);
    if (instantaneo) {
      void gato.offsetWidth;
      gato.style.transition = '';
    }
  }

  function girarGato(angulo, instantaneo) {
    const rumo = cena.gato.querySelector('.rumo');
    if (instantaneo) rumo.style.transition = 'none';
    rumo.style.transform = 'rotate(' + angulo + 'deg)';
    if (instantaneo) {
      void rumo.offsetWidth;
      rumo.style.transition = '';
    }
  }

  function balao(texto, duracao, token) {
    const antigo = cena.gato.querySelector('.balao');
    if (antigo) antigo.remove();
    const caixa = document.createElement('span');
    caixa.className = 'balao';
    caixa.textContent = texto.length > 40 ? texto.slice(0, 39) + '…' : texto;
    cena.gato.appendChild(caixa);
    setTimeout(() => {
      if (token === animacao) caixa.remove();
    }, duracao);
  }

  // ---------- animação ----------

  let animacao = 0;

  function novaAnimacao() {
    animacao += 1;
    return animacao;
  }

  function pararAnimacao() {
    animacao += 1;
  }

  function passo() {
    return el.rapido.checked ? 90 : 260;
  }

  function esperar(ms, token) {
    return new Promise((resolver) => setTimeout(() => resolver(token === animacao), ms));
  }

  /** Reproduz as ações de um mapa. Devolve false se foi interrompida. */
  async function animar(mapa, token) {
    document.documentElement.style.setProperty('--passo', passo() + 'ms');
    for (const acao of mapa.acoes) {
      if (token !== animacao) return false;
      if (acao.t === 'andar') {
        posicionarGato(acao.x, acao.y);
      } else if (acao.t === 'virar') {
        // gira pelo caminho mais curto: o ângulo acumula em vez de voltar a 0
        const alvo = ANGULO[acao.d];
        let diferenca = (alvo - (cena.angulo % 360) + 360) % 360;
        if (diferenca === 270) diferenca = -90;
        cena.angulo += diferenca;
        girarGato(cena.angulo);
      } else if (acao.t === 'pegar') {
        const peixe = cena.peixes.get(acao.x + ',' + acao.y);
        if (peixe) peixe.classList.add('pego');
      } else if (acao.t === 'bater') {
        cena.gato.classList.remove('bateu');
        void cena.gato.offsetWidth;
        cena.gato.classList.add('bateu');
        balao('Ai!', 1400, token);
      } else if (acao.t === 'vazio') {
        balao('Cadê o peixe?', 1600, token);
      } else if (acao.t === 'miar') {
        balao(acao.texto, Math.max(1200, passo() * 5), token);
        if (!(await esperar(passo() * 2, token))) return false;
      }
      if (!(await esperar(passo(), token))) return false;
    }
    if (mapa.erro && !mapa.acoes.some((a) => a.t === 'bater' || a.t === 'vazio')) {
      balao('?!', 1600, token);
    }
    return true;
  }

  // ---------- abas dos mapas ----------

  function desenharAbas() {
    const mapas = NIVEIS[estado.nivel].mapas;
    el.abas.innerHTML = '';
    if (mapas.length < 2) return;
    mapas.forEach((_, i) => {
      const aba = document.createElement('button');
      aba.type = 'button';
      aba.setAttribute('role', 'tab');
      aba.textContent = 'Mapa ' + (i + 1);
      aba.addEventListener('click', () => {
        if (rodando) return;
        pararAnimacao();
        selecionarMapa(i);
      });
      el.abas.appendChild(aba);
    });
  }

  function selecionarMapa(i) {
    mapaAtual = i;
    [...el.abas.children].forEach((aba, j) => aba.setAttribute('aria-selected', String(j === i)));
    desenharMapa(NIVEIS[estado.nivel].mapas[i]);
  }

  function marcarAbas(mapas) {
    [...el.abas.children].forEach((aba, i) => {
      aba.classList.toggle('ok', Boolean(mapas && mapas[i].sucesso));
      aba.classList.toggle('erro', Boolean(mapas && !mapas[i].sucesso));
    });
  }

  // ---------- editor ----------

  function atualizarNumeros(linhaErro) {
    const quantas = el.codigo.value.split('\n').length;
    let html = '';
    for (let i = 1; i <= quantas; i++) {
      html += (i === linhaErro ? '<span class="erro">' + i + '</span>' : i) + '\n';
    }
    el.numeros.innerHTML = html;
    el.codigo.style.height = 'auto';
    el.codigo.style.height = Math.max(220, el.codigo.scrollHeight) + 'px';
  }

  function marcarLinhaErro(linha) {
    atualizarNumeros(linha);
  }

  function inserir(texto) {
    // execCommand mantém o desfazer (Ctrl+Z) funcionando; o setRangeText é o plano B
    if (!document.execCommand('insertText', false, texto)) {
      el.codigo.setRangeText(texto, el.codigo.selectionStart, el.codigo.selectionEnd, 'end');
    }
  }

  el.codigo.addEventListener('keydown', (evento) => {
    const area = el.codigo;
    if (evento.key === 'Enter' && (evento.ctrlKey || evento.metaKey)) {
      evento.preventDefault();
      rodar();
      return;
    }
    if (evento.key === 'Tab' && !evento.ctrlKey && !evento.altKey && !evento.metaKey) {
      const inicioLinha = area.value.lastIndexOf('\n', area.selectionStart - 1) + 1;
      if (evento.shiftKey) {
        evento.preventDefault();
        const espacos = area.value.slice(inicioLinha).match(/^ {1,4}/);
        if (espacos) {
          const cursor = area.selectionStart;
          area.setSelectionRange(inicioLinha, inicioLinha + espacos[0].length);
          inserir('');
          area.setSelectionRange(Math.max(inicioLinha, cursor - espacos[0].length), Math.max(inicioLinha, cursor - espacos[0].length));
        }
      } else if (area.selectionStart === area.selectionEnd) {
        evento.preventDefault();
        inserir('    ');
      }
      return;
    }
    if (evento.key === 'Enter' && !evento.shiftKey) {
      // mantém o recuo da linha e acrescenta 4 espaços depois de ':'
      evento.preventDefault();
      const antes = area.value.slice(0, area.selectionStart);
      const linha = antes.slice(antes.lastIndexOf('\n') + 1);
      let recuo = linha.match(/^ */)[0];
      if (/:\s*$/.test(linha)) recuo += '    ';
      inserir('\n' + recuo);
    }
  });

  el.codigo.addEventListener('input', () => {
    atualizarNumeros(null);
    salvarRespostaDepois();
  });

  let salvarDepois = null;
  function salvarRespostaDepois() {
    clearTimeout(salvarDepois);
    salvarDepois = setTimeout(salvarResposta, 400);
  }

  function salvarResposta() {
    estado.respostas[idAtual()] = el.codigo.value;
    salvar();
  }

  // ---------- fases ----------

  function abrirNivel(indice) {
    pararAnimacao();
    if (rodando) {
      // descarta a execução em andamento: o resultado seria de outra fase
      clearTimeout(relogio);
      trabalhador.terminate();
      rodando = false;
      criarTrabalhador();
    }
    estado.nivel = indice;
    salvar();
    const nivel = NIVEIS[indice];

    el.numero.textContent = indice + 1;
    el.total.textContent = total;
    el.anterior.disabled = indice === 0;
    el.seguinte.disabled = indice === total - 1;
    el.conceito.textContent = 'Fase ' + (indice + 1) + ' · ' + nivel.conceito;
    el.titulo.textContent = nivel.titulo;
    el.texto.innerHTML = nivel.texto;
    desenharRequisitos(null);

    el.codigo.value = estado.respostas[nivel.id] ?? nivel.inicial;
    atualizarNumeros(null);
    el.resultado.className = 'resultado';
    el.resultado.innerHTML = '';
    el.console.textContent = '';
    el.proximo.hidden = !estado.resolvidos.includes(nivel.id) || indice === total - 1;
    atualizarBotaoSolucao();

    desenharAbas();
    selecionarMapa(0);
    desenharMenu();
    fecharMenu();
    document.title = 'Miau.py · ' + nivel.titulo;
  }

  function desenharMenu() {
    el.lista.innerHTML = '';
    NIVEIS.forEach((nivel, i) => {
      const item = document.createElement('li');
      if (estado.resolvidos.includes(nivel.id)) item.className = 'feito';
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-current', String(i === estado.nivel));
      botao.innerHTML =
        '<span class="num">' + (i + 1) + '</span><span>' + escapar(nivel.titulo) + '<small>' + escapar(nivel.conceito) + '</small></span>';
      botao.addEventListener('click', () => abrirNivel(i));
      item.appendChild(botao);
      el.lista.appendChild(item);
    });
  }

  function fecharMenu() {
    el.menu.hidden = true;
    el.nivelAtual.setAttribute('aria-expanded', 'false');
  }

  el.nivelAtual.addEventListener('click', () => {
    const abrir = el.menu.hidden;
    el.menu.hidden = !abrir;
    el.nivelAtual.setAttribute('aria-expanded', String(abrir));
  });

  document.addEventListener('click', (evento) => {
    if (!el.menu.hidden && !el.menu.contains(evento.target) && !el.nivelAtual.contains(evento.target)) fecharMenu();
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      fecharMenu();
      el.vitoria.hidden = true;
    }
  });

  el.anterior.addEventListener('click', () => abrirNivel(estado.nivel - 1));
  el.seguinte.addEventListener('click', () => abrirNivel(estado.nivel + 1));
  el.proximo.addEventListener('click', () => abrirNivel(estado.nivel + 1));
  el.rodar.addEventListener('click', rodar);

  el.recomecar.addEventListener('click', () => {
    el.codigo.value = NIVEIS[estado.nivel].inicial;
    salvarResposta();
    atualizarNumeros(null);
    el.codigo.focus();
  });

  el.solucao.addEventListener('click', () => {
    const atual = el.codigo.value.trim();
    if (atual && atual !== NIVEIS[estado.nivel].inicial.trim() && !confirm('Trocar o seu código pela solução?')) return;
    el.codigo.value = NIVEIS[estado.nivel].solucao;
    salvarResposta();
    atualizarNumeros(null);
  });

  el.apagar.addEventListener('click', () => {
    if (!confirm('Apagar o progresso e os códigos de todas as fases?')) return;
    estado = estadoNovo();
    salvar();
    abrirNivel(0);
  });

  el.fecharVitoria.addEventListener('click', () => {
    el.vitoria.hidden = true;
  });

  let redimensionar = null;
  window.addEventListener('resize', () => {
    clearTimeout(redimensionar);
    redimensionar = setTimeout(() => {
      if (!rodando) {
        pararAnimacao();
        selecionarMapa(mapaAtual);
      }
    }, 150);
  });

  // ---------- utilidades ----------

  function escapar(texto) {
    return String(texto).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }

  function anunciar(texto) {
    el.anuncio.textContent = '';
    setTimeout(() => {
      el.anuncio.textContent = texto;
    }, 50);
  }

  const SVG_GATO =
    '<svg viewBox="0 0 40 36" aria-hidden="true">' +
    '<path class="corpo" d="M4 15 6 1l9.5 7.2Q20 6.8 24.5 8.2L34 1l2 14q3 5.5 0 11-6 9-16 9T4 26q-3-5.5 0-11Z"/>' +
    '<ellipse class="olho" cx="13.5" cy="19.5" rx="3.1" ry="3.7"/><ellipse class="olho" cx="26.5" cy="19.5" rx="3.1" ry="3.7"/>' +
    '<ellipse class="pupila" cx="13.5" cy="19.8" rx="1.1" ry="2.7"/><ellipse class="pupila" cx="26.5" cy="19.8" rx="1.1" ry="2.7"/>' +
    '<path class="focinho" d="M18 25.2h4l-2 2.3z"/></svg>';

  const SVG_CAMA =
    '<svg viewBox="0 0 40 40" aria-hidden="true">' +
    '<ellipse cx="20" cy="22" rx="18" ry="14" fill="#7d5ba6"/>' +
    '<ellipse cx="20" cy="22" rx="12.5" ry="9" fill="#b79ad8"/>' +
    '<path d="M10 20q10-5 20 0" stroke="#d9c6ee" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';

  const SVG_PEIXE =
    '<svg viewBox="0 0 40 24" aria-hidden="true">' +
    '<path fill="#ff8a5b" d="M28 12 38 3v18z"/>' +
    '<path fill="#ff9e6e" d="M2 12C8 2 22 0 31 12 22 24 8 22 2 12Z"/>' +
    '<path fill="#ffc2a1" d="M15 6c3 3 3 9 0 12" stroke="#ffc2a1" stroke-width="1.5"/>' +
    '<circle cx="9" cy="10" r="2" fill="#1c2233"/></svg>';

  // ---------- começo ----------

  criarTrabalhador();
  abrirNivel(estado.nivel);
})();
