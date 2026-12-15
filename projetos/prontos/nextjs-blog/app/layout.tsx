import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { SITE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Metadados herdados por todas as páginas
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url), // transforma caminhos relativos em URLs completas
  title: { default: SITE.nome, template: `%s · ${SITE.nome}` },
  description: SITE.descricao,
  authors: [{ name: SITE.autora }],
  openGraph: { siteName: SITE.nome, locale: "pt_BR", type: "website" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

const MENU = [
  { href: "/blog", texto: "Blog" },
  { href: "/tags", texto: "Tags" },
  { href: "/sobre", texto: "Sobre" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
            <Link href="/" className="text-lg font-bold tracking-tight">
              📓 {SITE.nome}
            </Link>
            <nav className="flex gap-4 text-sm">
              {MENU.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-violet-600">
                  {item.texto}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">{children}</main>

        <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
          {SITE.nome} · por {SITE.autora} ·{" "}
          <a href="/feed.xml" className="underline">
            RSS
          </a>
        </footer>
      </body>
    </html>
  );
}
