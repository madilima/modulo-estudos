/**
 * O formato dos dados que `scripts/gerar-dados.mjs` grava a partir dos
 * arquivos reais do repositório. Nada aqui é escrito à mão.
 */

export type Perfil = {
  nome: string
  nomeCompleto: string
  papel: string
  bio: string
  github: string
  linkedin: string
  portfolio: string
  email: string
  repositorio: string
}

/** Um recorte de código: intervalo de linhas ou bloco ``` de um markdown. */
export type Trecho = {
  titulo: string
  nota: string
  linguagem: string
  arquivo: string
  referencia: string
  codigo: string
  html: string
}

/** A ficha de um texto de estudo. O conteúdo mora em `public/textos/`. */
export type Material = {
  apelido: string
  caminho: string
  formato: "markdown" | "notebook"
  titulo: string
  resumo: string
  palavras: number
  minutos: number
  secoes: number
  atualizadoEm: string
}

export type Projeto = {
  nome: string
  descricao: string
  caminho: string
  tecnologias: string[]
}

export type Topico = {
  id: string
  numero: string
  titulo: string
  subtitulo: string
  descricao: string
  destaques: string[]
  pastas: string[]
  projetos: Projeto[]
  /** Quantos trechos de código o tópico tem; eles moram em `public/topicos/`. */
  qtdeTrechos: number
  materiais: Material[]
}

/** O que a página de um tópico busca à parte: os trechos de código dele. */
export type DetalheTopico = {
  id: string
  trechos: Trecho[]
}

export type Publicado = {
  apelido: string
  nome: string
  descricao: string
  tecnologias: string[]
  repositorio: string
  site?: string
  print: string | null
}

export type Repositorio = {
  nome: string
  linguagem: string
  nota: string
}

export type Indice = {
  geradoEm: string
  /** Caminho de arquivo -> data do último commit que o alterou. */
  datas: Record<string, string>
  perfil: Perfil
  topicos: Topico[]
  publicados: Publicado[]
  repositorios: Repositorio[]
}

/** O texto inteiro, carregado só quando alguém abre aquela leitura. */
export type Texto = {
  apelido: string
  caminho: string
  topico: string
  titulo: string
  resumo: string
  minutos: number
  palavras: number
  atualizadoEm: string
  sumario: { id: string; texto: string; nivel: number }[]
  html: string
}
