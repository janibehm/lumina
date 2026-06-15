import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Pull quote — a centered testimonial with attribution and a metric. */
export const quoteBlock = defineType({
  name: "quoteBlock",
  type: "object",
  title: "Quote",
  fields: [
    blockNameField,
    defineField({ name: "quote", type: "text", title: "Quote", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "author", type: "string", title: "Author" }),
    defineField({ name: "role", type: "string", title: "Role / company" }),
    defineField({ name: "metric", type: "string", title: "Metric (accent line)" }),
  ],
  preview: {
    select: { blockName: "blockName", title: "quote", subtitle: "author" },
    prepare: ({ blockName, title, subtitle }) => ({
      title: blockName || title || "Quote",
      subtitle: subtitle || "Quote",
    }),
  },
});
