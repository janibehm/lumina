import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Mission — oversized statement paragraphs with dimmed emphasis runs. */
export const missionBlock = defineType({
  name: "missionBlock",
  type: "object",
  title: "Mission",
  fields: [
    blockNameField,
    defineField({
      name: "paragraphs",
      type: "array",
      title: "Paragraphs",
      of: [
        {
          type: "object",
          name: "paragraph",
          fields: [
            defineField({
              name: "parts",
              type: "array",
              title: "Text parts",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "text", type: "text", rows: 2, title: "Text" }),
                    defineField({ name: "dim", type: "boolean", title: "Dimmed", initialValue: false }),
                  ],
                  preview: { select: { title: "text", dim: "dim" }, prepare: ({ title, dim }) => ({ title, subtitle: dim ? "dimmed" : "" }) },
                },
              ],
            }),
          ],
          preview: {
            select: { parts: "parts" },
            prepare: ({ parts }) => ({ title: (parts?.[0]?.text as string) || "Paragraph" }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName" },
    prepare: ({ blockName }) => ({ title: blockName || "Mission", subtitle: "About · Mission" }),
  },
});
