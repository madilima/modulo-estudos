// proxy.ts (antigo middleware.ts): roda ANTES de cada requisição chegar às rotas.
// Bom para redirecionamentos, cabeçalhos e checagens rápidas.
// Não serve para buscar dados lentos nem como única proteção de login.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // Endereço antigo que mudou: redireciona
  if (request.nextUrl.pathname === "/inicio") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Segue normalmente, acrescentando um cabeçalho na resposta
  const resposta = NextResponse.next();
  resposta.headers.set("x-exemplo-proxy", "passou-pelo-proxy");
  return resposta;
}

export const config = {
  // Não roda para arquivos estáticos e imagens otimizadas
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
