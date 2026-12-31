"use client";

import { memo } from "react";
import { Image } from "next-sanity/image";
import Fancybox from "@/app/components/Fancybox";
import { fullSizeImageUrl } from "@/sanity/lib/image";
import { getPhotoMetadata } from "@/utils/metadata";

// memo: only redraws when the photos change, not when the
// filter menu opens or closes
function PhotoGrid({ photos, slug, isDesktop }) {
  return (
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
            region: photo.region,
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
              href={fullSizeImageUrl(photo.image, isDesktop ? 3840 : 2048)}
              data-fancybox={slug}
              data-photo={JSON.stringify(photoInfo)}
              data-download-src={`${photo.image.asset.url}?dl=`}
              className="gallery-image group relative aspect-square"
            >
              <Image
                src={photo.image.asset.url}
                alt={photo.alt || photo.title}
                sizes="(max-width: 639px) 33vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                className="h-full w-full object-cover"
                placeholder={photo.image.asset.metadata.lqip ? "blur" : "empty"}
                blurDataURL={photo.image.asset.metadata.lqip}
              />

              <div
                className={
                  "absolute top-0 left-0 h-full w-full bg-linear-15 from-black/60 to-transparent to-60% opacity-0 duration-200 group-hover:opacity-100"
                }
              ></div>

              <h3
                className={
                  "absolute bottom-2 left-3 translate-y-2 text-base opacity-0 duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:text-lg"
                }
              >
                {photo.title}
              </h3>
            </a>
          );
        })}
      </div>
    </Fancybox>
  );
}

export default memo(PhotoGrid);
