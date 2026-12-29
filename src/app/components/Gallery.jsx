"use client";

import { useState } from "react";
import { Image } from "next-sanity/image";
import Fancybox from "@/app/components/Fancybox";
import { fullSizeImageUrl } from "@/sanity/lib/image";
import { getPhotoMetadata } from "@/utils/metadata";
import { filterPhotos, toggleFilterValue } from "@/utils/filtering";
import { ClearSearchIcon, FilterIcon } from "@/app/components/Icons";
import FilterDropdown from "@/app/components/FilterDropdown";
import { useMediaQuery } from "@/utils/useMediaQuery";

export default function Gallery({ photos, filters, collection }) {
  // STATE

  const [selectedFilters, setSelectedFilters] = useState({});
  const [search, setSearch] = useState("");
  const [filtersOverride, setFiltersOverride] = useState(null);

  const isDesktop = useMediaQuery("(min-width: 768px)");
  const showFilters = filtersOverride ?? isDesktop;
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

  const handleToggleFilters = () => {
    // setToggleFilters((prev) => !prev);
    setFiltersOverride(!showFilters);
  };

  const buttonStyles = {
    active:
      "text-almost-white bg-sky-700 hover:bg-sky-700/90 active:bg-sky-700/80",
    default: "bg-white/10 hover:bg-white/15 active:bg-white/10",
  };

  return (
    <section className={"text-almost-white relative"}>
      {/* SEARCH */}

      {collection.enableSearch !== false && (
        <div className={"flex h-10 w-full items-center"}>
          <input
            type="search"
            placeholder={
              collection.title === "Astro"
                ? isDesktop
                  ? "Search by name, object or catalogue ID..."
                  : "Search name, object, id..."
                : isDesktop
                  ? "Search by location, subject or name..."
                  : "Search location, subject, name..."
            }
            aria-label="Search photographs"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="text-almost-white w-full bg-white/10 px-4 py-2"
          />
          <div className={"flex h-full items-center gap-2 bg-white/10 px-2"}>
            <div
              className={
                "hover:cursor-pointer hover:bg-white/10 active:bg-white/[7%]"
              }
            >
              <ClearSearchIcon />
            </div>
            <div
              className={
                "hover:cursor-pointer hover:bg-white/10 active:bg-white/[7%]"
              }
            >
              <FilterIcon onClick={handleToggleFilters} />
            </div>
          </div>
        </div>
      )}

      <div
        className={`${
          filtersOverride === null
            ? "my-0 mb-4 max-h-0 overflow-hidden md:my-4 md:max-h-96 md:overflow-visible"
            : showFilters
              ? "my-4 max-h-full md:max-h-96"
              : "my-0 mb-4 max-h-0 overflow-hidden"
        } text-almost-white/90 duration-200`}
      >
        {/* AND / OR FILTER MODE */}

        {collection.enableFilterMode !== false && filters.length > 0 && (
          <div className="hidden flex-row gap-2 md:flex">
            <button
              type="button"
              onClick={() => setFilterMode("or")}
              aria-pressed={filterMode === "or"}
              className={`px-3 py-1 text-sm duration-75 hover:cursor-pointer ${filterMode === "or" ? `${buttonStyles.active} active` : buttonStyles.default}`}
            >
              Match Any (OR)
            </button>

            <button
              type="button"
              onClick={() => setFilterMode("and")}
              aria-pressed={filterMode === "and"}
              className={`px-3 py-1 text-sm duration-75 hover:cursor-pointer ${
                filterMode === "and"
                  ? buttonStyles.active
                  : buttonStyles.default
              }`}
            >
              Match All (AND)
            </button>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <FilterDropdown
                  key={filter.key}
                  label={filter.label}
                  options={filter.options}
                  selected={selectedFilters[filter.key] ?? []}
                  onToggle={(option) => handleFilterChange(filter.key, option)}
                />
              ))}
            </div>
            <button
              className={
                "border-[1px] border-white/40 px-3 text-sm duration-75 hover:cursor-pointer hover:bg-red-400/20"
              }
              type="button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/*<hr className={"my-4 h-[1px] border-none bg-white/40"} />*/}

        {/* MOBILE  FILTER OPTIONS */}

        {/*<div className="flex flex-wrap gap-3">*/}
        {/*  {filters.map((filter) => (*/}
        {/*    <FilterDropdown*/}
        {/*      key={filter.key}*/}
        {/*      label={filter.label}*/}
        {/*      options={filter.options}*/}
        {/*      selected={selectedFilters[filter.key] ?? []}*/}
        {/*      onToggle={(option) => handleFilterChange(filter.key, option)}*/}
        {/*    />*/}
        {/*  ))}*/}
        {/*</div>*/}
        <div className="flex flex-wrap gap-4 overflow-x-scroll md:hidden">
          {filters.map((filter) => (
            <fieldset key={filter.key} className={"flex gap-2"}>
              <legend className={"mb-0.5 font-medium"}>{filter.label}</legend>

              {filter.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleFilterChange(filter.key, option)}
                  className={`px-2 py-1 text-sm text-nowrap duration-75 ${
                    selectedFilters[filter.key]?.includes(option)
                      ? buttonStyles.active
                      : buttonStyles.default
                  }`}
                >
                  {option}
                </button>
              ))}
            </fieldset>
          ))}
        </div>
      </div>
      {/* ACTIVE FILTERS */}

      {/*<div className="flex flex-wrap gap-2">*/}
      {/*  {Object.entries(selectedFilters).flatMap(([filterKey, values]) =>*/}
      {/*    values.map((value) => (*/}
      {/*      <button*/}
      {/*        key={`${filterKey}-${value}`}*/}
      {/*        type="button"*/}
      {/*        onClick={() => handleFilterChange(filterKey, value)}*/}
      {/*        aria-label={`Remove ${value} filter`}*/}
      {/*        className="rounded border px-3 py-1"*/}
      {/*      >*/}
      {/*        {value} ×*/}
      {/*      </button>*/}
      {/*    )),*/}
      {/*  )}*/}
      {/*</div>*/}

      {/* PHOTOGRAPH COUNT */}

      {/*<p aria-live="polite">*/}
      {/*  Showing {filteredPhotos.length} of {photos.length} photographs*/}
      {/*</p>*/}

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
                href={fullSizeImageUrl(photo.image)}
                data-fancybox={collection.slug.current}
                data-photo={JSON.stringify(photoInfo)}
                data-download-src={`${photo.image.asset.url}?dl=`}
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
    </section>
  );
}
