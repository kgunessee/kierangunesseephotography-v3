import { client } from "@/sanity/lib/client";
import { siteConfig } from "@/utils/site";

export default async function sitemap() {
  const collections = await client.fetch(`
    *[
      _type == "collection" &&
      defined(slug.current)
    ] {
      "slug": slug.current
    }
  `);

  const staticPages = ["/", "/gallery", "/locations", "/equipment"];

  const collectionPages = collections.map(
    (collection) => `/${collection.slug}`,
  );

  const allPages = [...new Set([...staticPages, ...collectionPages])];

  return allPages.map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
}
