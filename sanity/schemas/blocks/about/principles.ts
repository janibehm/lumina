import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Principles — a row of numbered, borderless columns. */
export const principlesBlock = defineType({
  name: "principlesBlock",
  type: "object",
  title: "Principles",
  fields: [
    blockNameField,
    defineField({
      name: "items",
      type: "array",
      title: "Principles",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "no", type: "string", title: "Number (e.g. 01)" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", rows: 3, title: "Body" }),
          ],
          preview: { select: { title: "title", subtitle: "no" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName" },
    prepare: ({ blockName }) => ({ title: blockName || "Principles", subtitle: "About · Principles" }),
  },
});
