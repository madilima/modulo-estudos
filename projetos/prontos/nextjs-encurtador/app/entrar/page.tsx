import type { Metadata } from "next";
import { FormularioEntrar } from "./formulario-entrar";

export const metadata: Metadata = { title: "Entrar", robots: { index: false } };

export default function PaginaEntrar() {
  return (
    <div className="mx-auto max-w-sm pt-16">
      <h1 className="text-2xl font-bold">Entrar no painel</h1>
      <p className="mt-1 text-sm text-slate-500">Área da administradora: veja e remova os links.</p>
      <FormularioEntrar />
    </div>
  );
}
