import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// next/font baixa a fonte no build e serve do próprio site (sem pedir ao Google
// a cada visita) e evita o "pulo" do texto quando a fonte carrega
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Metadados padrão. As páginas podem sobrescrever (o %s vira o título delas)
export const metadata: Metadata = {
  title: { default: "Exemplos de Next.js", template: "%s · Exemplos de Next.js" },
  description: "Um exemplo de cada capítulo do material de Next.js",
};

const MENU = [
  { href: "/", texto: "Início" },
  { href: "/rotas", texto: "Rotas" },
  { href: "/servidor-cliente", texto: "Server x Client" },
  { href: "/dados", texto: "Dados e cache" },
  { href: "/acoes", texto: "Server Actions" },
  { href: "/erro", texto: "Erros" },
];

// O layout raiz é obrigatório e precisa ter <html> e <body>.
// Ele NÃO renderiza de novo ao navegar: o menu fica, só o {children} troca.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <nav className="mx-auto flex max-w-4xl flex-wrap gap-1 px-4 py-3">
            {MENU.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                {item.texto}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
