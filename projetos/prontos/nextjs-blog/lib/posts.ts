// Camada de dados do blog: lê os arquivos de conteudo/posts/.
// Leituras SÍNCRONAS de arquivo dão sempre o mesmo resultado, então o
// Next.js as executa no build e as páginas saem prontas (estáticas).
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { lerTags, minutosDeLeitura, separarFrontmatter } from "./frontmatter";

const PASTA = path.join(process.cwd(), "conteudo", "posts");

export type Post = {
  slug: string;
  titulo: string;
  data: string; // AAAA-MM-DD
  resumo: string;
  tags: string[];
  minutos: number;
  markdown: string;
};

/** O que vai para listas e para Client Components (sem o texto inteiro) */
export type ResumoPost = Omit<Post, "markdown">;

function lerArquivo(nomeArquivo: string): { post: Post; rascunho: boolean } {
  const texto = fs.readFileSync(path.join(PASTA, nomeArquivo), "utf8");
  const { dados, conteudo } = separarFrontmatter(texto);
  return {
    rascunho: dados.rascunho === "true",
    post: {
      slug: nomeArquivo.replace(/\.md$/, ""),
      titulo: dados.titulo ?? "(sem título)",
      data: dados.data ?? "1970-01-01",
      resumo: dados.resumo ?? "",
      tags: lerTags(dados.tags),
      minutos: minutosDeLeitura(conteudo),
      markdown: conteudo,
    },
  };
}

/** Todos os posts publicados, do mais novo para o mais antigo */
export function listarPosts(): Post[] {
  return fs
    .readdirSync(PASTA)
    .filter((arquivo) => arquivo.endsWith(".md"))
    .map(lerArquivo)
    .filter((lido) => !lido.rascunho)
    .map((lido) => lido.post)
    .sort((a, b) => b.data.localeCompare(a.data));
}

export function listarResumos(): ResumoPost[] {
  return listarPosts().map((post) => ({
    slug: post.slug,
    titulo: post.titulo,
    data: post.data,
    resumo: post.resumo,
    tags: post.tags,
    minutos: post.minutos,
  }));
}

export function buscarPost(slug: string): Post | undefined {
  return listarPosts().find((post) => post.slug === slug);
}

/** Post anterior (mais antigo) e próximo (mais novo) */
export function vizinhos(slug: string) {
  const posts = listarResumos();
  const i = posts.findIndex((post) => post.slug === slug);
  return { maisNovo: posts[i - 1], maisAntigo: posts[i + 1] };
}

export function listarTags(): { tag: string; quantidade: number }[] {
  const contagem = new Map<string, number>();
  for (const post of listarPosts()) {
    for (const tag of post.tags) contagem.set(tag, (contagem.get(tag) ?? 0) + 1);
  }
  return [...contagem.entries()]
    .map(([tag, quantidade]) => ({ tag, quantidade }))
    .sort((a, b) => b.quantidade - a.quantidade || a.tag.localeCompare(b.tag));
}

export function postsDaTag(tag: string): ResumoPost[] {
  return listarResumos().filter((post) => post.tags.includes(tag));
}

/**
 * Markdown → HTML. Os posts são escritos por nós (conteúdo confiável).
 * Se o Markdown viesse de usuários, seria preciso "sanitizar" o HTML
 * (ex.: com DOMPurify) para evitar injeção de scripts (XSS).
 */
export function paraHtml(markdown: string): string {
  return marked.parse(markdown, { async: false });
}

export function formatarData(data: string): string {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", { dateStyle: "long" });
}
