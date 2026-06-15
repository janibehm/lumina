import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";

/** Quote wall — a grid of short testimonials. */
export const quoteWallBlock = defineType({
  name: "quoteWallBlock",
  type: "object",
  title: "Quote wall",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "columns", type: "number", title: "Columns", options: { list: [2, 3] }, initialValue: 3 }),
    defineField({
      name: "quotes",
      type: "array",
      title: "Quotes",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "quote", type: "text", title: "Quote", rows: 3 }),
            defineField({ name: "author", type: "string", title: "Author" }),
            defineField({ name: "role", type: "string", title: "Role / company" }),
          ],
          preview: { select: { title: "author", subtitle: "role" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Quote wall", subtitle: "Quote wall" }),
  },
});
