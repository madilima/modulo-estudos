// Testes das regras do encurtador (rode com: npm test)
import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({})); // "server-only" só existe dentro do Next.js

beforeAll(() => {
  process.env.ENCURTADOR_DB = ":memory:"; // banco descartável, só para o teste
});

const { esquemaNovoLink, gerarCodigo } = await import("./validacao");
const { criarToken, tokenValido } = await import("./token");

describe("validação do link", () => {
  it("aceita http e https, com ou sem apelido", () => {
    expect(esquemaNovoLink.safeParse({ url: "https://nextjs.org/docs", codigo: "" }).success).toBe(true);
    expect(esquemaNovoLink.safeParse({ url: " http://exemplo.com ", codigo: "meu-link" }).data).toEqual({
      url: "http://exemplo.com",
      codigo: "meu-link",
    });
  });

  it.each(["", "nextjs.org", "ftp://arquivos.com", "javascript:alert(1)"])('recusa a URL "%s"', (url) => {
    expect(esquemaNovoLink.safeParse({ url }).success).toBe(false);
  });

  it.each(["ab", "com espaço", "acentuação", "painel", "API"])('recusa o apelido "%s"', (codigo) => {
    expect(esquemaNovoLink.safeParse({ url: "https://a.com", codigo }).success).toBe(false);
  });

  it("gera códigos de 6 caracteres sem letras confusas", () => {
    const codigos = Array.from({ length: 200 }, () => gerarCodigo());
    expect(codigos.every((c) => /^[a-zA-Z2-9]{6}$/.test(c) && !/[0O1lI]/.test(c))).toBe(true);
    expect(new Set(codigos).size).toBeGreaterThan(195); // quase nunca repete
  });
});

describe("token de sessão", () => {
  const segredo = "x".repeat(32);

  it("valida um token recém-criado", () => {
    expect(tokenValido(criarToken(segredo), segredo)).toBe(true);
  });

  it("recusa token adulterado, de outro segredo ou vencido", () => {
    const token = criarToken(segredo, 1000);
    const [validade, assinatura] = token.split(".");
    expect(tokenValido(`${Number(validade) + 999999}.${assinatura}`, segredo, 2000)).toBe(false);
    expect(tokenValido(token, "y".repeat(32), 2000)).toBe(false);
    expect(tokenValido(token, segredo, Number(validade) + 1)).toBe(false);
    expect(tokenValido(undefined, segredo)).toBe(false);
  });
});

describe("banco de dados (SQLite em memória)", () => {
  it("cria, conta cliques, lista e remove", async () => {
    const { criarLink, registrarClique, buscarLink, listarLinks, removerLink, estatisticas, CodigoEmUsoError } =
      await import("./links");

    const link = criarLink("https://react.dev", "react");
    expect(link).toMatchObject({ codigo: "react", url: "https://react.dev", cliques: 0 });

    // apelido igual (ignorando maiúsculas) é recusado
    expect(() => criarLink("https://outro.com", "REACT")).toThrow(CodigoEmUsoError);

    expect(registrarClique("react")).toBe("https://react.dev");
    expect(registrarClique("react")).toBe("https://react.dev");
    expect(registrarClique("nao-existe")).toBeUndefined();
    expect(buscarLink("react")?.cliques).toBe(2);

    const sorteado = criarLink("https://nextjs.org");
    expect(sorteado.codigo).toHaveLength(6);
    expect(listarLinks().map((l) => l.codigo)).toEqual([sorteado.codigo, "react"]);
    expect(estatisticas()).toEqual({ links: 2, cliques: 2 });

    expect(removerLink(link.id)).toBe(true);
    expect(removerLink(link.id)).toBe(false);
    expect(estatisticas()).toEqual({ links: 1, cliques: 0 });
  });
});
