import { client } from "@/sanity/lib/client";
import { photographsQuery } from "@/sanity/lib/queries";
import {
  thumbnailUrl,
  fullSizeImageUrl,
  originalImageUrl,
} from "@/sanity/lib/image";
import { getPhotoMetadata } from "@/utils/metadata";

export const dynamic = "force-dynamic";

export default async function TestGallery() {
  const photos = await client.fetch(photographsQuery);

  console.log(photos);

  return (
    <main className="mx-auto max-w-7xl p-8">
      <h1 className="mb-2 text-3xl font-bold">Photography Test Gallery</h1>

      <p className="mb-8 opacity-60">
        {photos.length} photographs retrieved from Sanity
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => {
          const metadata = getPhotoMetadata(photo);
          const dimensions = photo.image.asset.metadata.dimensions;

          const cameraSettings = [
            ["Camera Make", metadata.cameraMake],
            ["Camera Model", metadata.cameraModel],
            ["Lens", metadata.lensModel],
            ["Aperture", metadata.aperture],
            ["Shutter Speed", metadata.shutterSpeed],
            ["ISO", metadata.iso],
            ["Focal Length", metadata.focalLength],
            ["35mm Equivalent", metadata.focalLength35mm],
            ["Exposure Compensation", metadata.exposureCompensation],
            ["Flash", metadata.flash],
          ];

          return (
            <article
              key={photo._id}
              className="overflow-hidden rounded-lg border border-neutral-500/30"
            >
              <img
                src={thumbnailUrl(photo.image)}
                alt={photo.alt || photo.title}
                width={dimensions.width}
                height={dimensions.height}
                className="h-auto w-full"
                loading="lazy"
              />

              <div className="p-4">
                <h2 className="text-xl font-semibold">{photo.title}</h2>

                <p className="mb-4 text-sm opacity-60">
                  {[photo.location, photo.country].filter(Boolean).join(", ")}
                </p>

                {photo.showExif !== false && (
                  <div className="space-y-2 text-sm">
                    {cameraSettings
                      .filter(
                        ([, value]) =>
                          value !== null && value !== undefined && value !== "",
                      )
                      .map(([label, value]) => (
                        <div
                          key={label}
                          className="flex justify-between gap-4 border-b border-neutral-500/20 pb-2"
                        >
                          <span className="opacity-60">{label}</span>

                          <span className="text-right">{value}</span>
                        </div>
                      ))}
                  </div>
                )}

                <p className="mt-4 text-sm">
                  Resolution: {metadata.resolution}
                </p>

                {metadata.dateTaken && (
                  <p className="text-sm">Date taken: {metadata.dateTaken}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {photo.collections?.map((collection) => (
                    <span
                      key={collection._id}
                      className="rounded bg-neutral-500/15 px-2 py-1 text-xs"
                    >
                      {collection.title}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-sm">
                  <a
                    href={fullSizeImageUrl(photo.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    View large image
                  </a>

                  <a
                    href={originalImageUrl(photo.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    View original
                  </a>

                  {photo.locationUrl && (
                    <a
                      href={photo.locationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      View location
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
