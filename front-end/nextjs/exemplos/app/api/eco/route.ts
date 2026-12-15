// Route Handler: POST /api/eco com corpo JSON {"nome": "..."}
// Teste no terminal:
//   curl -X POST localhost:3000/api/eco -H "Content-Type: application/json" -d '{"nome":"Maria"}'
import { z } from "zod";

const esquema = z.object({ nome: z.string().trim().min(1).max(50) });

export async function POST(request: Request) {
  const corpo = await request.json().catch(() => null); // JSON inválido vira null
  const resultado = esquema.safeParse(corpo);

  if (!resultado.success) {
    return Response.json({ erro: 'Envie um JSON como {"nome": "Maria"}' }, { status: 400 });
  }

  return Response.json({ mensagem: `Olá, ${resultado.data.nome}!` }, { status: 201 });
}
