import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Customers hero — heading, lead, and an aggregate mono stat line. */
export const customerHeroBlock = defineType({
  name: "customerHeroBlock",
  type: "object",
  title: "Customer hero",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading", validation: (r) => r.required() }),
    defineField({ name: "lead", type: "text", rows: 3, title: "Lead" }),
    defineField({
      name: "aggHighlight",
      type: "string",
      title: "Aggregate highlight",
      description: "Bold accent fragment of the stat line, e.g. €4.2B",
    }),
    defineField({
      name: "aggText",
      type: "string",
      title: "Aggregate text",
      description: "Rest of the stat line, e.g. processed in the last twelve months across 31 countries",
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Customer hero",
      subtitle: "Customers · Hero",
    }),
  },
});
