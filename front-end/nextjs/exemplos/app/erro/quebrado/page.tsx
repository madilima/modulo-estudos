import { connection } from "next/server";

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms));

export default async function PaginaQuebrada() {
  await connection(); // roda a cada requisição (um erro no build derrubaria o build)
  await esperar(1000); // dá tempo de ver o loading.tsx
  throw new Error("Falha simulada ao buscar os dados");
}
