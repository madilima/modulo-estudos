// GET /{codigo} → redireciona para o endereço original e conta o clique.
// É um Route Handler (e não uma página) porque a resposta é só um
// redirecionamento HTTP, sem HTML.
// As pastas fixas (painel, entrar, api...) têm prioridade sobre [codigo].
import { NextResponse, type NextRequest } from "next/server";
import { registrarClique } from "@/lib/links";

export async function GET(request: NextRequest, contexto: RouteContext<"/[codigo]">) {
  const { codigo } = await contexto.params;
  const destino = registrarClique(codigo);

  if (!destino) {
    return NextResponse.redirect(new URL(`/nao-encontrado?codigo=${encodeURIComponent(codigo)}`, request.url));
  }

  // 307 = redirecionamento temporário: o navegador não guarda para sempre,
  // então cada visita passa por aqui e o clique é contado
  return NextResponse.redirect(destino, 307);
}
