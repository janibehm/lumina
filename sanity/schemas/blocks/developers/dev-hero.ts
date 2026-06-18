import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Developer hero — code-first opener with a copyable install command. */
export const devHeroBlock = defineType({
  name: "devHeroBlock",
  type: "object",
  title: "Developer hero",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading", validation: (r) => r.required() }),
    defineField({ name: "lead", type: "text", rows: 3, title: "Lead" }),
    defineField({
      name: "install",
      type: "string",
      title: "Install command",
      description: "Shown in a mono pill with a copy button, e.g. npm install @lumina/node",
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Developer hero",
      subtitle: "Developers · Hero",
    }),
  },
});
