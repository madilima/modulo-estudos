/*
  Banco de perguntas do Quiz de Espanhol.

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de idiomas/espanhol/ (o número da aula aparece em TEMAS).
*/
const TEMAS = {
  articulos: { nome: 'Artigos', aula: '01 e 02' },
  demostrativos: { nome: 'Demonstrativos e possessivos', aula: '03 e 04' },
  presente: { nome: 'Presente', aula: '07' },
  reflexivos: { nome: 'Verbos reflexivos', aula: '08' },
  gustar: { nome: 'Verbos como gustar', aula: '09' },
  indefinido: { nome: 'Pretérito indefinido', aula: '10' },
  perfecto: { nome: 'Pretérito perfecto', aula: '11' },
  imperfecto: { nome: 'Pretérito imperfecto', aula: '12' },
  pluscuamperfecto: { nome: 'Pluscuamperfecto', aula: '13' },
  ira: { nome: 'Ir a + infinitivo', aula: '14' },
  futuro: { nome: 'Futuro simple', aula: '15' },
  condicional: { nome: 'Condicional', aula: '16' },
  obligacion: { nome: 'Tener que / hay que', aula: '17' },
  vocabulario: { nome: 'Falsos amigos e gênero', aula: 'README' },
};

const PERGUNTAS = [
  // ----- Artigos -----
  { id: 'art-1', tema: 'articulos', frase: 'Tengo ___ amiga en Sevilla.', opcoes: ['una', 'un', 'uno', 'la'], explica: '"Amiga" é feminino singular: una.' },
  { id: 'art-2', tema: 'articulos', frase: '___ agua está muy fría.', opcoes: ['El', 'La', 'Lo', 'Los'], explica: '"Agua" é feminina, mas começa com a tônico: el agua (e "el agua fría").' },
  { id: 'art-3', tema: 'articulos', frase: 'Vamos ___ cine esta noche.', opcoes: ['al', 'a el', 'a lo', 'el'], explica: 'a + el vira "al" (contração obrigatória).' },
  { id: 'art-4', tema: 'articulos', frase: 'Son ___ tres y media.', opcoes: ['las', 'los', 'la', 'a las'], explica: 'Horas usam o artigo feminino: son las tres (horas).' },
  { id: 'art-5', tema: 'articulos', frase: 'Vengo ___ mercado.', opcoes: ['del', 'de el', 'de lo', 'do'], explica: 'de + el vira "del". "Do" é português.' },
  { id: 'art-6', tema: 'articulos', frase: '___ lunes tengo clase de yoga. (= toda segunda)', opcoes: ['Los', 'En los', 'Las', 'Unos'], explica: 'Dias da semana repetidos: "los lunes", sem preposição.' },
  { id: 'art-7', tema: 'articulos', frase: 'Mi hermana es ___ profesora.', opcoes: ['(sem artigo)', 'una', 'la', 'un'], explica: 'Profissão depois de "ser" não leva artigo: "Es profesora".' },
  { id: 'art-8', tema: 'articulos', frase: '¿Dónde están ___ llaves?', opcoes: ['las', 'los', 'les', 'unas'], explica: '"Llaves" é feminino plural e já sabemos quais são: las.' },

  // ----- Demonstrativos e possessivos -----
  { id: 'dem-1', tema: 'demostrativos', frase: '___ libro que tengo en la mano es mío. (perto de mim)', opcoes: ['Este', 'Ese', 'Aquel', 'Esto'], explica: 'Perto de quem fala: este.' },
  { id: 'dem-2', tema: 'demostrativos', frase: '¿Ves ___ montañas de allá lejos?', opcoes: ['aquellas', 'esas', 'estas', 'aquellos'], explica: 'Longe dos dois: aquel/aquella; "montañas" é feminino plural.' },
  { id: 'dem-3', tema: 'demostrativos', frase: '¿Qué es ___? (algo que não sei o que é)', opcoes: ['esto', 'este', 'esta', 'estos'], explica: 'Para algo desconhecido usa-se o neutro: esto, eso, aquello.' },
  { id: 'dem-4', tema: 'demostrativos', frase: 'Ana vive con ___ padres.', opcoes: ['sus', 'su', 'suyos', 'los sus'], explica: 'Possessivo antes do substantivo plural: sus padres.' },
  { id: 'dem-5', tema: 'demostrativos', frase: '¿Es ___ coche? —Sí, es ___.', opcoes: ['tu / mío', 'tú / mi', 'tu / mi', 'tuyo / mío'], explica: 'Antes do substantivo: tu. Sozinho, depois de "es": mío.' },
  { id: 'dem-6', tema: 'demostrativos', frase: 'Estos son ___ hijos. (de nós)', opcoes: ['nuestros', 'nuestro', 'nuestras', 'nosotros'], explica: '"Nuestro" concorda com a coisa possuída: hijos → nuestros.' },
  { id: 'dem-7', tema: 'demostrativos', frase: 'Qual frase está certa?', opcoes: ['Mi casa es grande.', 'La mi casa es grande.', 'Mía casa es grande.', 'Mí casa es grande.'], explica: 'Em espanhol o possessivo antes do substantivo não leva artigo: mi casa.' },

  // ----- Presente -----
  { id: 'pre-1', tema: 'presente', frase: 'Nosotros ___ en una oficina. (trabajar)', opcoes: ['trabajamos', 'trabajemos', 'trabajáis', 'trabajan'], explica: '-ar, nosotros: -amos.' },
  { id: 'pre-2', tema: 'presente', frase: '¿Vosotros ___ carne? (comer)', opcoes: ['coméis', 'comáis', 'comís', 'comen'], explica: '-er, vosotros: -éis → coméis.' },
  { id: 'pre-3', tema: 'presente', frase: 'Ellos ___ en Lima. (vivir)', opcoes: ['viven', 'vivan', 'vivien', 'vivimos'], explica: '-ir, ellos: -en → viven.' },
  { id: 'pre-4', tema: 'presente', frase: 'Tú ___ muy bien. (cantar)', opcoes: ['cantas', 'cantes', 'cantás', 'canta'], explica: 'Tú: -as. "Cantás" é a forma do voseo (Argentina), com "vos".' },
  { id: 'pre-5', tema: 'presente', frase: 'Usted ___ español muy bien. (hablar)', opcoes: ['habla', 'hablas', 'hablan', 'hablás'], explica: '"Usted" conjuga como él/ella: habla.' },
  { id: 'pre-6', tema: 'presente', frase: 'Mis amigos y yo ___ mucho. (leer)', opcoes: ['leemos', 'leen', 'leímos', 'lemos'], explica: '"Mis amigos y yo" = nosotros: leemos.' },
  { id: 'pre-7', tema: 'presente', frase: 'Ella ___ cartas a su abuela. (escribir)', opcoes: ['escribe', 'escriba', 'escrive', 'escribí'], explica: '-ir, ella: -e. Em espanhol é com b: escribir.' },

  // ----- Reflexivos -----
  { id: 'ref-1', tema: 'reflexivos', frase: 'Yo ___ a las siete.', opcoes: ['me levanto', 'levanto', 'se levanto', 'me levanta'], explica: 'O reflexivo é obrigatório: me levanto.' },
  { id: 'ref-2', tema: 'reflexivos', frase: '¿A qué hora ___ tú?', opcoes: ['te acuestas', 'te acostas', 'se acuesta', 'acuestas'], explica: 'Acostarse é o → ue: te acuestas.' },
  { id: 'ref-3', tema: 'reflexivos', frase: 'Lourdes ___ a su bebé.', opcoes: ['baña', 'se baña', 'te baña', 'se bañan'], explica: 'Ela dá banho em outra pessoa: sem pronome reflexivo.' },
  { id: 'ref-4', tema: 'reflexivos', frase: 'Los niños ___ solos.', opcoes: ['se visten', 'se vesten', 'nos vestimos', 'visten'], explica: 'Vestirse é e → i: se visten.' },
  { id: 'ref-5', tema: 'reflexivos', frase: 'Tengo que ___ temprano mañana.', opcoes: ['levantarme', 'levantarse', 'me levantar', 'levantar'], explica: 'No infinitivo o pronome concorda com a pessoa: levantarme.' },
  { id: 'ref-6', tema: 'reflexivos', frase: 'Siempre ___ la cara con agua fría.', opcoes: ['me lavo', 'lavo mi', 'me lavo mi', 'lavo'], explica: 'Parte do corpo: reflexivo + artigo (me lavo la cara), não possessivo.' },
  { id: 'ref-7', tema: 'reflexivos', frase: '¿Te ___ de mí? (lembrar-se)', opcoes: ['acuerdas', 'despiertas', 'acordas', 'recuerdas'], explica: 'Acordarse de = lembrar-se de. "Acordar" do sono é despertarse.' },
  { id: 'ref-8', tema: 'reflexivos', frase: 'En las fiestas nosotros ___ mucho.', opcoes: ['nos divertimos', 'nos divertemos', 'nos diviertimos', 'se divierten'], explica: 'Nosotros não muda a vogal (verbo bota): nos divertimos.' },

  // ----- Gustar -----
  { id: 'gus-1', tema: 'gustar', frase: 'Me ___ los gatos.', opcoes: ['gustan', 'gusta', 'gusto', 'gustas'], explica: 'O verbo concorda com o que agrada: los gatos (plural) → gustan.' },
  { id: 'gus-2', tema: 'gustar', frase: 'A mis padres ___ viajar.', opcoes: ['les gusta', 'le gustan', 'les gustan', 'gustan'], explica: 'A ellos → les. Infinitivo → gusta (singular).' },
  { id: 'gus-3', tema: 'gustar', frase: 'Me ___ bailar y cantar.', opcoes: ['gusta', 'gustan', 'gusto', 'gustamos'], explica: 'Vários infinitivos continuam no singular: me gusta bailar y cantar.' },
  { id: 'gus-4', tema: 'gustar', frase: 'A mí me encanta el fútbol. —A mí ___.', opcoes: ['también', 'tampoco', 'sí', 'no'], explica: 'Concordar com frase afirmativa: también.' },
  { id: 'gus-5', tema: 'gustar', frase: 'No me gusta el café. —A mí ___.', opcoes: ['tampoco', 'también', 'sí', 'ni'], explica: 'Concordar com frase negativa: tampoco.' },
  { id: 'gus-6', tema: 'gustar', frase: 'A Luisa ___ las muelas.', opcoes: ['le duelen', 'le duele', 'la duelen', 'se duelen'], explica: 'Doler funciona como gustar: le + duelen (las muelas, plural).' },
  { id: 'gus-7', tema: 'gustar', frase: 'Esta chaqueta te ___ corta.', opcoes: ['queda', 'quedas', 'quedan', 'quedo'], explica: 'Quedar (ficar, roupa) funciona como gustar: la chaqueta → queda.' },
  { id: 'gus-8', tema: 'gustar', frase: '¿Os ___ las naranjas?', opcoes: ['gustan', 'gusta', 'gustáis', 'gustamos'], explica: 'Las naranjas (plural) → gustan; "os" é a vosotros.' },

  // ----- Pretérito indefinido -----
  { id: 'ind-1', tema: 'indefinido', frase: 'Ayer ___ con Paula. (comer, yo)', opcoes: ['comí', 'como', 'comía', 'he comido'], explica: '"Ayer" pede indefinido. -er, yo: -í.' },
  { id: 'ind-2', tema: 'indefinido', frase: '¿Qué ___ el fin de semana pasado? (hacer, tú)', opcoes: ['hiciste', 'hicistes', 'haciste', 'hizo'], explica: 'Hacer → hic-; tú: -iste, sem -s final.' },
  { id: 'ind-3', tema: 'indefinido', frase: 'El año pasado ___ a París. (ir, yo)', opcoes: ['fui', 'iba', 'fue', 'he ido'], explica: 'Ir no indefinido: fui, fuiste, fue...' },
  { id: 'ind-4', tema: 'indefinido', frase: 'Hace tres años ___ en Perú. (estar, nosotros)', opcoes: ['estuvimos', 'estamos', 'estábamos', 'estuvemos'], explica: 'Estar → estuv- + imos.' },
  { id: 'ind-5', tema: 'indefinido', frase: 'Ellos no ___ la verdad. (decir)', opcoes: ['dijeron', 'dijieron', 'decieron', 'dicieron'], explica: 'Raiz com j perde o i: dijeron (como trajeron).' },
  { id: 'ind-6', tema: 'indefinido', frase: 'Mi abuela ___ la siesta. (dormir)', opcoes: ['durmió', 'dormió', 'durmía', 'dormí'], explica: 'Dormir muda o → u na 3ª pessoa: durmió, durmieron.' },
  { id: 'ind-7', tema: 'indefinido', frase: 'Ella ___ el periódico. (leer)', opcoes: ['leyó', 'leió', 'leó', 'lió'], explica: 'Vogal + -er/-ir: i vira y na 3ª pessoa: leyó.' },
  { id: 'ind-8', tema: 'indefinido', frase: 'Yo ___ tarde a clase. (llegar)', opcoes: ['llegué', 'llegé', 'llegó', 'llege'], explica: '-gar → -gué no yo, para manter o som do g.' },
  { id: 'ind-9', tema: 'indefinido', frase: 'Carmen ___ una ensalada. (pedir)', opcoes: ['pidió', 'pedió', 'pedí', 'pidío'], explica: 'Pedir muda e → i na 3ª pessoa: pidió.' },
  { id: 'ind-10', tema: 'indefinido', frase: 'Frida Kahlo ___ en 1907. (nacer)', opcoes: ['nació', 'nacía', 'ha nacido', 'nacíó'], explica: 'Data concreta e fato terminado: nació.' },

  // ----- Pretérito perfecto -----
  { id: 'per-1', tema: 'perfecto', frase: 'Hoy ___ mucho. (trabajar, yo)', opcoes: ['he trabajado', 'he trabajada', 'tengo trabajado', 'trabajaba'], explica: '"Hoy" é período aberto: pretérito perfecto (haber + particípio).' },
  { id: 'per-2', tema: 'perfecto', frase: '¿___ alguna vez en Lisboa? (estar, tú)', opcoes: ['Has estado', 'Has estada', 'Estabas', 'Tienes estado'], explica: 'Experiência de vida com "alguna vez": perfecto.' },
  { id: 'per-3', tema: 'perfecto', frase: 'Particípio de "escribir":', opcoes: ['escrito', 'escribido', 'escrivido', 'escrebido'], explica: 'Irregular: escrito.' },
  { id: 'per-4', tema: 'perfecto', frase: 'Particípio de "volver":', opcoes: ['vuelto', 'volvido', 'voltado', 'vuelvido'], explica: 'Irregular: vuelto (e devolver → devuelto).' },
  { id: 'per-5', tema: 'perfecto', frase: 'Qual está certa?', opcoes: ['Ya he comido.', 'He ya comido.', 'He comido ya no.', 'Ya tengo comido.'], explica: '"Haber" e particípio não se separam; "ya" vai antes ou no fim.' },
  { id: 'per-6', tema: 'perfecto', frase: '¿Lo ___? (ver, vosotros)', opcoes: ['habéis visto', 'habéis vido', 'habéis veído', 'han visto'], explica: 'Ver → visto. Vosotros: habéis.' },
  { id: 'per-7', tema: 'perfecto', frase: 'Esta semana ___ dos veces. (llover)', opcoes: ['ha llovido', 'llovía', 'he llovido', 'ha llovida'], explica: '"Esta semana" ainda não acabou: perfecto. Llover é impessoal: ha.' },
  { id: 'per-8', tema: 'perfecto', frase: 'Ayer ___ al banco. (ir, yo)', opcoes: ['fui', 'he ido', 'iba', 'había ido'], explica: '"Ayer" é período fechado: indefinido, não perfecto.' },

  // ----- Pretérito imperfecto -----
  { id: 'imp-1', tema: 'imperfecto', frase: 'De niña ___ en la calle. (jugar, yo)', opcoes: ['jugaba', 'jugué', 'jugaría', 'he jugado'], explica: 'Hábito no passado: imperfecto.' },
  { id: 'imp-2', tema: 'imperfecto', frase: 'Mi abuelo ___ alto y delgado. (ser)', opcoes: ['era', 'fue', 'estaba', 'sería'], explica: 'Descrição no passado: imperfecto. Ser: era.' },
  { id: 'imp-3', tema: 'imperfecto', frase: 'Antes nosotros ___ a la playa en agosto. (ir)', opcoes: ['íbamos', 'ibamos', 'fuimos', 'iríamos'], explica: 'Hábito: imperfecto. Ir: íbamos, com acento.' },
  { id: 'imp-4', tema: 'imperfecto', frase: 'Como ___ mucho, no salimos. (llover)', opcoes: ['llovía', 'llovió', 'ha llovido', 'lloverá'], explica: 'Circunstância/causa de outra ação passada: imperfecto.' },
  { id: 'imp-5', tema: 'imperfecto', frase: 'Antonio ___ en París hasta 1998. (vivir)', opcoes: ['vivió', 'vivía', 'vivirá', 'vive'], explica: 'Duração delimitada (hasta 1998): indefinido.' },
  { id: 'imp-6', tema: 'imperfecto', frase: '¿___ dibujos animados de pequeño? (ver, tú)', opcoes: ['Veías', 'Vías', 'Viste', 'Verías'], explica: 'Ver é irregular no imperfecto: veía, veías...' },
  { id: 'imp-7', tema: 'imperfecto', frase: 'Yo ___ cuando sonó el teléfono. (dormir)', opcoes: ['dormía', 'dormí', 'durmió', 'dormiré'], explica: 'Ação em andamento interrompida por outra: imperfecto + indefinido.' },
  { id: 'imp-8', tema: 'imperfecto', frase: 'Cuando Luisa ___ 10 años, le regalaron una muñeca. (tener)', opcoes: ['tenía', 'tuvo', 'tiene', 'tendría'], explica: 'Idade no passado: imperfecto.' },

  // ----- Pluscuamperfecto -----
  { id: 'plu-1', tema: 'pluscuamperfecto', frase: 'Cuando llegué, la película ya ___. (empezar)', opcoes: ['había empezado', 'ha empezado', 'empezaba', 'empezó'], explica: 'Ação anterior a outra passada: había + particípio.' },
  { id: 'plu-2', tema: 'pluscuamperfecto', frase: 'Antes de este viaje, nunca ___ la nieve. (ver, ellos)', opcoes: ['habían visto', 'habían vido', 'han visto', 'veían'], explica: 'Experiência anterior a um momento passado. Ver → visto.' },
  { id: 'plu-3', tema: 'pluscuamperfecto', frase: 'Rosa no estaba: ___. (salir)', opcoes: ['había salido', 'tenía salido', 'habría salido', 'salía'], explica: 'O auxiliar é sempre haber: había salido.' },
  { id: 'plu-4', tema: 'pluscuamperfecto', frase: 'Estaba cansada porque ___ mucho. (trabajar, yo)', opcoes: ['había trabajado', 'he trabajado', 'trabajaré', 'habré trabajado'], explica: 'Causa anterior a um estado passado: pluscuamperfecto.' },
  { id: 'plu-5', tema: 'pluscuamperfecto', frase: 'Cuando la policía llegó, los ladrones ya ___.', opcoes: ['se habían escapado', 'habían se escapado', 'se han escapado', 'escaparon ya'], explica: 'O pronome vai antes de haber: se habían escapado.' },
  { id: 'plu-6', tema: 'pluscuamperfecto', frase: 'Mi marido ___ la tesis antes de conocerme. (hacer)', opcoes: ['había hecho', 'había hacido', 'ha hecho', 'hizo ya'], explica: 'Hacer → hecho.' },

  // ----- Ir a + infinitivo -----
  { id: 'ira-1', tema: 'ira', frase: 'Este fin de semana ___ a mis padres.', opcoes: ['voy a ver', 'voy ver', 'vaya a ver', 'voy de ver'], explica: 'Ir + a + infinitivo: a preposição "a" é obrigatória.' },
  { id: 'ira-2', tema: 'ira', frase: 'Mira esas nubes: ___ llover.', opcoes: ['va a', 'van a', 'vas a', 'va'], explica: 'Llover é impessoal: va a llover.' },
  { id: 'ira-3', tema: 'ira', frase: 'Qual está certa?', opcoes: ['Me voy a duchar.', 'Voy a me duchar.', 'Voy me a duchar.', 'Voy a duchar me.'], explica: 'O pronome vai antes de "ir" ou grudado no infinitivo (voy a ducharme).' },
  { id: 'ira-4', tema: 'ira', frase: 'Hace calor, ___ la ventana.', opcoes: ['voy a abrir', 'abriré mañana', 'iba a abrir', 'voy abrir'], explica: 'Decisão do momento: ir a + infinitivo.' },
  { id: 'ira-5', tema: 'ira', frase: '¿Vosotros ___ de vacaciones este año?', opcoes: ['vais a ir', 'vais ir', 'vayáis a ir', 'van a ir'], explica: 'Vosotros: vais a + infinitivo.' },
  { id: 'ira-6', tema: 'ira', frase: 'Mi hermano ___ este verano.', opcoes: ['va a casarse', 'va a se casar', 'se va casar', 'va casarse'], explica: 'Pronome grudado no infinitivo (ou "se va a casar").' },

  // ----- Futuro simple -----
  { id: 'fut-1', tema: 'futuro', frase: 'Mañana ___ en el sur. (llover)', opcoes: ['lloverá', 'llovería', 'llovió', 'llueva'], explica: 'Previsão: futuro simple.' },
  { id: 'fut-2', tema: 'futuro', frase: 'Te lo ___ mañana. (decir, yo)', opcoes: ['diré', 'deciré', 'diría', 'dijeré'], explica: 'Decir tem raiz irregular no futuro: dir- → diré.' },
  { id: 'fut-3', tema: 'futuro', frase: '¿___ a mi fiesta? (venir, tú)', opcoes: ['Vendrás', 'Venirás', 'Venderás', 'Vendrías'], explica: 'Venir → vendr-: vendrás.' },
  { id: 'fut-4', tema: 'futuro', frase: 'Nosotros ___ la cena esta noche. (hacer)', opcoes: ['haremos', 'haceremos', 'haríamos', 'hacemos'], explica: 'Hacer → har-: haremos.' },
  { id: 'fut-5', tema: 'futuro', frase: 'Dentro de 50 años no ___ tantas guerras. (haber)', opcoes: ['habrá', 'haberá', 'habrán', 'hay'], explica: '"Hay" no futuro é "habrá" (sempre singular).' },
  { id: 'fut-6', tema: 'futuro', frase: '¿Has llamado a tus padres? —No, ___ luego.', opcoes: ['los llamaré', 'llamaré los', 'les llamaría', 'los llamé'], explica: 'Promessa: futuro, com o pronome antes do verbo.' },
  { id: 'fut-7', tema: 'futuro', frase: 'Ellos ___ temprano. (salir)', opcoes: ['saldrán', 'salirán', 'saldrían', 'salgarán'], explica: 'Salir → saldr-: saldrán.' },

  // ----- Condicional -----
  { id: 'con-1', tema: 'condicional', frase: 'Me ___ visitar México. (encantar)', opcoes: ['encantaría', 'encanta', 'encantaba', 'encantó'], explica: 'Desejo: condicional.' },
  { id: 'con-2', tema: 'condicional', frase: 'Está buena, pero ___ mejor con menos sal. (estar)', opcoes: ['estaría', 'estará', 'estaba', 'está'], explica: 'Possibilidade teórica: condicional.' },
  { id: 'con-3', tema: 'condicional', frase: '___ dormir más, Raúl. (deber, tú)', opcoes: ['Deberías', 'Debías', 'Deberás', 'Debes de'], explica: 'Conselho: deberías + infinitivo.' },
  { id: 'con-4', tema: 'condicional', frase: 'Yo que tú, no ___ nada. (decir)', opcoes: ['diría', 'deciría', 'diré', 'decía'], explica: 'Decir → dir- também no condicional: diría.' },
  { id: 'con-5', tema: 'condicional', frase: '¿___ abrir la ventana, por favor? (poder, usted)', opcoes: ['Podría', 'Podrías', 'Podía', 'Poderá'], explica: 'Pedido educado: podría (usted).' },
  { id: 'con-6', tema: 'condicional', frase: 'Me ___ ser actor. (Ainda não sou; é um sonho.)', opcoes: ['gustaría', 'gusta', 'gustó', 'gustaba'], explica: 'Desejo irreal: gustaría. "Me gusta ser actor" = já sou.' },
  { id: 'con-7', tema: 'condicional', frase: 'Juan dijo que ___ las entradas. (sacar)', opcoes: ['sacaría', 'sacará', 'sacaba', 'saque'], explica: 'Futuro visto do passado: condicional.' },
  { id: 'con-8', tema: 'condicional', frase: 'Nosotros ___ cenar en casa. (preferir, no condicional)', opcoes: ['preferiríamos', 'preferíamos', 'prefiriríamos', 'preferimos'], explica: 'Infinitivo inteiro + -íamos: preferiríamos.' },

  // ----- Obrigação -----
  { id: 'obl-1', tema: 'obligacion', frase: 'En la biblioteca ___ hablar bajo.', opcoes: ['hay que', 'tengo que', 'hay de', 'hay'], explica: 'Regra geral, para todo mundo: hay que.' },
  { id: 'obl-2', tema: 'obligacion', frase: 'Hoy ___ hacer muchas cosas. (yo)', opcoes: ['tengo que', 'hay que', 'tengo de', 'tengo'], explica: 'Obrigação pessoal: tener que.' },
  { id: 'obl-3', tema: 'obligacion', frase: 'Si quieres aprobar, ___ estudiar más.', opcoes: ['tienes que', 'hay que', 'tienes', 'tienes de'], explica: 'Obrigação de "tú": tienes que.' },
  { id: 'obl-4', tema: 'obligacion', frase: 'Vosotros dos ___ colocar el sofá.', opcoes: ['tenéis que', 'tienen que', 'hay que', 'tenéis'], explica: 'Vosotros: tenéis que.' },
  { id: 'obl-5', tema: 'obligacion', frase: 'No ___ traer nada a la fiesta. (não precisa)', opcoes: ['hace falta', 'hay', 'tiene', 'falta que'], explica: '"No hace falta" + infinitivo = não precisa.' },
  { id: 'obl-6', tema: 'obligacion', frase: 'En Japón ___ quitarse los zapatos al entrar en casa.', opcoes: ['hay que', 'hayn que', 'tienen', 'hay de'], explica: '"Hay que" é impessoal e nunca muda.' },

  // ----- Vocabulário: falsos amigos e gênero -----
  { id: 'voc-1', tema: 'vocabulario', frase: '"Exquisito" significa:', opcoes: ['delicioso', 'esquisito', 'caro', 'raro'], explica: 'Exquisito = delicioso. Esquisito em espanhol é "raro".' },
  { id: 'voc-2', tema: 'vocabulario', frase: '"Embarazada" significa:', opcoes: ['grávida', 'envergonhada', 'embaraçada', 'cansada'], explica: 'Embarazada = grávida. Envergonhada = avergonzada.' },
  { id: 'voc-3', tema: 'vocabulario', frase: '"Oficina" significa:', opcoes: ['escritório', 'oficina mecânica', 'fábrica', 'loja'], explica: 'Oficina = escritório. Oficina mecânica = taller.' },
  { id: 'voc-4', tema: 'vocabulario', frase: '"Apellido" significa:', opcoes: ['sobrenome', 'apelido', 'nome', 'apodo'], explica: 'Apellido = sobrenome. Apelido = apodo.' },
  { id: 'voc-5', tema: 'vocabulario', frase: '"Pronto" significa:', opcoes: ['logo, cedo', 'pronto, preparado', 'rápido', 'agora mesmo'], explica: 'Pronto = logo. "Pronto" (preparado) = listo.' },
  { id: 'voc-6', tema: 'vocabulario', frase: '"Rato" significa:', opcoes: ['momento, tempinho', 'rato (animal)', 'ratoeira', 'bagunça'], explica: 'Rato = um momento. O animal é ratón.' },
  { id: 'voc-7', tema: 'vocabulario', frase: 'Qual está certa?', opcoes: ['el viaje', 'la viaje', 'el viaja', 'la viaja'], explica: 'Palavras em -aje são masculinas: el viaje, el mensaje.' },
  { id: 'voc-8', tema: 'vocabulario', frase: 'Qual está certa?', opcoes: ['la leche', 'el leche', 'lo leche', 'la leite'], explica: 'Leche é feminino em espanhol: la leche.' },
  { id: 'voc-9', tema: 'vocabulario', frase: '"Cena" significa:', opcoes: ['jantar', 'cena de filme', 'almoço', 'ceia de Natal'], explica: 'Cena = jantar. Cena de filme = escena.' },
  { id: 'voc-10', tema: 'vocabulario', frase: '"Largo" significa:', opcoes: ['comprido', 'largo', 'gordo', 'grande'], explica: 'Largo = comprido. Largo (em português) = ancho.' },
];
