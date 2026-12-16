import { client } from "@/sanity/lib/client";
import {
  collectionBySlugQuery,
  photographsByCollectionQuery,
} from "@/sanity/lib/queries";
import Fancybox from "@/app/components/Fancybox";
import { fullSizeImageUrl } from "@/sanity/lib/image";
import { Image } from "next-sanity/image";
import { notFound } from "next/navigation";
import { getPhotoMetadata } from "@/utils/metadata";
import { generateFilterOptions } from "@/utils/filtering";

export const dynamic = "force-dynamic";

export default async function CollectionPage({ params }) {
  const { slug } = await params;

  const collection = await client.fetch(collectionBySlugQuery, { slug });

  if (!collection) {
    notFound();
  }

  const photos = await client.fetch(photographsByCollectionQuery, {
    collectionId: collection._id,
  });

  const filters = generateFilterOptions(photos, collection.filters ?? []);

  console.log("Configured filters:", collection.filters);
  console.log("Generated filters:", filters);

  return (
    <main className={"px-52"}>
      <h1>{collection.title}</h1>
      <p>{collection.description}</p>

      <Fancybox>
        <div
          className={
            "grid grid-cols-3 gap-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          }
        >
          {photos.map((photo) => {
            const metadata = getPhotoMetadata(photo);

            const photoInfo = {
              title: photo.title,
              description: photo.description,
              location: photo.location,
              country: photo.country,
              locationUrl: photo.locationUrl,
              showExif: photo.showExif,
              objectTypes: photo.objectTypes,
              astroMetadata: photo.astroMetadata,
              metadata,
            };

            return (
              <a
                key={photo._id}
                href={fullSizeImageUrl(photo.image)}
                data-fancybox={collection.slug.current}
                data-photo={JSON.stringify(photoInfo)}
                className="gallery-image group relative aspect-square"
              >
                <Image
                  src={photo.image.asset.url}
                  alt={photo.alt || photo.title}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="h-full w-full object-cover"
                  placeholder={
                    photo.image.asset.metadata.lqip ? "blur" : "empty"
                  }
                  blurDataURL={photo.image.asset.metadata.lqip}
                />
                <div
                  className={
                    "absolute top-0 left-0 h-full w-full bg-linear-15 from-black/40 to-transparent to-60% opacity-0 duration-200 group-hover:opacity-100"
                  }
                ></div>
                <h3
                  className={
                    "absolute bottom-2 left-2 translate-y-2 opacity-0 duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                  }
                >
                  {photo.title}
                </h3>
              </a>
            );
          })}
        </div>
      </Fancybox>
    </main>
  );
}
