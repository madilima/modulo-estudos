/*
  Café com Bug — a tela.

  Progresso em localStorage, chave 'cafe-com-bug:v1':
    { nivel, resolvidos: [índices], primeira: [índices acertados sem errar] }
  O Caderno Tech lê o tamanho de `resolvidos` para mostrar o progresso.
*/
(() => {
  'use strict';

  const CHAVE = 'cafe-com-bug:v1';
  const total = DESAFIOS.length;
  const LETRAS = 'ABCD';

  const $ = (id) => document.getElementById(id);
  const el = {
    resolvidos: $('resolvidos'),
    total: $('total'),
    medidor: $('cafe-medidor'),
    numero: $('numero'),
    anterior: $('anterior'),
    seguinte: $('seguinte'),
    nivelAtual: $('nivel-atual'),
    menu: $('menu-niveis'),
    lista: $('lista-niveis'),
    apagar: $('apagar'),
    cartao: document.querySelector('.cartao'),
    modo: $('modo'),
    conceito: $('conceito'),
    titulo: $('titulo'),
    pedido: $('pedido'),
    linhas: $('linhas'),
    sintoma: $('sintoma'),
    etapaOpcoes: $('etapa-opcoes'),
    pergunta: $('pergunta'),
    opcoes: $('opcoes'),
    aviso: $('aviso'),
    explicacao: $('explicacao'),
    textoExplicacao: $('texto-explicacao'),
    correcao: $('correcao'),
    codigoCorrigido: $('codigo-corrigido'),
    proximo: $('proximo'),
    vitoria: $('vitoria'),
    vitoriaPrimeira: $('vitoria-primeira'),
    fecharVitoria: $('fechar-vitoria'),
    anuncio: $('anuncio'),
  };

  // ---------- progresso ----------

  function estadoNovo() {
    return { nivel: 0, resolvidos: [], primeira: [] };
  }

  function carregar() {
    const estado = estadoNovo();
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      if (salvo && typeof salvo === 'object') {
        const valido = (n) => Number.isInteger(n) && n >= 0 && n < total;
        if (valido(salvo.nivel)) estado.nivel = salvo.nivel;
        if (Array.isArray(salvo.resolvidos)) estado.resolvidos = salvo.resolvidos.filter(valido);
        if (Array.isArray(salvo.primeira)) estado.primeira = salvo.primeira.filter(valido);
      }
    } catch {
      // sem progresso salvo
    }
    return estado;
  }

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch {
      // o jogo segue sem lembrar o progresso
    }
  }

  let estado = carregar();

  // ---------- realce de sintaxe (Java) ----------

  const PALAVRAS = new Set(
    ('abstract boolean break byte case catch char class continue default do double else enum extends final ' +
      'finally float for if implements import instanceof int interface long new null package private protected ' +
      'public record return short static super switch this throw throws true false try var void while')
      .split(' '),
  );

  const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(@\w+)|\b(\d+(?:\.\d+)?[LlDdFf]?)\b|\b([A-Za-z_]\w*)\b/g;

  function realcar(linha) {
    let html = '';
    let ultimo = 0;
    linha.replace(TOKEN, (trecho, comentario, texto, caractere, anotacao, numero, palavra, posicao) => {
      html += escapar(linha.slice(ultimo, posicao));
      let classe = null;
      if (comentario) classe = 't-comentario';
      else if (texto || caractere) classe = 't-texto';
      else if (anotacao) classe = 't-anotacao';
      else if (numero) classe = 't-numero';
      else if (PALAVRAS.has(palavra)) classe = 't-palavra';
      else if (/^[A-Z]/.test(palavra)) classe = 't-tipo';
      html += classe ? '<span class="' + classe + '">' + escapar(trecho) + '</span>' : escapar(trecho);
      ultimo = posicao + trecho.length;
      return trecho;
    });
    return html + escapar(linha.slice(ultimo));
  }

  // ---------- desafio atual ----------

  let atual = null; // { d, etapa: 'linha' | 'opcao' | 'motivo' | 'feito', erros }

  /** Número (1, 2, ...) da linha que contém o trecho. */
  function linhaDe(codigo, trecho) {
    return codigo.split('\n').findIndex((l) => l.includes(trecho)) + 1;
  }

  function abrir(indice) {
    estado.nivel = indice;
    salvar();
    const d = DESAFIOS[indice];
    atual = { d, etapa: d.tipo === 'bug' ? 'linha' : 'opcao', erros: 0 };

    el.numero.textContent = (indice + 1) + ' de ' + total;
    el.anterior.disabled = indice === 0;
    el.seguinte.disabled = indice === total - 1;
    el.modo.textContent = d.tipo === 'bug' ? 'Caça ao bug' : 'Qual é a saída?';
    el.modo.classList.toggle('bug', d.tipo === 'bug');
    el.conceito.textContent = d.conceito;
    el.titulo.textContent = d.titulo;
    el.pedido.textContent = pedido(d);
    el.aviso.className = 'aviso';
    el.aviso.textContent = '';
    el.explicacao.hidden = true;
    el.correcao.hidden = d.tipo !== 'bug';
    el.correcao.open = false;

    desenharCodigo(d);
    desenharSintoma(d);

    if (d.tipo === 'saida') {
      el.etapaOpcoes.hidden = false;
      desenharOpcoes(d.opcoes, d.correta, 'O que aparece no console?', true);
    } else {
      el.etapaOpcoes.hidden = true;
    }

    desenharMenu();
    fecharMenu();
    document.title = 'Café com Bug · ' + d.titulo;
  }

  function pedido(d) {
    if (d.tipo === 'saida') return 'Leia o programa com calma e escolha exatamente o que ele imprime.';
    if (d.categoria === 'compilacao') return 'Este programa nem compila. Clique na linha que o compilador recusa.';
    if (d.categoria === 'execucao') return 'Este programa compila, mas para no meio. Clique na linha que causa o problema.';
    return 'Este programa roda até o fim, mas imprime a coisa errada. Clique na linha do bug.';
  }

  function desenharSintoma(d) {
    if (d.tipo !== 'bug') {
      el.sintoma.hidden = true;
      return;
    }
    let html;
    if (d.categoria === 'compilacao') {
      html = '<p>Ao compilar:</p><pre>$ javac Main.java\nMain.java: error: ...\n1 error</pre>';
    } else if (d.categoria === 'execucao') {
      const pacote = d.excecao === 'ConcurrentModificationException' ? 'java.util.' : 'java.lang.';
      html = '<p>Ao rodar:</p><pre>$ java Main\nException in thread "main" ' + pacote + escapar(d.excecao) + '</pre>';
    } else {
      html =
        '<p>Ao rodar, imprime:</p><pre>' + escapar(d.obtido) + '</pre>' +
        '<p style="margin-top:8px">Mas deveria imprimir:</p><pre>' + escapar(d.esperado) + '</pre>';
    }
    el.sintoma.innerHTML = html;
    el.sintoma.hidden = false;
  }

  function desenharCodigo(d) {
    const clicavel = d.tipo === 'bug' && atual.etapa === 'linha';
    el.cartao.classList.toggle('clicavel', clicavel);
    el.linhas.innerHTML = '';
    d.codigo.split('\n').forEach((linha, i) => {
      const item = document.createElement('li');
      const conteudo = document.createElement(clicavel ? 'button' : 'span');
      if (clicavel) {
        conteudo.type = 'button';
        conteudo.setAttribute('aria-label', 'Linha ' + (i + 1) + ': ' + (linha.trim() || 'vazia'));
        conteudo.addEventListener('click', () => escolherLinha(i + 1, item));
      }
      conteudo.innerHTML = realcar(linha) || ' ';
      item.appendChild(conteudo);
      el.linhas.appendChild(item);
    });
  }

  // ---------- caça ao bug: a linha ----------

  function escolherLinha(numero, item) {
    if (atual.etapa !== 'linha') return;
    const d = atual.d;
    const aceitas = [d.bug, ...(d.tambem || [])].map((t) => linhaDe(d.codigo, t));
    const sintoma = d.sintoma ? linhaDe(d.codigo, d.sintoma) : 0;

    [...el.linhas.children].forEach((li) => li.classList.remove('errada', 'pista'));

    if (aceitas.includes(numero)) {
      atual.etapa = 'motivo';
      desenharCodigo(d);
      el.linhas.children[linhaDe(d.codigo, d.bug) - 1].classList.add('certa');
      if (numero !== aceitas[0]) el.linhas.children[numero - 1].classList.add('certa');
      avisar('certo', 'Isso, o problema está aí! Agora: por quê?');
      el.etapaOpcoes.hidden = false;
      desenharOpcoes(d.motivos, d.motivo, 'Por que essa linha está errada?', false);
      el.opcoes.querySelector('button').focus();
    } else if (numero === sintoma) {
      item.classList.add('pista');
      avisar('pista', 'É aqui que o erro aparece, mas a causa está em outra linha. O que fez o programa chegar até aqui assim?');
    } else {
      atual.erros += 1;
      item.classList.add('errada');
      avisar('erro', 'Não é nessa linha. Tente outra.');
    }
  }

  // ---------- alternativas ----------

  function desenharOpcoes(opcoes, correta, pergunta, comoCodigo) {
    el.pergunta.textContent = pergunta;
    el.opcoes.innerHTML = '';
    opcoes.forEach((texto, i) => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'opcao' + (comoCodigo ? '' : ' motivo');
      const letra = '<span class="letra" aria-hidden="true">' + LETRAS[i] + '</span>';
      botao.innerHTML = letra + (comoCodigo ? '<pre>' + escapar(texto) + '</pre>' : '<span>' + escapar(texto) + '</span>');
      botao.setAttribute('aria-label', 'Opção ' + LETRAS[i] + ': ' + texto.replace(/\n/g, ', '));
      botao.addEventListener('click', () => escolherOpcao(botao, i === correta));
      el.opcoes.appendChild(botao);
    });
  }

  function escolherOpcao(botao, certa) {
    if (atual.etapa === 'feito' || botao.disabled) return;
    if (certa) {
      botao.classList.add('certa');
      [...el.opcoes.children].forEach((b) => {
        b.disabled = true;
      });
      concluir();
    } else {
      atual.erros += 1;
      botao.classList.add('errada');
      botao.disabled = true;
      avisar('erro', 'Não é essa. Releia o código e tente outra.');
    }
  }

  function concluir() {
    const indice = estado.nivel;
    const d = atual.d;
    atual.etapa = 'feito';
    const primeiraVez = !estado.resolvidos.includes(indice);
    if (primeiraVez) estado.resolvidos.push(indice);
    if (atual.erros === 0 && !estado.primeira.includes(indice)) estado.primeira.push(indice);
    salvar();

    avisar('certo', atual.erros === 0 ? 'Acertou de primeira!' : 'Acertou!');
    el.textoExplicacao.innerHTML = d.explicacao;
    if (d.tipo === 'bug') el.codigoCorrigido.innerHTML = d.corrigido.split('\n').map(realcar).join('\n');
    el.explicacao.hidden = false;
    el.proximo.hidden = indice === total - 1;
    atualizarProgresso();
    desenharMenu();
    if (primeiraVez && estado.resolvidos.length === total) {
      el.vitoriaPrimeira.textContent =
        'Acertos de primeira: ' + estado.primeira.length + ' de ' + total + '.';
      el.vitoria.hidden = false;
    }
  }

  function avisar(tipo, texto) {
    el.aviso.className = 'aviso ' + tipo;
    el.aviso.textContent = texto;
  }

  // ---------- progresso e menu ----------

  function atualizarProgresso() {
    const feitos = estado.resolvidos.length;
    el.resolvidos.textContent = feitos;
    el.total.textContent = total;
    // a xícara (de y=10 a y=30) enche de baixo para cima
    const altura = (20 * feitos) / total;
    el.medidor.setAttribute('y', String(30 - altura));
    el.medidor.setAttribute('height', String(altura));
  }

  function desenharMenu() {
    el.lista.innerHTML = '';
    DESAFIOS.forEach((d, i) => {
      const item = document.createElement('li');
      if (estado.resolvidos.includes(i)) item.className = 'feito';
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-current', String(i === estado.nivel));
      botao.innerHTML =
        '<span class="num">' + (i + 1) + '</span><span>' + escapar(d.titulo) +
        '<small>' + (d.tipo === 'bug' ? 'Caça ao bug' : 'Qual é a saída?') + ' · ' + escapar(d.conceito) + '</small></span>';
      botao.addEventListener('click', () => abrir(i));
      item.appendChild(botao);
      el.lista.appendChild(item);
    });
  }

  function fecharMenu() {
    el.menu.hidden = true;
    el.nivelAtual.setAttribute('aria-expanded', 'false');
  }

  el.nivelAtual.addEventListener('click', () => {
    const abrirMenu = el.menu.hidden;
    el.menu.hidden = !abrirMenu;
    el.nivelAtual.setAttribute('aria-expanded', String(abrirMenu));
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

  el.anterior.addEventListener('click', () => abrir(estado.nivel - 1));
  el.seguinte.addEventListener('click', () => abrir(estado.nivel + 1));
  el.proximo.addEventListener('click', () => {
    abrir(estado.nivel + 1);
    window.scrollTo({ top: 0 });
  });

  el.apagar.addEventListener('click', () => {
    if (!confirm('Apagar o progresso de todos os desafios?')) return;
    estado = estadoNovo();
    salvar();
    atualizarProgresso();
    abrir(0);
  });

  el.fecharVitoria.addEventListener('click', () => {
    el.vitoria.hidden = true;
  });

  // ---------- utilidades ----------

  function escapar(texto) {
    return String(texto).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }

  // ---------- começo ----------

  atualizarProgresso();
  abrir(estado.nivel);
})();
