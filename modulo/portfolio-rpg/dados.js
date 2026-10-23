/*
  Portfólio RPG — conteúdo

  Todo texto sobre mim fica aqui, separado da lógica. Os painéis do menu são
  montados a partir deste objeto, e a próxima fase (o mapa) vai ler os
  projetos daqui também.

  Os valores dos atributos são de brincadeira: servem para dar o clima de
  ficha de personagem, ajuste à vontade.
*/
window.DADOS = {
  perfil: {
    nome: 'Maria Pereira',
    ficha: [
      ['Nome', 'Maria Eduarda Lima Pereira'],
      ['Classe', 'Desenvolvedora'],
      ['Nível', '23'],
      ['Origem', 'Rio Grande do Sul'],
      ['Academia', 'UNISINOS · ADS'],
    ],
    lore:
      'Maculada vinda do sul. Aprendeu que todo assunto estudado deve virar um resumo escrito com as próprias palavras — e, logo depois, um projeto que roda e tem teste.',
    bio:
      'Tenho 23 anos, moro no Rio Grande do Sul e estudo Análise e Desenvolvimento de Sistemas na UNISINOS. Trabalho com JavaScript, TypeScript, React e Java, com interesse forte em front-end e design.',
  },

  // Os oito atributos de Elden Ring, cada um emprestado a uma tecnologia.
  atributos: [
    { atributo: 'Vigor', tecnologia: 'HTML & CSS', valor: 35 },
    { atributo: 'Mente', tecnologia: 'React', valor: 32 },
    { atributo: 'Fôlego', tecnologia: 'Next.js', valor: 24 },
    { atributo: 'Força', tecnologia: 'Java', valor: 30 },
    { atributo: 'Destreza', tecnologia: 'JavaScript', valor: 40 },
    { atributo: 'Inteligência', tecnologia: 'TypeScript', valor: 30 },
    { atributo: 'Fé', tecnologia: 'SQL', valor: 26 },
    { atributo: 'Arcano', tecnologia: 'COBOL', valor: 18 },
  ],

  contatos: [
    { rotulo: 'E-mail', valor: 'madulpereira28@gmail.com', endereco: 'mailto:madulpereira28@gmail.com' },
    { rotulo: 'GitHub', valor: 'github.com/madilima', endereco: 'https://github.com/madilima' },
    { rotulo: 'LinkedIn', valor: 'in/madi-pereira', endereco: 'https://www.linkedin.com/in/madi-pereira' },
    { rotulo: 'Portfólio', valor: 'madu.dev', endereco: 'https://madu.dev' },
  ],

  // O prólogo de "Nova jornada". As linhas com destaque saem em dourado.
  narracao: [
    { texto: 'Outrora, no extremo sul, uma estudante tocou a graça pela primeira vez.' },
    { texto: 'Um console.log brilhou na escuridão — e ela soube que havia muito a forjar.' },
    { texto: 'JavaScript e Java. React e Next.js. SQL e, nas catacumbas mais antigas, o COBOL.' },
    { texto: 'Levanta-te, Maculada, e sê guiada pela graça', destaque: true },
    { texto: 'para empunhar o Anel do Código e tornar-te Senhora das Terras Intermédias.', destaque: true },
  ],
};
