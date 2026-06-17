import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Press — a bordered contact row with a mono legal line. */
export const pressBlock = defineType({
  name: "pressBlock",
  type: "object",
  title: "Press",
  fields: [
    blockNameField,
    defineField({ name: "prefix", type: "string", title: "Lead text" }),
    defineField({ name: "linkLabel", type: "string", title: "Link label" }),
    defineField({ name: "linkHref", type: "string", title: "Link URL" }),
    defineField({ name: "legal", type: "string", title: "Legal line (mono)" }),
  ],
  preview: {
    select: { blockName: "blockName", title: "linkLabel" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Press", subtitle: "About · Press" }),
  },
});
