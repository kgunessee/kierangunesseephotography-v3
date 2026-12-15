
import { defineType, defineField } from "sanity";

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
    ],

    preview: {
        select: {
            title: "title",
            media: "coverImage.image",
        },
    },
});
