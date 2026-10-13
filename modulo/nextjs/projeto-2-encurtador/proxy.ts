// Checagem OTIMISTA: se nem existe o cookie de sessão, nem adianta abrir o
// painel; manda direto para o login. Isso é rápido, mas não basta como
// segurança: a verificação de verdade (assinatura e validade) acontece em
// exigirLogin(), dentro da página e de cada Server Action.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.has("sessao")) {
    return NextResponse.redirect(new URL("/entrar", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/painel/:path*"],
};
