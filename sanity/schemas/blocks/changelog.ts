import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";

/** Changelog — released versions with date and bullet items. */
export const changelogBlock = defineType({
  name: "changelogBlock",
  type: "object",
  title: "Changelog",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "entries",
      type: "array",
      title: "Entries",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "version", type: "string", title: "Version" }),
            defineField({ name: "date", type: "string", title: "Date" }),
            defineField({ name: "items", type: "array", title: "Items", of: [{ type: "string" }] }),
          ],
          preview: { select: { title: "version", subtitle: "date" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Changelog", subtitle: "Changelog" }),
  },
});
