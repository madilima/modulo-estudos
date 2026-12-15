// Mostrado quando a URL não existe ou quando uma página chama notFound()
import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl">🔍</p>
      <h1 className="mt-4 text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-zinc-500">O endereço não existe (erro 404).</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">
        Voltar ao início
      </Link>
    </div>
  );
}
