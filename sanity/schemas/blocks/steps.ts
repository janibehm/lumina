import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";
import { headingLevelField } from "./_heading-level";

/** Steps — a numbered set of short steps (quickstart, how-it-fits). */
export const stepsBlock = defineType({
  name: "stepsBlock",
  type: "object",
  title: "Steps",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({ name: "columns", type: "number", title: "Columns", options: { list: [2, 3, 4] }, initialValue: 3 }),
    defineField({
      name: "steps",
      type: "array",
      title: "Steps",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", title: "Body", rows: 2 }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Steps", subtitle: "Steps" }),
  },
});
