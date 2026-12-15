// GET /api/links/{codigo} → estatísticas públicas de um link (sem contar clique)
import { connection } from "next/server";
import { buscarLink } from "@/lib/links";

export async function GET(_request: Request, contexto: RouteContext<"/api/links/[codigo]">) {
  await connection(); // sempre o número de cliques atual
  const { codigo } = await contexto.params;
  const link = buscarLink(codigo);

  if (!link) return Response.json({ erro: "Link não encontrado" }, { status: 404 });

  return Response.json({ codigo: link.codigo, url: link.url, cliques: link.cliques, criadoEm: link.criadoEm });
}
