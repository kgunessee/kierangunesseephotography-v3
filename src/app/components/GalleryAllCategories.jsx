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

export default async function GalleryAllCategories() {
  const collections = await sanityFetch(collectionsQuery);

  return (
    <section className={"px-50"}>
      <h1 className={"text-almost-white my-4 text-3xl"}>Gallery</h1>

      <div
        className={
          "grid grid-cols-1 gap-4 pb-4 sm:grid-cols-2 md:grid-cols-3 md:gap-2 2xl:grid-cols-3"
        }
      >
        {collections.map((collection) => (
          <Link key={collection._id} href={`/${collection.slug.current}`}>
            {collection.coverImage?.image?.asset && (
              <div className="group relative overflow-hidden">
                <Image
                  src={collection.coverImage.image.asset.url}
                  alt={collection.coverImage.alt || collection.title}

                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="h-52 object-cover duration-200 group-hover:scale-[1.025]"
                />
                <div
                  className={
                    "absolute top-0 left-0 h-full w-full bg-linear-to-tr from-black/70 to-transparent to-60%"
                  }
                ></div>
                <h3 className={"absolute bottom-2 left-3 text-xl uppercase"}>
                  {collection.title}
                </h3>
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
