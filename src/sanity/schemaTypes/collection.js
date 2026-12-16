import { defineType, defineField } from "sanity";

const filterOptions = [
  { title: "Object Type", value: "objectTypes" },
  { title: "Tags", value: "tags" },
  { title: "Location", value: "location" },
  { title: "Country", value: "country" },
  { title: "Date Taken", value: "dateTaken" },

  // Camera metadata
  { title: "Camera", value: "camera" },
  { title: "Lens", value: "lens" },
  { title: "Focal Length", value: "focalLength" },
  { title: "Aperture", value: "aperture" },
  { title: "ISO", value: "iso" },
  { title: "Shutter Speed", value: "shutterSpeed" },

  // Astrophotography metadata
  { title: "Colour Palette", value: "colourPalette" },
  { title: "Camera Type", value: "cameraType" },
  { title: "Constellation", value: "constellation" },
  { title: "Telescope", value: "telescope" },
  { title: "Integration Time", value: "integrationTime" },
  { title: "Filters Used", value: "astroFilters" },
];

export default defineType({
  name: "collection",
  title: "Collection",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Collection Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),

    defineField({
      name: "coverImage",
      title: "Cover Photograph",
      description: "Select an existing photograph.",
      type: "reference",
      to: [{ type: "photograph" }],
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),

    defineField({
      name: "featured",
      title: "Featured Collection",
      description: "Display this collection on the homepage.",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "filters",
      title: "Gallery Filters",
      description:
        "Select the filters to display on this collection page. Drag to rearrange their display order.",
      type: "array",

      options: {
        sortable: true,
      },

      of: [
        {
          type: "object",
          name: "galleryFilter",
          title: "Filter",

          fields: [
            defineField({
              name: "filterKey",
              title: "Filter Type",
              type: "string",
              options: {
                list: filterOptions,
              },
              validation: (Rule) => Rule.required(),
            }),
          ],

          preview: {
            select: {
              filterKey: "filterKey",
            },

            prepare({ filterKey }) {
              const option = filterOptions.find(
                (item) => item.value === filterKey,
              );

              return {
                title: option?.title || "Select a filter",
              };
            },
          },
        },
      ],

      validation: (Rule) => Rule.unique(),
    }),

    defineField({
      name: "enableSearch",
      title: "Enable Search",
      description: "Display the search bar on this collection page.",
      type: "boolean",
      initialValue: true,
    }),

    defineField({
      name: "enableFilterMode",
      title: "Enable AND/OR Filter Selection",
      description: "Allow visitors to switch between Match All and Match Any.",
      type: "boolean",
      initialValue: true,
    }),

    defineField({
      name: "defaultFilterMode",
      title: "Default Filter Mode",
      type: "string",
      options: {
        list: [
          { title: "Match All (AND)", value: "and" },
          { title: "Match Any (OR)", value: "or" },
        ],
        layout: "radio",
      },
      initialValue: "and",
    }),
    defineField({
      name: "tags",
      title: "Collection Tags",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
      validation: (Rule) => Rule.unique(),
      description:
        "Use tags to control where this collection appears on the website.",
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "coverImage.image",
    },
  },
});
