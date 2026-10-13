// Gera /sitemap.xml: a lista de páginas para os buscadores (Google, Bing...)
import type { MetadataRoute } from "next";
import { listarPosts, listarTags } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = listarPosts();

  const paginas: MetadataRoute.Sitemap = ["", "/blog", "/tags", "/sobre"].map((caminho) => ({
    url: `${SITE.url}${caminho}`,
    lastModified: posts[0]?.data,
    changeFrequency: "weekly",
    priority: caminho === "" ? 1 : 0.7,
  }));

  const paginasDePosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: post.data,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const paginasDeTags: MetadataRoute.Sitemap = listarTags().map(({ tag }) => ({
    url: `${SITE.url}/tags/${tag}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...paginas, ...paginasDePosts, ...paginasDeTags];
}
