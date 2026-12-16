import { Component, inject } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

interface Tecnologia {
  nome: string;
  icone: string;
}

interface Projeto {
  titulo: string;
  descricao: Texto;
  imagem: string;
  imagemAlt: Texto;
  // Parte da foto que aparece no recorte 16:9 (object-position); o padrão é o centro
  foco?: string;
  tecnologias: Tecnologia[];
  repositorio: string;
  site?: string;
}

// Ícones das linguagens, reaproveitados entre os projetos
const tecnologias = {
  typescript: { nome: 'TypeScript', icone: 'assets/icones/typescript.svg' },
  javascript: { nome: 'JavaScript', icone: 'assets/icones/javascript.svg' },
  html: { nome: 'HTML', icone: 'assets/icones/html.svg' },
  css: { nome: 'CSS', icone: 'assets/icones/css.svg' },
  react: { nome: 'React', icone: 'assets/icones/react.svg' },
  tailwind: { nome: 'Tailwind CSS', icone: 'assets/icones/tailwind.svg' },
  angular: { nome: 'Angular', icone: 'assets/icones/angular.svg' },
  java: { nome: 'Java', icone: 'assets/icones/java.svg' },
  spring: { nome: 'Spring Boot', icone: 'assets/icones/spring.svg' },
  postgresql: { nome: 'PostgreSQL', icone: 'assets/icones/sql.svg' },
  mysql: { nome: 'MySQL', icone: 'assets/icones/sql.svg' },
} satisfies Record<string, Tecnologia>;

@Component({
  imports: [],
  selector: 'app-projetos',
  styleUrl: './projetos.css',
  templateUrl: './projetos.html',
})
export class Projetos {
  protected readonly idioma = inject(IdiomaService);

  protected readonly textos = {
    rotulo: { en: 'Projects', pt: 'Projetos' },
    codigo: { en: 'Code', pt: 'Código' },
    site: { en: 'Live site', pt: 'Ver site' },
    codigoAria: { en: ': source code on GitHub', pt: ': código no GitHub' },
    siteAria: { en: ': live site', pt: ': site no ar' },
    tecnologias: { en: 'Technologies: ', pt: 'Tecnologias: ' },
  } satisfies Record<string, Texto>;

  // Os projetos full stack com back-end em Java vêm primeiro; o primeiro da lista aparece em destaque.
  // Para adicionar um projeto, basta incluir mais um item na lista (a foto vai em public/assets/imagens)
  protected readonly projetos: Projeto[] = [
    {
      titulo: 'Kardex',
      descricao: {
        en: 'An inventory management system: a Spring Boot REST API with batches and expiry dates picked automatically by FEFO/FIFO, an immutable movement history (locked by MySQL triggers), daily alerts with @Scheduled sent by log and e-mail, Admin and Operator roles with Spring Security, and turnover and balance reports in CSV and PDF, plus an Angular dashboard with charts.',
        pt: 'Sistema de gerenciamento de estoque: API REST em Spring Boot com lotes e validade escolhidos automaticamente por FEFO/FIFO, histórico de movimentações imutável (travado por triggers no MySQL), alertas diários com @Scheduled por log e e-mail, perfis Admin e Operador com Spring Security e relatórios de giro e balanço em CSV e PDF, além de um painel Angular com gráficos.',
      },
      imagem: 'assets/imagens/projeto-kardex.jpg',
      imagemAlt: {
        en: 'Kardex dashboard, with inventory value, products below minimum stock, a 30-day chart of stock movements, batches close to expiry and low-stock products',
        pt: 'Painel do Kardex, com valor em estoque, produtos abaixo do mínimo, gráfico de movimentações dos últimos 30 dias, lotes perto de vencer e estoque baixo',
      },
      foco: 'left top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.mysql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/Kardex',
    },
    {
      titulo: 'Meu Caixa',
      descricao: {
        en: 'A digital bank with spending tracking: a Spring Boot REST API built with OOP (an abstract account with checking and savings subclasses), Pix with night and daily limits, investments with compound interest and income tax, PostgreSQL with Flyway and tests with JUnit and Mockito, plus an Angular app with spending charts.',
        pt: 'Banco digital com controle de gastos: API REST em Spring Boot modelada com POO (conta abstrata com corrente e poupança como subclasses), Pix com limite noturno e diário, investimentos com juros compostos e IR, PostgreSQL com Flyway e testes com JUnit e Mockito, além de um app Angular com gráficos de gastos.',
      },
      imagem: 'assets/imagens/projeto-meu-caixa.jpg',
      imagemAlt: {
        en: 'Meu Caixa dashboard, with net worth, account balances, a 6-month income vs. expenses chart, spending by category and recent transactions',
        pt: 'Painel do Meu Caixa, com patrimônio, saldos das contas, gráfico de entradas e saídas dos últimos 6 meses, gastos por categoria e últimas movimentações',
      },
      foco: 'left top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.postgresql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/meu-caixa',
    },
    {
      titulo: 'Lê+',
      descricao: {
        en: 'A library management system: a Spring Boot REST API with loan, renewal and late fee rules modeled in the domain, a Flyway-versioned PostgreSQL schema and tests, plus an Angular admin dashboard.',
        pt: 'Sistema de gerenciamento de biblioteca: API REST em Spring Boot com regras de empréstimo, renovação e multa por atraso modeladas no domínio, schema PostgreSQL versionado com Flyway e testes, além de um painel administrativo em Angular.',
      },
      imagem: 'assets/imagens/projeto-lemais.jpg',
      imagemAlt: {
        en: 'Lê+ dashboard, with indicators for books, open loans, overdue returns and pending fees, and lists of overdue and upcoming returns',
        pt: 'Painel do Lê+, com indicadores de livros, empréstimos em aberto, devoluções em atraso e multas pendentes, e listas de devoluções atrasadas e próximas',
      },
      foco: 'left top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.postgresql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/biblioteca-lemais',
    },
    {
      titulo: 'Konecta',
      descricao: {
        en: 'A full stack social network: a Spring Boot REST API with JWT login, roles and PostgreSQL, and an Angular app with feed, friends, chat, communities and an admin panel.',
        pt: 'Rede social full stack: API REST em Spring Boot com login JWT, perfis de acesso e PostgreSQL, e um app Angular com feed, amigos, chat, comunidades e painel de administração.',
      },
      imagem: 'assets/imagens/projeto-konecta.jpg',
      imagemAlt: {
        en: 'Konecta feed, with the profile card, a new post form, friend requests, messages and a photo post',
        pt: 'Feed do Konecta, com o cartão de perfil, o formulário de novo post, pedidos de amizade, mensagens e um post com foto',
      },
      foco: 'center top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.postgresql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/konecta',
    },
    {
      titulo: 'Refund System',
      descricao: {
        en: 'Refund requests with receipt upload, login and an admin panel to review them.',
        pt: 'Solicitações de reembolso com envio de comprovante, login e um painel de administração para analisá-las.',
      },
      imagem: 'assets/imagens/projeto-refund-system.jpg',
      imagemAlt: {
        en: 'Refund request form, with name, category, amount and receipt fields',
        pt: 'Formulário de solicitação de reembolso, com campos de nome, categoria, valor e comprovante',
      },
      tecnologias: [tecnologias.typescript, tecnologias.react, tecnologias.tailwind],
      repositorio: 'https://github.com/madilima/refund-system',
    },
    {
      titulo: 'VS Code Portfolio',
      descricao: {
        en: 'My portfolio styled as a VS Code window, with an explorer, tabs and syntax highlighting.',
        pt: 'Meu portfólio no estilo de uma janela do VS Code, com explorador de arquivos, abas e destaque de sintaxe.',
      },
      imagem: 'assets/imagens/projeto-vscode-portfolio.jpg',
      imagemAlt: {
        en: 'Portfolio styled as VS Code, with the file me.md open in the editor',
        pt: 'Portfólio no estilo do VS Code, com o arquivo me.md aberto no editor',
      },
      tecnologias: [tecnologias.typescript, tecnologias.react, tecnologias.tailwind],
      repositorio: 'https://github.com/madilima/vscode-portfolio',
      site: 'https://madu.dev/',
    },
    {
      titulo: 'Favorite Things',
      descricao: {
        en: 'A showcase of my favorite movies, animations, series, games and books, each with its own page.',
        pt: 'Uma vitrine dos meus filmes, animações, séries, jogos e livros favoritos, cada um com sua própria página.',
      },
      imagem: 'assets/imagens/projeto-favorite-things.jpg',
      imagemAlt: {
        en: 'Favorite Things home page, with a menu of categories and cards for movies and animations',
        pt: 'Página inicial do Favorite Things, com um menu de categorias e cards de filmes e animações',
      },
      foco: 'left center',
      tecnologias: [tecnologias.javascript, tecnologias.react],
      repositorio: 'https://github.com/madilima/favorite-things',
    },
  ];
}
