import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** CLI — heading/lead above a single width-capped terminal window. */
export const cliBlock = defineType({
  name: "cliBlock",
  type: "object",
  title: "CLI",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", rows: 3, title: "Lead" }),
    defineField({ name: "filename", type: "string", title: "Window title" }),
    defineField({ name: "badge", type: "string", title: "Badge (pill)" }),
    defineField({ name: "code", type: "text", rows: 8, title: "Code" }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "CLI",
      subtitle: "Developers · CLI",
    }),
  },
});
