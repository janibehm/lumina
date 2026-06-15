import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";
import { headingLevelField } from "./_heading-level";

/** Accordion — an FAQ or disclosure list. */
export const accordionBlock = defineType({
  name: "accordionBlock",
  type: "object",
  title: "Accordion",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "items",
      type: "array",
      title: "Items",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "question", type: "string", title: "Question" }),
            defineField({ name: "answer", type: "text", title: "Answer", rows: 3 }),
          ],
          preview: { select: { title: "question" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Accordion", subtitle: "Accordion / FAQ" }),
  },
});
