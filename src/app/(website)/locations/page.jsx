import { sanityFetch } from "@/sanity/lib/fetch";
import { collectionsQuery } from "@/sanity/lib/queries";
import { Image } from "next-sanity/image";
import Link from "next/link";

export const revalidate = 300;

export const metadata = {
  title: "Photography",
  description:
    "Browse photography collections by Kieran Gunessee, including landscapes, astrophotography, macro and more.",

  alternates: {
    canonical: "/photography",
  },
};

export default async function PhotographyPage() {
  const allCollections = await sanityFetch(collectionsQuery);

  const collections = allCollections.filter((collection) =>
    collection.tags?.includes("location"),
  );

  return (
    <main>
      <h1>Gallery Overview</h1>

      <div className={"flex"}>
        {collections.map((collection) => (
          <Link key={collection._id} href={`/${collection.slug.current}`}>
            {collection.coverImage?.image?.asset && (
              <div className="group relative aspect-square overflow-hidden">
                <Image
                  src={collection.coverImage.image.asset.url}
                  alt={collection.coverImage.alt || collection.title}

                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover duration-150 group-hover:scale-105"
                  width={"300"}
                  height={"300"}
                />
                <div
                  className={
                    "absolute top-0 left-0 h-full w-full bg-linear-to-tr from-black/70 to-transparent to-40%"
                  }
                ></div>
                <h3 className={"absolute bottom-2 left-2"}>
                  {collection.title}
                </h3>
              </div>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}
