import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Changelog timeline — a vertical rail with dotted markers. */
export const changelogTimelineBlock = defineType({
  name: "changelogTimelineBlock",
  type: "object",
  title: "Changelog timeline",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({
      name: "entries",
      type: "array",
      title: "Entries",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "date", type: "string", title: "Date" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", rows: 2, title: "Body" }),
            defineField({ name: "tag", type: "string", title: "Tag (e.g. NEW)" }),
            defineField({ name: "major", type: "boolean", title: "Major (accent marker)", initialValue: false }),
          ],
          preview: { select: { title: "title", subtitle: "date" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Changelog timeline",
      subtitle: "Developers · Changelog",
    }),
  },
});
