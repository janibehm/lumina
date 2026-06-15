import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Rich text — a prose section (used for legal, mission copy, etc.). */
export const richTextBlock = defineType({
  name: "richTextBlock",
  type: "object",
  title: "Rich text",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "width",
      type: "string",
      title: "Width",
      options: { list: [{ title: "Narrow", value: "narrow" }, { title: "Default", value: "default" }], layout: "radio" },
      initialValue: "narrow",
    }),
    defineField({ name: "content", type: "portableText", title: "Content" }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Rich text", subtitle: "Rich text" }),
  },
});
