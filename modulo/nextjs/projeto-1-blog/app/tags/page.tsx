import type { Metadata } from "next";
import Link from "next/link";
import { listarTags } from "@/lib/posts";

export const metadata: Metadata = { title: "Tags", description: "Os assuntos do blog." };

export default function PaginaTags() {
  const tags = listarTags();
  return (
    <>
      <h1 className="text-3xl font-bold">Tags</h1>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {tags.map(({ tag, quantidade }) => (
          <li key={tag}>
            <Link
              href={`/tags/${tag}`}
              className="flex justify-between rounded-lg border border-zinc-200 px-4 py-3 hover:border-violet-400 dark:border-zinc-800"
            >
              <span>#{tag}</span>
              <span className="text-zinc-400">
                {quantidade} {quantidade === 1 ? "post" : "posts"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
