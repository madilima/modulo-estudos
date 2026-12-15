// Testes das funções puras e da leitura dos posts (rode com: npm test)
import { describe, expect, it, vi } from "vitest";

// "server-only" só existe dentro do Next.js; no teste, vira um módulo vazio
vi.mock("server-only", () => ({}));

const { lerTags, minutosDeLeitura, separarFrontmatter } = await import("./frontmatter");
const { buscarPost, listarPosts, listarTags, postsDaTag, vizinhos } = await import("./posts");

describe("frontmatter", () => {
  it("separa o cabeçalho do conteúdo", () => {
    const { dados, conteudo } = separarFrontmatter("---\ntitulo: Olá: mundo\ndata: 2026-01-02\n---\n\n# Texto");
    expect(dados).toEqual({ titulo: "Olá: mundo", data: "2026-01-02" });
    expect(conteudo).toBe("# Texto");
  });

  it("aceita arquivo sem cabeçalho", () => {
    expect(separarFrontmatter("só texto")).toEqual({ dados: {}, conteudo: "só texto" });
  });

  it("normaliza as tags", () => {
    expect(lerTags("React, Next.js , boas-práticas,")).toEqual(["react", "nextjs", "boas-praticas"]);
    expect(lerTags(undefined)).toEqual([]);
  });

  it("calcula o tempo de leitura", () => {
    expect(minutosDeLeitura("poucas palavras")).toBe(1);
    expect(minutosDeLeitura("palavra ".repeat(1000))).toBe(5);
  });
});

describe("posts", () => {
  it("lista do mais novo para o mais antigo e esconde rascunhos", () => {
    const posts = listarPosts();
    const datas = posts.map((p) => p.data);
    expect(datas).toEqual([...datas].sort().reverse());
    expect(posts.some((p) => p.slug === "rascunho-testes-no-next")).toBe(false);
  });

  it("encontra um post pelo slug", () => {
    expect(buscarPost("dinheiro-em-centavos")?.titulo).toBe("Guarde dinheiro em centavos");
    expect(buscarPost("nao-existe")).toBeUndefined();
  });

  it("conta as tags e filtra por tag", () => {
    const tags = listarTags();
    expect(tags.find((t) => t.tag === "nextjs")?.quantidade).toBe(2);
    expect(postsDaTag("cobol").map((p) => p.slug)).toEqual(["por-que-aprender-cobol-em-2026"]);
  });

  it("acha o post anterior e o próximo", () => {
    const { maisNovo, maisAntigo } = vizinhos("estado-derivado-no-react");
    expect(maisNovo?.slug).toBe("server-components-sem-misterio");
    expect(maisAntigo?.slug).toBe("dinheiro-em-centavos");
  });
});
