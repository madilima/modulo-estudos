import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl">📭</p>
      <h1 className="mt-4 text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-zinc-500">Esse post ou essa tag não existe (ou ainda é um rascunho).</p>
      <Link href="/blog" className="mt-6 inline-block font-medium text-violet-600">
        Ver todos os posts →
      </Link>
    </div>
  );
}
