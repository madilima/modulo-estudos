// Route Handler: GET /api/hora → JSON
// Arquivos route.ts usam as APIs Web padrão (Request e Response).
import { connection } from "next/server";

export async function GET() {
  await connection(); // sem isto, a resposta seria gerada uma vez só, no build
  const agora = new Date();
  return Response.json({
    iso: agora.toISOString(),
    horaDeBrasilia: agora.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" }),
  });
}
