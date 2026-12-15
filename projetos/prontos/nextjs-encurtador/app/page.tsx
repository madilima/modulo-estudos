import { connection } from "next/server";
import { Suspense } from "react";
import { estatisticas } from "@/lib/links";
import { FormularioEncurtar } from "./formulario-encurtar";

// Números que mudam a cada clique: lidos a cada requisição.
// Sem o connection(), a leitura síncrona do SQLite seria feita UMA vez,
// no build, e o número ficaria congelado para sempre.
async function Numeros() {
  await connection();
  const { links, cliques } = estatisticas();
  return (
    <p className="mt-10 text-center text-sm text-slate-500">
      {links.toLocaleString("pt-BR")} links criados · {cliques.toLocaleString("pt-BR")} cliques
    </p>
  );
}

export default function Inicio() {
  return (
    <div className="mx-auto max-w-2xl pt-10">
      <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
        Links longos? <span className="text-teal-600">Encurta.</span>
      </h1>
      <p className="mt-4 text-center text-lg text-slate-600 dark:text-slate-400">
        Cole um endereço, escolha um apelido se quiser, e compartilhe um link curto.
      </p>

      <div className="mt-10">
        <FormularioEncurtar />
      </div>

      <Suspense fallback={<p className="mt-10 text-center text-sm text-slate-400">…</p>}>
        <Numeros />
      </Suspense>
    </div>
  );
}
