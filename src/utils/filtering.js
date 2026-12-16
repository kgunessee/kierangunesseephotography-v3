import { getPhotoMetadata } from "./metadata";

export const filterLabels = {
  objectTypes: "Object Type",
  tags: "Tags",
  location: "Location",
  country: "Country",
  dateTaken: "Date Taken",

  camera: "Camera",
  lens: "Lens",
  focalLength: "Focal Length",
  aperture: "Aperture",
  iso: "ISO",
  shutterSpeed: "Shutter Speed",

  colourPalette: "Colour Palette",
  cameraType: "Camera Type",
  constellation: "Constellation",
  telescope: "Telescope",
  integrationTime: "Integration Time",
  astroFilters: "Filters Used",
};

export function getFilterValues(photo, filterKey) {
  const metadata = getPhotoMetadata(photo);
  const astro = photo.astroMetadata ?? {};

  const dateTaken = metadata.dateTaken;

  // Extract the year from either an EXIF or manual date.
  const year = String(dateTaken ?? "").match(/^\d{4}/)?.[0];

  const values = {
    // General information
    objectTypes: photo.objectTypes,
    tags: photo.tags,
    location: photo.location,
    country: photo.country,
    dateTaken: year,

    // Camera metadata
    camera: astro.camera || metadata.cameraModel,

    lens: metadata.lensModel,

    focalLength:
      astro.focalLength != null
        ? `${astro.focalLength}mm`
        : metadata.focalLength,

    aperture:
      astro.focalRatio != null ? `f/${astro.focalRatio}` : metadata.aperture,

    iso: metadata.iso,
    shutterSpeed: metadata.shutterSpeed,

    // Astrophotography metadata
    colourPalette: astro.colourPalette,
    cameraType: astro.cameraType,
    constellation: astro.constellation,
    telescope: astro.telescope,

    integrationTime:
      astro.integrationMinutes != null
        ? `${astro.integrationMinutes} min`
        : null,

    astroFilters: astro.filters,
  };

  const value = values[filterKey];

  // Make sure the returned value is always an array.
  const valueArray = Array.isArray(value) ? value : [value];

  return valueArray
    .filter((item) => item != null)
    .map((item) => String(item).trim())
    .filter((item) => item !== "");
}

export function generateFilterOptions(photos, configuredFilters = []) {
  return (
    configuredFilters
      .map((filterKey) => {
        // Retrieve all values for this particular filter.
        const allValues = photos.flatMap((photo) =>
          getFilterValues(photo, filterKey),
        );

        // Remove duplicate values.
        const uniqueValues = [...new Set(allValues)];

        // Sort alphabetically or numerically.
        uniqueValues.sort((a, b) =>
          filterKey === "dateTaken"
            ? Number(b) - Number(a)
            : a.localeCompare(b, "en-GB", {
                numeric: true,
                sensitivity: "base",
              }),
        );

        return {
          key: filterKey,
          label: filterLabels[filterKey] || filterKey,
          options: uniqueValues,
        };
      })

      // Remove filters that contain no options.
      .filter((filter) => filter.options.length > 0)
  );
}
