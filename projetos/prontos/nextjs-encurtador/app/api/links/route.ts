// API JSON para outros sistemas (um app, um script, o Postman...)
//
// POST /api/links   corpo: {"url": "https://...", "codigo": "opcional"}  → 201
// GET  /api/links   lista tudo (só com a sessão de administradora)       → 200 / 401
import { z } from "zod";
import { CodigoEmUsoError, criarLink, listarLinks } from "@/lib/links";
import { estaLogada } from "@/lib/sessao";
import { esquemaNovoLink } from "@/lib/validacao";

export async function POST(request: Request) {
  const corpo = await request.json().catch(() => null);
  const resultado = esquemaNovoLink.safeParse(corpo ?? {});
  if (!resultado.success) {
    return Response.json({ erros: z.flattenError(resultado.error).fieldErrors }, { status: 400 });
  }

  try {
    const link = criarLink(resultado.data.url, resultado.data.codigo);
    const urlCurta = new URL(`/${link.codigo}`, request.url).toString();
    return Response.json({ ...link, urlCurta }, { status: 201 });
  } catch (erro) {
    if (erro instanceof CodigoEmUsoError) {
      return Response.json({ erros: { codigo: [erro.message] } }, { status: 409 });
    }
    throw erro;
  }
}

export async function GET() {
  if (!(await estaLogada())) {
    return Response.json({ erro: "Faça login no painel" }, { status: 401 });
  }
  return Response.json(listarLinks());
}
