"use client";
import { useState, type ReactNode } from "react";

// Recebe children: pode ser um Server Component já renderizado
export function PainelExpansivel({ titulo, children }: { titulo: string; children: ReactNode }) {
  const [aberto, setAberto] = useState(false);

  return (
    <section className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <button onClick={() => setAberto(!aberto)} className="font-semibold" aria-expanded={aberto}>
        {aberto ? "▼" : "▶"} {titulo}
      </button>
      {aberto && <div className="mt-2">{children}</div>}
    </section>
  );
}
