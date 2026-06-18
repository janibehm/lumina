import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Security & compliance — certification badges beside a prose column. */
export const securityBlock = defineType({
  name: "securityBlock",
  type: "object",
  title: "Security",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "badges",
      type: "array",
      title: "Certification badges",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Label (bold)" }),
            defineField({ name: "sub", type: "string", title: "Sub-label" }),
          ],
          preview: { select: { title: "label", subtitle: "sub" } },
        },
      ],
    }),
    defineField({ name: "body", type: "text", rows: 5, title: "Body" }),
    defineField({ name: "footnotePrefix", type: "string", title: "Footnote prefix" }),
    defineField({ name: "linkLabel", type: "string", title: "Footnote link label" }),
    defineField({ name: "linkHref", type: "string", title: "Footnote link URL" }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Security",
      subtitle: "Pricing · Security",
    }),
  },
});
