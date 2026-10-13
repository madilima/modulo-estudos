import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Erros" };

export default function PaginaErros() {
  return (
    <>
      <h1 className="text-2xl font-bold">Arquivos especiais: loading, error e not-found</h1>
      <ul className="mt-4 list-disc space-y-2 pl-6">
        <li>
          <Link href="/erro/quebrado" className="text-indigo-600 underline dark:text-indigo-400">
            Abrir uma página que quebra
          </Link>{" "}
          — mostra o <code>loading.tsx</code> e depois o <code>error.tsx</code> com o botão &quot;Tentar de novo&quot;.
        </li>
        <li>
          <Link href="/pagina-que-nao-existe" className="text-indigo-600 underline dark:text-indigo-400">
            Abrir uma URL que não existe
          </Link>{" "}
          — mostra o <code>app/not-found.tsx</code>.
        </li>
      </ul>
    </>
  );
}
