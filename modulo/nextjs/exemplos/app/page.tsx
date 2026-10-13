import Link from "next/link";

const EXEMPLOS = [
  { href: "/rotas", capitulo: 2, titulo: "Rotas por pastas, rota dinâmica, 404", arquivo: "app/rotas/" },
  { href: "/servidor-cliente", capitulo: 3, titulo: "Server Components x Client Components", arquivo: "app/servidor-cliente/" },
  { href: "/dados", capitulo: 4, titulo: "Busca de dados, \"use cache\" e streaming com Suspense", arquivo: "app/dados/" },
  { href: "/acoes", capitulo: 5, titulo: "Server Actions: livro de visitas", arquivo: "app/acoes/" },
  { href: "/api/hora", capitulo: 5, titulo: "Route Handler (GET /api/hora)", arquivo: "app/api/hora/route.ts" },
  { href: "/erro", capitulo: 5, titulo: "error.tsx, loading.tsx e not-found", arquivo: "app/erro/" },
  { href: "/inicio", capitulo: 5, titulo: "proxy.ts (redireciona /inicio para /)", arquivo: "proxy.ts" },
];

// Server Component (o padrão): roda no servidor e manda HTML pronto.
// Nenhum JavaScript desta página vai para o navegador.
export default function Inicio() {
  return (
    <>
      <h1 className="text-3xl font-bold">Exemplos de Next.js</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Um exemplo para cada capítulo do material. O código de cada um está na pasta indicada.
      </p>
      <ul className="mt-6 grid gap-3">
        {EXEMPLOS.map((exemplo) => (
          <li key={exemplo.href}>
            <Link
              href={exemplo.href}
              className="block rounded-xl border border-zinc-200 bg-white p-4 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="text-xs text-zinc-500">Capítulo {exemplo.capitulo}</span>
              <span className="block font-semibold">{exemplo.titulo}</span>
              <code className="text-xs text-indigo-600 dark:text-indigo-400">{exemplo.arquivo}</code>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
