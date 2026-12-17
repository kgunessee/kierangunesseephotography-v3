"use client";

import { useState } from "react";
import { Image } from "next-sanity/image";

import Fancybox from "@/app/components/Fancybox";
import { fullSizeImageUrl } from "@/sanity/lib/image";
import { getPhotoMetadata } from "@/utils/metadata";

import { filterPhotos, toggleFilterValue } from "@/utils/filtering";
import { ClearSearchIcon, FilterIcon } from "@/app/components/Icons";

export default function Gallery({
  photos,
  filters,
  collection,
  pageGradient = "bg-almost-black",
}) {
  // STATE

  const [selectedFilters, setSelectedFilters] = useState({});
  const [search, setSearch] = useState("");

  const [filterMode, setFilterMode] = useState(
    collection.defaultFilterMode || "and",
  );

  // FILTER PHOTOGRAPHS

  const filteredPhotos = filterPhotos(photos, {
    selectedFilters,
    search,
    mode: filterMode,
  });

  // HANDLE FILTER SELECTION

  const handleFilterChange = (filterKey, value) => {
    setSelectedFilters((previous) =>
      toggleFilterValue(previous, filterKey, value),
    );
  };

  // CLEAR ALL FILTERS

  const clearFilters = () => {
    setSelectedFilters({});
    setSearch("");
  };

  return (
    <section className={`${pageGradient}`}>
      {/* SEARCH */}

      {collection.enableSearch !== false && (
        <div className={"flex h-10 w-full items-center"}>
          <input
            type="search"
            placeholder="Search photographs..."
            aria-label="Search photographs"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="text-almost-white w-full bg-white/10 px-4 py-2"
          />
          <div className={"flex h-full items-center gap-2 bg-white/10 px-2"}>
            <ClearSearchIcon />
            <FilterIcon />
          </div>
        </div>
      )}

      {/* AND / OR FILTER MODE */}

      {collection.enableFilterMode !== false && filters.length > 0 && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilterMode("and")}
            aria-pressed={filterMode === "and"}
            className={filterMode === "and" ? "active" : ""}
          >
            Match All (AND)
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("or")}
            aria-pressed={filterMode === "or"}
            className={filterMode === "or" ? "active" : ""}
          >
            Match Any (OR)
          </button>
        </div>
      )}

      {/* FILTER OPTIONS */}

      <div className="flex flex-wrap gap-6">
        {filters.map((filter) => (
          <fieldset key={filter.key}>
            <legend>{filter.label}</legend>

            {filter.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleFilterChange(filter.key, option)}
                className={
                  selectedFilters[filter.key]?.includes(option) ? "active" : ""
                }
              >
                {option}
              </button>
            ))}
          </fieldset>
        ))}
      </div>

      {/* ACTIVE FILTERS */}

      <div className="flex flex-wrap gap-2">
        {Object.entries(selectedFilters).flatMap(([filterKey, values]) =>
          values.map((value) => (
            <button
              key={`${filterKey}-${value}`}
              type="button"
              onClick={() => handleFilterChange(filterKey, value)}
              aria-label={`Remove ${value} filter`}
              className="rounded border px-3 py-1"
            >
              {value} ×
            </button>
          )),
        )}
      </div>

      {/* CLEAR FILTERS */}

      <button type="button" onClick={clearFilters}>
        Clear Filters
      </button>

      {/* PHOTOGRAPH COUNT */}

      <p aria-live="polite">
        Showing {filteredPhotos.length} of {photos.length} photographs
      </p>

      {/* NO RESULTS */}

      {filteredPhotos.length === 0 && <p>No photographs found.</p>}

      {/* PHOTOGRAPH GRID */}

      <Fancybox>
        <div
          className={
            "grid grid-cols-3 gap-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          }
        >
          {filteredPhotos.map((photo) => {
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
    </section>
  );
}
