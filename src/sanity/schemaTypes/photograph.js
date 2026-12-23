import { defineType, defineField } from "sanity";
import TagSelectInput from "../tools/TagSelectInput";
import SingleSelectInput from "../tools/SingleSelectInput";

export default defineType({
  name: "photograph",
  title: "Photograph",
  type: "document",

  groups: [
    {
      name: "general",
      title: "General",
      default: true,
    },
    {
      name: "organisation",
      title: "Organisation",
    },
    {
      name: "location",
      title: "Location",
    },
    {
      name: "metadata",
      title: "Camera Metadata",
    },
    {
      name: "astro",
      title: "Astrophotography",
    },
    {
      name: "settings",
      title: "Settings",
    },
  ],

  fields: [
    // GENERAL

    defineField({
      name: "title",
      title: "Image Title",
      type: "string",
      group: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "general",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Photograph",
      type: "image",
      group: "general",
      description: "Upload a high-resolution JPEG with EXIF metadata.",
      options: {
        hotspot: true,
        metadata: ["exif", "image", "lqip", "palette", "blurhash", "thumbhash"],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "alt",
      title: "Alternative Text",
      description:
        "Describe the contents of the photograph for accessibility and SEO.",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      group: "general",
    }),

    // ORGANISATION

    defineField({
      name: "collections",
      title: "Collections",
      type: "array",
      group: "organisation",
      of: [
        {
          type: "reference",
          to: [{ type: "collection" }],
        },
      ],
      validation: (Rule) => Rule.unique(),
    }),

    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "organisation",
      of: [{ type: "string" }],
      options: { sourceField: "tags" },
      components: { input: TagSelectInput },
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "objectTypes",
      title: "Features",
      description: "The subjects or features depicted in the photograph.",
      type: "array",
      group: "organisation",
      of: [{ type: "string" }],
      options: { sourceField: "objectTypes" },
      components: { input: TagSelectInput },
      validation: (Rule) => Rule.unique(),
    }),

    // CAMERA METADATA

    defineField({
      name: "manualExif",
      title: "Manual Camera Metadata",
      description:
        "Leave individual fields empty to use the original EXIF metadata. Enter a value to add or override camera information.",
      type: "object",
      group: "metadata",

      options: {
        collapsible: false,
      },

      fields: [
        defineField({
          name: "cameraMake",
          title: "Camera Make",
          type: "string",
          placeholder: "Nikon",
        }),

        defineField({
          name: "cameraModel",
          title: "Camera Model",
          type: "string",
          placeholder: "Z7 II",
        }),

        defineField({
          name: "lensModel",
          title: "Lens Model",
          type: "string",
          placeholder: "NIKKOR Z 24-70mm f/4 S",
        }),

        defineField({
          name: "aperture",
          title: "Aperture",
          description: "Enter the number without f/.",
          type: "number",
          placeholder: "8",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "shutterSpeed",
          title: "Shutter Speed",
          description:
            "Enter a fraction or duration in seconds, e.g. 1/250, 0.5 or 30.",
          type: "string",
          placeholder: "1/250",
        }),

        defineField({
          name: "iso",
          title: "ISO",
          type: "number",
          placeholder: "64",
          validation: (Rule) => Rule.positive().integer(),
        }),

        defineField({
          name: "focalLength",
          title: "Focal Length (mm)",
          type: "number",
          placeholder: "24",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "focalLength35mm",
          title: "35mm Equivalent Focal Length (mm)",
          type: "number",
          placeholder: "24",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "exposureCompensation",
          title: "Exposure Compensation (EV)",
          type: "number",
          placeholder: "-0.3",
        }),

        defineField({
          name: "flash",
          title: "Flash",
          type: "string",
          options: {
            list: [
              { title: "Fired", value: "fired" },
              { title: "Did Not Fire", value: "notFired" },
            ],
            layout: "radio",
          },
        }),
      ],
    }),

    // LOCATION

    defineField({
      name: "location",
      title: "Location Name",
      type: "string",
      group: "location",
    }),
    defineField({
      name: "region",
      title: "Area",
      description: "The wider area, for example The Peak District.",
      type: "string",
      group: "location",
    }),

    defineField({
      name: "country",
      title: "Country",
      type: "string",
      group: "location",
    }),

    defineField({
      name: "locationUrl",
      title: "Location URL",
      description: "A link to Google Maps or another mapping service.",
      type: "url",
      group: "location",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    }),

    defineField({
      name: "dateTaken",
      title: "Date Taken",
      description:
        "Optional manual override for the date in the EXIF metadata.",
      type: "date",
      group: "location",
    }),

    // ASTROPHOTOGRAPHY

    defineField({
      name: "astroMetadata",
      title: "Astrophotography Metadata",
      type: "object",
      group: "astro",

      options: {
        collapsible: false,
      },

      fields: [
        // OBJECT INFORMATION

        defineField({
          name: "catalogueIds",
          title: "Catalogue IDs",
          description: "For example: M31, NGC 224 or IC 434.",
          type: "array",
          of: [{ type: "string" }],
          options: {
            layout: "tags",
          },
          validation: (Rule) => Rule.unique(),
        }),

        defineField({
          name: "constellation",
          title: "Constellation",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "colourPalette",
          title: "Colour Palette",
          type: "string",
          options: {
            list: [
              { title: "RGB", value: "RGB" },
              { title: "LRGB", value: "LRGB" },
              { title: "SHO (Hubble Palette)", value: "SHO" },
              { title: "HOO", value: "HOO" },
              { title: "HSO", value: "HSO" },
              { title: "HaRGB", value: "HaRGB" },
              { title: "Monochrome", value: "Monochrome" },
              { title: "Other", value: "Other" },
            ],
          },
        }),

        // EQUIPMENT

        defineField({
          name: "cameraType",
          title: "Camera Type",
          type: "string",
          options: {
            list: [
              { title: "Monochrome", value: "Mono" },
              { title: "One Shot Colour", value: "OSC" },
              { title: "DSLR", value: "DSLR" },
              { title: "Mirrorless", value: "Mirrorless" },
            ],
          },
        }),

        defineField({
          name: "camera",
          title: "Camera",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "telescope",
          title: "Telescope / Lens",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "mount",
          title: "Mount",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "guideCamera",
          title: "Guide Camera",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "guideScope",
          title: "Guide Scope",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "focalLength",
          title: "Focal Length (mm)",
          type: "number",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "focalRatio",
          title: "Focal Ratio",
          description: "Enter the number without f/.",
          type: "number",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "filters",
          title: "Filters Used",
          type: "array",
          of: [{ type: "string" }],
          options: { sourceField: "astroMetadata.filters" },
          components: { input: TagSelectInput },
          validation: (Rule) => Rule.unique(),
        }),

        // ACQUISITION

        defineField({
          name: "integrationMinutes",
          title: "Total Integration Time (Minutes)",
          description: "For example, 510 minutes = 8h 30m.",
          type: "number",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "exposureSeconds",
          title: "Individual Exposure (Seconds)",
          type: "number",
          validation: (Rule) => Rule.positive(),
        }),

        defineField({
          name: "exposureCount",
          title: "Number of Exposures",
          type: "number",
          validation: (Rule) => Rule.positive().integer(),
        }),

        defineField({
          name: "gain",
          title: "Gain",
          type: "number",
        }),

        defineField({
          name: "offset",
          title: "Offset",
          type: "number",
        }),

        defineField({
          name: "sensorTemperature",
          title: "Sensor Temperature (°C)",
          type: "number",
        }),

        // SOFTWARE

        defineField({
          name: "acquisitionSoftware",
          title: "Acquisition Software",
          type: "string",
          components: { input: SingleSelectInput },
        }),

        defineField({
          name: "processingSoftware",
          title: "Processing Software",
          type: "string",
          components: { input: SingleSelectInput },
        }),
      ],
    }),

    // SETTINGS

    defineField({
      name: "featured",
      title: "Featured Photograph",
      description: "Display this photograph on the homepage.",
      type: "boolean",
      group: "settings",
      initialValue: false,
    }),

    defineField({
      name: "showExif",
      title: "Show Camera Settings",
      description: "Display camera and lens information in the image viewer.",
      type: "boolean",
      group: "settings",
      initialValue: true,
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "settings",
      initialValue: 0,
    }),
  ],

  orderings: [
    {
      title: "Display Order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Recently Added",
      name: "recentlyAdded",
      by: [{ field: "_createdAt", direction: "desc" }],
    },
    {
      title: "Title A-Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "location",
      media: "image",
    },
  },
});
