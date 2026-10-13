import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Encurta — encurtador de links", template: "%s · Encurta" },
  description: "Encurte links longos e acompanhe os cliques.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            🔗 Encurta
          </Link>
          <Link href="/painel" className="text-sm text-slate-500 hover:text-teal-600">
            Painel
          </Link>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16">{children}</main>
      </body>
    </html>
  );
}
