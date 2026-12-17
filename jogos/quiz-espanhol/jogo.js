/*
  ¡Olé! Quiz de espanhol — a tela.

  Progresso em localStorage, chave 'quiz-espanhol:v1':
    { resolvidos: [ids acertados pelo menos uma vez], recorde: melhor % numa rodada, temas: [temas marcados] }
  O Caderno Tech lê o tamanho de `resolvidos` para mostrar o progresso no Playground.
*/
(() => {
  'use strict';

  const CHAVE = 'quiz-espanhol:v1';
  const total = PERGUNTAS.length;
  const idsValidos = new Set(PERGUNTAS.map((p) => p.id));

  const $ = (id) => document.getElementById(id);

  // ---------- progresso salvo ----------

  function carregar() {
    const estado = { resolvidos: [], recorde: 0, temas: Object.keys(TEMAS) };
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      if (salvo && typeof salvo === 'object') {
        if (Array.isArray(salvo.resolvidos)) estado.resolvidos = salvo.resolvidos.filter((id) => idsValidos.has(id));
        if (Number.isFinite(salvo.recorde)) estado.recorde = Math.min(100, Math.max(0, salvo.recorde));
        if (Array.isArray(salvo.temas)) {
          const temas = salvo.temas.filter((tema) => TEMAS[tema]);
          if (temas.length) estado.temas = temas;
        }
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

  // ---------- utilidades ----------

  function embaralhar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function mostrar(tela) {
    for (const id of ['tela-inicio', 'tela-pergunta', 'tela-fim']) $(id).hidden = id !== tela;
    window.scrollTo({ top: 0 });
  }

  function atualizarPlacar() {
    const partes = [estado.resolvidos.length + ' de ' + total + ' perguntas dominadas'];
    if (estado.recorde) partes.push('recorde: ' + estado.recorde + '%');
    $('placar-geral').textContent = partes.join(' · ');
  }

  // ---------- tela inicial ----------

  const marcados = new Set(estado.temas);

  function desenharTemas() {
    const caixa = $('temas');
    caixa.textContent = '';
    for (const [chave, tema] of Object.entries(TEMAS)) {
      const doTema = PERGUNTAS.filter((p) => p.tema === chave);
      const feitas = doTema.filter((p) => estado.resolvidos.includes(p.id)).length;
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'tema-chip';
      botao.setAttribute('aria-pressed', String(marcados.has(chave)));
      botao.innerHTML = '<span></span><small></small>';
      botao.firstChild.textContent = tema.nome;
      botao.lastChild.textContent = feitas + '/' + doTema.length;
      botao.title = 'Aula ' + tema.aula;
      botao.addEventListener('click', () => {
        if (marcados.has(chave)) marcados.delete(chave);
        else marcados.add(chave);
        botao.setAttribute('aria-pressed', String(marcados.has(chave)));
        $('aviso-temas').hidden = true;
      });
      caixa.appendChild(botao);
    }
  }

  $('marcar-todos').addEventListener('click', () => {
    Object.keys(TEMAS).forEach((tema) => marcados.add(tema));
    desenharTemas();
  });
  $('desmarcar-todos').addEventListener('click', () => {
    marcados.clear();
    desenharTemas();
  });

  $('comecar').addEventListener('click', () => {
    if (!marcados.size) {
      $('aviso-temas').hidden = false;
      return;
    }
    estado.temas = [...marcados];
    salvar();
    const tamanho = Number(document.querySelector('input[name="tamanho"]:checked').value);
    const doTema = PERGUNTAS.filter((p) => marcados.has(p.tema));
    // As ainda não dominadas vêm primeiro, para a rodada ensinar algo novo.
    const novas = embaralhar(doTema.filter((p) => !estado.resolvidos.includes(p.id)));
    const vistas = embaralhar(doTema.filter((p) => estado.resolvidos.includes(p.id)));
    const fila = novas.concat(vistas);
    comecarRodada(embaralhar(tamanho ? fila.slice(0, tamanho) : fila));
  });

  // ---------- rodada ----------

  let rodada = null;

  function comecarRodada(perguntas) {
    rodada = { perguntas, atual: 0, acertos: 0, sequencia: 0, melhorSequencia: 0, erros: [], respondida: false };
    mostrar('tela-pergunta');
    desenharPergunta();
  }

  function desenharPergunta() {
    const pergunta = rodada.perguntas[rodada.atual];
    const n = rodada.perguntas.length;
    rodada.respondida = false;
    rodada.opcoes = embaralhar(pergunta.opcoes.map((texto, i) => ({ texto, certa: i === 0 })));

    $('contador').textContent = 'Pergunta ' + (rodada.atual + 1) + ' de ' + n;
    $('barra').style.width = (rodada.atual / n) * 100 + '%';
    $('sequencia').textContent = rodada.sequencia >= 2 ? '🔥 ' + rodada.sequencia + ' seguidas' : '';
    $('tema-atual').textContent = TEMAS[pergunta.tema].nome;

    // A lacuna "___" vira um traço destacado; o resto entra como texto.
    const frase = $('frase');
    frase.textContent = '';
    pergunta.frase.split('___').forEach((pedaco, i) => {
      if (i > 0) {
        const lacuna = document.createElement('span');
        lacuna.className = 'lacuna';
        lacuna.textContent = ' ';
        lacuna.setAttribute('aria-label', 'lacuna');
        frase.appendChild(lacuna);
      }
      frase.appendChild(document.createTextNode(pedaco));
    });

    const caixa = $('opcoes');
    caixa.textContent = '';
    rodada.opcoes.forEach((opcao, i) => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'opcao';
      botao.innerHTML = '<span class="opcao__tecla" aria-hidden="true"></span><span></span>';
      botao.firstChild.textContent = String(i + 1);
      botao.lastChild.textContent = opcao.texto;
      botao.addEventListener('click', () => responder(i));
      caixa.appendChild(botao);
    });

    $('retorno').hidden = true;
    $('proxima').hidden = true;
    caixa.querySelector('button').focus();
  }

  function responder(escolha) {
    if (rodada.respondida) return;
    rodada.respondida = true;
    const pergunta = rodada.perguntas[rodada.atual];
    const acertou = rodada.opcoes[escolha].certa;

    const botoes = $('opcoes').querySelectorAll('.opcao');
    botoes.forEach((botao, i) => {
      botao.disabled = true;
      if (rodada.opcoes[i].certa) botao.classList.add('opcao--certa');
      else if (i === escolha) botao.classList.add('opcao--errada');
      else botao.classList.add('opcao--apagada');
    });

    // Na lacuna aparece a resposta certa.
    const lacuna = $('frase').querySelector('.lacuna');
    if (lacuna) lacuna.textContent = pergunta.opcoes[0];

    if (acertou) {
      rodada.acertos++;
      rodada.sequencia++;
      rodada.melhorSequencia = Math.max(rodada.melhorSequencia, rodada.sequencia);
      if (!estado.resolvidos.includes(pergunta.id)) estado.resolvidos.push(pergunta.id);
      salvar();
    } else {
      rodada.sequencia = 0;
      rodada.erros.push({ pergunta, escolhida: rodada.opcoes[escolha].texto });
    }

    const elogios = ['¡Muy bien!', '¡Correcto!', '¡Genial!', '¡Perfecto!', '¡Eso es!'];
    $('retorno-titulo').textContent = acertou
      ? elogios[Math.floor(Math.random() * elogios.length)]
      : 'Casi… a resposta é «' + pergunta.opcoes[0] + '»';
    $('retorno-texto').textContent = pergunta.explica;
    $('retorno').classList.toggle('retorno--errou', !acertou);
    $('retorno').hidden = false;
    $('sequencia').textContent = rodada.sequencia >= 2 ? '🔥 ' + rodada.sequencia + ' seguidas' : '';

    const ultima = rodada.atual === rodada.perguntas.length - 1;
    $('proxima').textContent = ultima ? 'Ver resultado →' : 'Siguiente →';
    $('proxima').hidden = false;
    $('proxima').focus();
    atualizarPlacar();
  }

  function avancar() {
    if (!rodada || !rodada.respondida) return;
    if (rodada.atual < rodada.perguntas.length - 1) {
      rodada.atual++;
      desenharPergunta();
    } else {
      terminar();
    }
  }

  $('proxima').addEventListener('click', avancar);
  $('sair').addEventListener('click', () => {
    rodada = null;
    voltarAoInicio();
  });

  document.addEventListener('keydown', (evento) => {
    if ($('tela-pergunta').hidden || !rodada || evento.ctrlKey || evento.metaKey || evento.altKey) return;
    if (!rodada.respondida && /^[1-4]$/.test(evento.key)) {
      evento.preventDefault();
      responder(Number(evento.key) - 1);
    } else if (rodada.respondida && evento.key === 'Enter' && document.activeElement !== $('sair')) {
      evento.preventDefault();
      avancar();
    }
  });

  // ---------- resultado ----------

  function terminar() {
    const n = rodada.perguntas.length;
    const nota = Math.round((rodada.acertos / n) * 100);
    $('barra').style.width = '100%';

    // O recorde só vale para rodadas de pelo menos 10 perguntas.
    const novoRecorde = n >= 10 && nota > estado.recorde;
    if (novoRecorde) estado.recorde = nota;
    salvar();
    atualizarPlacar();

    const [medalha, titulo] =
      nota === 100 ? ['🏆', '¡Perfecto! Acertou tudo.'] :
      nota >= 80 ? ['🥇', '¡Muy bien!'] :
      nota >= 60 ? ['🥈', '¡Bien! Falta pouco.'] :
      ['📚', 'Vale repassar a aula.'];
    $('medalha').textContent = medalha;
    $('fim-titulo').textContent = titulo;

    const partes = [rodada.acertos + ' de ' + n + ' certas (' + nota + '%)'];
    if (rodada.melhorSequencia >= 3) partes.push('melhor sequência: ' + rodada.melhorSequencia);
    if (novoRecorde) partes.push('novo recorde!');
    $('fim-texto').textContent = partes.join(' · ');

    const revisao = $('revisao');
    revisao.textContent = '';
    if (rodada.erros.length) {
      const titulo = document.createElement('h3');
      titulo.textContent = 'Para revisar';
      revisao.appendChild(titulo);
      for (const { pergunta, escolhida } of rodada.erros) {
        const item = document.createElement('div');
        item.className = 'erro-item';
        item.innerHTML = '<strong lang="es"></strong><p>Você marcou <span lang="es"></span> · certa: <span class="certa" lang="es"></span></p><p></p>';
        item.querySelector('strong').textContent = pergunta.frase.replace('___', '___');
        const spans = item.querySelectorAll('p span');
        spans[0].textContent = '«' + escolhida + '»';
        spans[1].textContent = '«' + pergunta.opcoes[0] + '»';
        item.lastChild.textContent = pergunta.explica + ' (' + TEMAS[pergunta.tema].nome + ', aula ' + TEMAS[pergunta.tema].aula + ')';
        revisao.appendChild(item);
      }
    }
    $('refazer-erros').hidden = !rodada.erros.length;
    mostrar('tela-fim');
    $('de-novo').focus();
  }

  $('de-novo').addEventListener('click', () => $('comecar').click());
  $('refazer-erros').addEventListener('click', () => comecarRodada(embaralhar(rodada.erros.map((erro) => erro.pergunta))));
  $('voltar').addEventListener('click', voltarAoInicio);

  function voltarAoInicio() {
    desenharTemas();
    mostrar('tela-inicio');
  }

  $('zerar').addEventListener('click', () => {
    if (!confirm('Apagar o progresso e o recorde do quiz?')) return;
    estado = { resolvidos: [], recorde: 0, temas: Object.keys(TEMAS) };
    marcados.clear();
    estado.temas.forEach((tema) => marcados.add(tema));
    salvar();
    atualizarPlacar();
    voltarAoInicio();
  });

  // ---------- começo ----------

  desenharTemas();
  atualizarPlacar();
})();
