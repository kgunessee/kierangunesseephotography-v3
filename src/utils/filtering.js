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
export function matchesSelectedFilters(
  photo,
  selectedFilters = {},
  mode = "and",
) {
  // Remove filter categories with no selected values.
  const activeFilters = Object.entries(selectedFilters).filter(
    ([, values]) => values.length > 0,
  );

  // If no filters are selected, the photograph matches.
  if (activeFilters.length === 0) {
    return true;
  }

  // Check whether the photograph matches each category.
  const matches = activeFilters.map(([filterKey, selectedValues]) => {
    const photoValues = getFilterValues(photo, filterKey);

    return selectedValues.some((value) => photoValues.includes(value));
  });

  // Match Any (OR)
  if (mode === "or") {
    return matches.some(Boolean);
  }

  // Match All (AND)
  return matches.every(Boolean);
}

export function matchesSearch(photo, search = "") {
  const searchTerm = search.toLowerCase().trim();

  // An empty search matches every photograph.
  if (!searchTerm) {
    return true;
  }

  const metadata = getPhotoMetadata(photo);
  const astro = photo.astroMetadata ?? {};

  const catalogueIds = astro.catalogueIds ?? [];

  const searchableFields = [
    // General information
    photo.title,
    photo.description,
    photo.location,
    photo.country,
    metadata.dateTaken,

    // Organisation
    ...(photo.objectTypes ?? []),
    ...(photo.tags ?? []),

    // Camera metadata
    metadata.cameraMake,
    metadata.cameraModel,
    metadata.lensModel,
    metadata.focalLength,

    // Astrophotography metadata
    ...catalogueIds,
    ...catalogueIds.map((id) => id.replace(/\s+/g, "")),
    astro.constellation,
    astro.colourPalette,
    astro.cameraType,
    astro.camera,
    astro.telescope,
    astro.focalLength != null ? `${astro.focalLength}mm` : null,
  ];

  // Combine everything into a single searchable string.
  const searchableText = searchableFields
    .filter((value) => value != null)
    .join(" ")
    .toLowerCase();

  // Split the search into individual words.
  const searchWords = searchTerm.split(/\s+/);

  // Every search word must appear somewhere in the metadata.
  return searchWords.every((word) => searchableText.includes(word));
}

export function filterPhotos(
  photos,
  { selectedFilters = {}, search = "", mode = "and" } = {},
) {
  return photos.filter((photo) => {
    const matchesFilters = matchesSelectedFilters(photo, selectedFilters, mode);

    const matchesSearchTerm = matchesSearch(photo, search);

    return matchesFilters && matchesSearchTerm;
  });
}

export function toggleFilterValue(selectedFilters, filterKey, value) {
  const currentValues = selectedFilters[filterKey] ?? [];

  const updatedValues = currentValues.includes(value)
    ? currentValues.filter((item) => item !== value)
    : [...currentValues, value];

  const updatedFilters = {
    ...selectedFilters,
    [filterKey]: updatedValues,
  };

  // Remove the category if it has no selected values.
  if (updatedValues.length === 0) {
    delete updatedFilters[filterKey];
  }

  return updatedFilters;
}
