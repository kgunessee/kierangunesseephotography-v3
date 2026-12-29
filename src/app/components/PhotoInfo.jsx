import { formatIntegrationTime } from "@/utils/metadata";
import { LocationIcon } from "@/app/components/Icons";
import { useMediaQuery } from "@/utils/useMediaQuery";

export default function PhotoInfo({ photo }) {
  if (!photo) return null;
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const metadata = photo.metadata ?? {};
  const astro = photo.astroMetadata ?? {};

  const hasAstroMetadata = Object.entries(astro).some(
    ([key, value]) =>
      !key.startsWith("_") &&
      value != null &&
      value !== "" &&
      (!Array.isArray(value) || value.length > 0),
  );

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "Europe/London",
    });

  console.log(metadata.dateTaken);

  // Conventional camera metadata

  const cameraSettings = [
    [
      "Camera",
      [metadata.cameraMake, metadata.cameraModel].filter(Boolean).join(" "),
    ],
    ["Lens", metadata.lensModel],
    ["Aperture", metadata.aperture],
    ["Shutter Speed", metadata.shutterSpeed],
    ["ISO", metadata.iso],
    ["Focal Length", metadata.focalLength],
  ];

  // Astrophotography metadata

  const astroSettings = [
    ["Constellation", astro.constellation],
    ["Colour Palette", astro.colourPalette],
    ["Camera Type", astro.cameraType],
    ["Camera", astro.camera],
    ["Telescope", astro.telescope],
    ["Mount", astro.mount],
    ["Guide Camera", astro.guideCamera],
    ["Guide Scope", astro.guideScope],
    [
      "Focal Length",
      astro.focalLength != null ? `${astro.focalLength}mm` : null,
    ],
    ["Focal Ratio", astro.focalRatio != null ? `ƒ/${astro.focalRatio}` : null],
    ["Filters", astro.filters?.join(", ")],
    ["Integration Time", formatIntegrationTime(astro.integrationMinutes)],
    [
      "Exposure Duration",
      astro.exposureSeconds != null ? `${astro.exposureSeconds}s` : null,
    ],
    ["Exposure Count", astro.exposureCount],
    ["Gain", astro.gain],
    ["Offset", astro.offset],
    [
      "Sensor Temperature",
      astro.sensorTemperature != null ? `${astro.sensorTemperature}°C` : null,
    ],
    ["Acquisition Software", astro.acquisitionSoftware],
    ["Processing Software", astro.processingSoftware],
  ];

  return (
    <div className="">
      {/* General photograph information */}

      <h2 className={"mb-1 text-2xl font-semibold"}>{photo.title}</h2>
      <div className={"flex gap-0.5"}>
        <p className={"text-blue-300/80"}>
          {metadata.dateTaken && (
            <span>{formatDate(metadata.dateTaken)} // </span>
          )}
          <span>
            {[photo.location, photo.region, photo.country]
              .filter(Boolean)
              .join(", ")}
          </span>
          {astro.catalogueIds && astro.catalogueIds?.join(", ")}
        </p>

        {photo.locationUrl && (
          <a
            className={"hover:opacity-80"}
            href={photo.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isDesktop && <LocationIcon />}
          </a>
        )}
      </div>

      <h3 className={"mt-4 mb-2 text-lg font-semibold"}>Image Details</h3>

      {/* Conventional camera metadata */}

      {!hasAstroMetadata && photo.showExif !== false && (
        <div>
          <ul className={"list-disc pl-3"}>
            {cameraSettings
              .filter(([, value]) => value != null && value !== "")
              .map(([label, value]) => (
                <li className={"mb-1"} key={label}>
                  <strong>{label}</strong>: {value}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Astrophotography metadata */}

      {hasAstroMetadata && (
        <div>
          <ul className={"list-disc pl-3"}>
            {astroSettings
              .filter(([, value]) => value != null && value !== "")
              .map(([label, value]) => (
                <li className={"mb-1"} key={label}>
                  <strong>{label}</strong>: {value}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Shared metadata */}
      <hr className={"my-4 h-[1px] border-none bg-white/40"} />
      {photo.description && <p className={"mb-4"}>{photo.description}</p>}
      {photo.locationUrl && !isDesktop && (
        <a
          className={"bg-white/10 px-2 py-1 hover:opacity-80"}
          href={photo.locationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View location
        </a>
      )}

      {/*{metadata.resolution && (*/}
      {/*  <p className={"mt-2 text-sm opacity-30"}>*/}
      {/*    Resolution: {metadata.resolution}*/}
      {/*  </p>*/}
      {/*)}*/}
    </div>
  );
}
