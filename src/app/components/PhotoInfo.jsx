import { formatIntegrationTime } from "@/utils/metadata";

export default function PhotoInfo({ photo }) {
  if (!photo) return null;

  const metadata = photo.metadata ?? {};
  const astro = photo.astroMetadata ?? {};

  const hasAstroMetadata = Object.entries(astro).some(
    ([key, value]) =>
      !key.startsWith("_") &&
      value != null &&
      value !== "" &&
      (!Array.isArray(value) || value.length > 0),
  );

  // Conventional camera metadata

  const cameraSettings = [
    ["Camera", metadata.cameraModel],
    ["Lens", metadata.lensModel],
    ["Aperture", metadata.aperture],
    ["Shutter Speed", metadata.shutterSpeed],
    ["ISO", metadata.iso],
    ["Focal Length", metadata.focalLength],
  ];

  // Astrophotography metadata

  const astroSettings = [
    ["Catalogue IDs", astro.catalogueIds?.join(", ")],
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
    ["Focal Ratio", astro.focalRatio != null ? `f/${astro.focalRatio}` : null],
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
    <div className="space-y-4">
      {/* General photograph information */}

      <h2>{photo.title}</h2>

      {photo.description && <p>{photo.description}</p>}
      {photo.location && <p>{photo.location}</p>}
      {photo.country && <p>{photo.country}</p>}

      {/* Conventional camera metadata */}

      {!hasAstroMetadata && photo.showExif !== false && (
        <div>
          <ul className={"list-disc pl-3"}>
            {cameraSettings
              .filter(([, value]) => value != null && value !== "")
              .map(([label, value]) => (
                <li key={label}>
                  <strong>{label}</strong>: {value}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Astrophotography metadata */}

      {hasAstroMetadata && (
        <div>
          <h3>Astrophotography Metadata</h3>
          <ul className={"list-disc pl-3"}>
            {astroSettings
              .filter(([, value]) => value != null && value !== "")
              .map(([label, value]) => (
                <li key={label}>
                  <strong>{label}</strong>: {value}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Shared metadata */}

      {metadata.resolution && <p>Resolution: {metadata.resolution}</p>}

      {metadata.dateTaken && <p>Date Taken: {metadata.dateTaken}</p>}

      {photo.locationUrl && (
        <a href={photo.locationUrl} target="_blank" rel="noopener noreferrer">
          View Location
        </a>
      )}
    </div>
  );
}
