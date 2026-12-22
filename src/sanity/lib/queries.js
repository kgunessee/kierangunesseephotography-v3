export const photographsQuery = `
  *[_type == "photograph" && defined(image.asset)]
  | order(coalesce(dateTaken, image.asset->metadata.exif.DateTimeOriginal, "") desc, _createdAt desc) {
    _id,
    title,
    slug,
    alt,
    description,
    location,
    region,
    locationUrl,
    country,
    dateTaken,
    featured,
    showExif,
    order,
    tags,
    manualExif,
    objectTypes,
    astroMetadata,

    collections[]-> {
      _id,
      title,
      slug
    },

    image {
      crop,
      hotspot,
      asset-> {
        _id,
        url,
        metadata {
          dimensions,
          lqip,
          exif
        }
      }
    }
  }
`;

export const collectionsQuery = `
  *[_type == "collection"]
  | order(order asc, title asc) {
    _id,
    title,
    slug,
    description,
    featured,
    order,
    tags,

    coverImage-> {
      _id,
      title,
      alt,
      image {
        crop,
        hotspot,
        asset-> {
          _id,
          url,
          metadata {
            dimensions,
            lqip
          }
        }
      }
    }
  }
`;

export const collectionBySlugQuery = `
  *[
    _type == "collection" &&
    slug.current == $slug
  ][0] {
    _id,
    title,
    slug,
    description,
    featured,

    coverImage-> {
      title,
      alt,
      image {
        asset-> {
          _id,
          url
        }
      }
    },

    "filters": coalesce(filters[].filterKey, []),
    "enableSearch": coalesce(enableSearch, true),
    "enableFilterMode": coalesce(enableFilterMode, true),
    "defaultFilterMode": coalesce(defaultFilterMode, "and")
  }
`;

export const photographsByCollectionQuery = `
  *[
    _type == "photograph" &&
    defined(image.asset) &&
    $collectionId in collections[]._ref
  ]
  | order(coalesce(dateTaken, image.asset->metadata.exif.DateTimeOriginal, "") desc, _createdAt desc) {
    _id,
    title,
    slug,
    alt,
    description,
    location,
    region,
    locationUrl,
    country,
    dateTaken,
    featured,
    showExif,
    order,
    tags,
    manualExif,
    objectTypes,
    astroMetadata,

    collections[]-> {
      _id,
      title,
      slug
    },

    image {
      crop,
      hotspot,
      asset-> {
        _id,
        url,
        metadata {
          dimensions,
          lqip,
          exif
        }
      }
    }
  }
`;
