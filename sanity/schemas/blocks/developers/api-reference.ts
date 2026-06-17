import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** API reference preview — an expandable list of endpoints. */
export const apiReferenceBlock = defineType({
  name: "apiReferenceBlock",
  type: "object",
  title: "API reference",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", rows: 2, title: "Lead" }),
    defineField({
      name: "endpoints",
      type: "array",
      title: "Endpoints",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "method",
              type: "string",
              title: "Method",
              options: {
                list: [
                  { title: "GET", value: "GET" },
                  { title: "POST", value: "POST" },
                  { title: "PUT", value: "PUT" },
                  { title: "DELETE", value: "DELETE" },
                ],
              },
            }),
            defineField({ name: "path", type: "string", title: "Path" }),
            defineField({ name: "summary", type: "string", title: "Summary (inline)" }),
            defineField({ name: "detail", type: "text", rows: 2, title: "Detail (expanded text)" }),
            defineField({
              name: "code",
              type: "text",
              rows: 5,
              title: "Param block (optional)",
              description: "Monospace params shown when expanded, instead of the detail text.",
            }),
          ],
          preview: { select: { title: "path", subtitle: "method" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "API reference",
      subtitle: "Developers · API reference",
    }),
  },
});
