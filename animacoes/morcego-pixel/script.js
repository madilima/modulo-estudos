/*
  Morcego em pixel art

  Cada quadro do morcego é desenhado em texto: um caractere é um pixel.
  O script só transforma esses desenhos em listas de box-shadow e monta o
  @keyframes "bater"; quem anima é o CSS, com steps(1) para os quadros
  trocarem de uma vez, sem transição entre eles.

    #  corpo      +  sombra      o  olho      (espaço)  vazio
*/
(function () {
  'use strict';

  const CORES = {
    '#': '#17161f',
    '+': '#4d4a6b',
    'o': '#ffffff',
  };

  const QUADROS = {
    cima: [
      '        +                                         ',
      '                                                  ',
      '          +                                       ',
      '          #+#                        #+           ',
      '           ####                    ####           ',
      '           +####                  ####+      #    ',
      '        +########                ########++       ',
      '       ++########                ########++       ',
      '      +  #########              #########         ',
      '         +########              ########+ +       ',
      '        +#########  #        #  #########+        ',
      '       +##########  ##      ##  ##########+       ',
      '      ++++######## ############ ########++++ #    ',
      '          ##############################          ',
      '          +#########oo######oo#########+          ',
      '         +##########oo######oo##########+         ',
      '         +++####++##############++####+++         ',
      '            +##+   ############   +##+            ',
      '             #+    +##########+    +#             ',
      '             +      +########+      +             ',
      '                     +######+                     ',
      '                      ++##++                      ',
      '                       #  #                       ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
    ],
    meio: [
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '      ######        #        #        ######      ',
      '#  ###########      ##      ##      ###########   ',
      ' # ++###########   ############   ###########++   ',
      '     ############ ############## ############     ',
      '    ################oo######oo################    ',
      '    +###############oo######oo###############+    ',
      '    #++####################################++#    ',
      '   ++  ####################################  ++   ',
      '       +##+########+##########+########+##+       ',
      '   +   ##+ ######## +########+ ######## +##  #    ',
      '       ++  +###++++  +######+  ++++###+  ++ #     ',
      '       +    +#+       ++##++       +#+    +       ',
      '            ++         #  #         ++   #        ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
    ],
    baixo: [
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                                                  ',
      '                    #        #                    ',
      '                    ##      ##                    ',
      '                   ############                   ',
      '                  ##############                  ',
      '                  ##oo######oo##                  ',
      '                # ##oo######oo## #                ',
      '              +####################+              ',
      '             +######################+             ',
      '           ########+##########+########           ',
      '          ##########+########+##########          ',
      '         ############+######+############         ',
      '        ############# ++##++ #############        ',
      '        +############  #  #  ############+        ',
      '        ##########++++      ++++##########        ',
      '        +#########              #########+        ',
      '        ######+###              ###+######        ',
      '       ++++### ++#            + #++ ###+++ +      ',
      '       +#  +##   +              +   ##+   +       ',
      '        +   ++                      ++   +        ',
      '                                                  ',
      '                                                  ',
      '                                     #            ',
    ],
  };

  // A ordem da batida: asas sobem, abrem, descem e abrem de novo.
  const SEQUENCIA = ['cima', 'meio', 'baixo', 'meio'];

  // Um quadro vira "x y desfoque espalhamento cor" para cada pixel pintado.
  // Tudo começa em 1 porque a sombra na posição 0 0 ficaria escondida atrás
  // do elemento. O espalhamento de 0.04em faz cada pixel encostar um tiquinho
  // no vizinho; sem ele aparecem linhas finas entre os pixels com zoom.
  function sombras(quadro) {
    const lista = [];
    quadro.forEach(function (linha, y) {
      for (let x = 0; x < linha.length; x++) {
        const cor = CORES[linha[x]];
        if (cor) lista.push(`${x + 1}em ${y + 1}em 0 0.04em ${cor}`);
      }
    });
    return lista.join(', ');
  }

  const passo = 100 / SEQUENCIA.length;
  const etapas = SEQUENCIA.map(function (nome, i) {
    return `${(i * passo).toFixed(2)}% { box-shadow: ${sombras(QUADROS[nome])}; }`;
  });
  etapas.push(`100% { box-shadow: ${sombras(QUADROS[SEQUENCIA[0]])}; }`);

  const estilo = document.createElement('style');
  estilo.textContent = `@keyframes bater { ${etapas.join(' ')} }`;
  document.head.appendChild(estilo);

  const primeiro = QUADROS[SEQUENCIA[0]];
  const raiz = document.documentElement.style;
  raiz.setProperty('--largura', primeiro[0].length);
  raiz.setProperty('--altura', primeiro.length);
})();
