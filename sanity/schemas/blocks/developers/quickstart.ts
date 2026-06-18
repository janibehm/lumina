import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Quickstart — a row of numbered code windows. */
export const quickstartBlock = defineType({
  name: "quickstartBlock",
  type: "object",
  title: "Quickstart",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "steps",
      type: "array",
      title: "Steps",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "num", type: "string", title: "Number (e.g. 01)" }),
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "filename", type: "string", title: "Filename / title" }),
            defineField({ name: "code", type: "text", rows: 6, title: "Code" }),
          ],
          preview: { select: { title: "label", subtitle: "filename" } },
        },
      ],
      validation: (r) => r.max(3),
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Quickstart",
      subtitle: "Developers · Quickstart",
    }),
  },
});
