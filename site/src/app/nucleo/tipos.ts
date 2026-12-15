/**
 * Formato dos dados que o gerador (site/ferramentas/gerar-dados.js) grava em
 * site/public/dados/. Nada aqui é escrito à mão: mudou o JSON, mude o tipo.
 */

export interface Perfil {
  nome: string;
  nomeCompleto: string;
  papel: string;
  bio: string;
  github: string;
  linkedin: string;
  portfolio: string;
  email: string;
  repositorio: string;
  ramo: string;
}

export interface Area {
  id: string;
  titulo: string;
}

export interface Categoria {
  id: string;
  titulo: string;
  descricao?: string;
}

/** Um texto de estudo (.md ou notebook), como aparece no índice de uma trilha. */
export interface Material {
  apelido: string;
  caminho: string;
  formato: 'markdown' | 'notebook';
  titulo: string;
  resumo: string;
  palavras: number;
  minutos: number;
  grupo: string;
}

/** O mesmo texto, sabendo de qual trilha ele é. */
export interface Leitura extends Material {
  topico: string;
}

export interface Projeto {
  nome: string;
  descricao: string;
  caminho: string;
  tecnologias: string[];
  demo?: string;
  leitura: string | null;
  github: string;
}

export interface Topico {
  id: string;
  titulo: string;
  sigla: string;
  area: string;
  subtitulo: string;
  descricao: string;
  destaques: string[];
  numero: string;
  projetos: Projeto[];
  materiais: Material[];
  minutos: number;
  totalTrechos: number;
}

export interface Trecho {
  id: string;
  topico: string;
  titulo: string;
  nota: string;
  linguagem: string;
  arquivo: string;
  referencia: string;
  tipo: 'trecho' | 'arquivo';
  destaque?: boolean;
  rodar?: string;
  linhas: number;
  executavel: boolean;
}

export interface Linguagem {
  id: string;
  nome: string;
  sigla: string;
  categoria: string;
  etiqueta: string;
  contexto: string;
  destaques: string[];
  topicos: string[];
  total: number;
  amostra: string;
}

export interface Demo {
  id: string;
  titulo: string;
  categoria: string;
  descricao: string;
  caminho: string;
  url: string;
  github: string;
  tecnologias: string[];
  leitura: string | null;
  destaque?: boolean;
  progresso?: { chave: string; total: number };
  comoUsar?: string[];
  iniciarComClique?: boolean;
}

export interface Publicado {
  nome: string;
  descricao: string;
  tecnologias: string[];
  repositorio: string;
  site?: string;
}

export interface Repositorio {
  nome: string;
  nota: string;
  linguagem: string;
}

export interface Pergunta {
  pergunta: string;
  opcoes: string[];
  correta: number;
  explicacao: string;
  leitura: string;
  topico: string;
}

/** indice.json */
export interface Indice {
  geradoEm: string;
  perfil: Perfil;
  areas: Area[];
  topicos: Topico[];
  trechos: Trecho[];
  vitrine: Record<string, string>;
  linguagens: Linguagem[];
  categoriasDeLinguagem: Categoria[];
  demos: Demo[];
  categoriasDeDemo: Categoria[];
  publicados: Publicado[];
  repositorios: Repositorio[];
  quiz: Pergunta[];
}

export interface ExemploLab {
  id: string;
  titulo: string;
  secao: string;
  leitura: string;
  origem: string;
  codigo: string;
}

/** codigos.json */
export interface Codigos {
  codigos: Record<string, string>;
  laboratorio: ExemploLab[];
}

/** conteudo/<apelido>.json */
export interface Conteudo {
  caminho: string;
  titulo: string;
  markdown: string;
  imagens: Record<string, string | null>;
  links: Record<string, string | null>;
}

/** Item que pode ser salvo para ler depois. */
export type TipoSalvo = 'leitura' | 'trecho' | 'demo';

export interface Salvo {
  tipo: TipoSalvo;
  id: string;
}

export interface Nota {
  id: string;
  texto: string;
  cor: string;
  leitura?: string;
}
