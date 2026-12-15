"use client";
// "use client" marca a FRONTEIRA: este arquivo (e o que ele importa) vai para
// o navegador. Só aqui dá para usar useState, onClick, useEffect, window...
import { useState } from "react";

export function Contador({ inicial }: { inicial: number }) {
  const [valor, setValor] = useState(inicial);

  return (
    <div className="mt-2 flex items-center gap-3">
      <button
        onClick={() => setValor(valor - 1)}
        className="rounded-md border border-zinc-300 px-3 py-1 dark:border-zinc-700"
        aria-label="diminuir"
      >
        −
      </button>
      <output className="w-10 text-center text-xl font-bold">{valor}</output>
      <button
        onClick={() => setValor(valor + 1)}
        className="rounded-md border border-zinc-300 px-3 py-1 dark:border-zinc-700"
        aria-label="aumentar"
      >
        +
      </button>
    </div>
  );
}
