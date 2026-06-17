import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Timeline — chronological entries (company history). */
export const timelineBlock = defineType({
  name: "timelineBlock",
  type: "object",
  title: "Timeline",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "entries",
      type: "array",
      title: "Entries",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "marker", type: "string", title: "Year / marker" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", title: "Body", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "marker" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Timeline", subtitle: "Timeline" }),
  },
});
