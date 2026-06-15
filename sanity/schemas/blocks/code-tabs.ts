import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";
import { headingLevelField } from "./_heading-level";

/** Code tabs — a heading/lead beside a tabbed code window. */
export const codeTabsBlock = defineType({
  name: "codeTabsBlock",
  type: "object",
  title: "Code tabs",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({ name: "bullets", type: "array", title: "Bullets", of: [{ type: "string" }] }),
    defineField({ name: "flip", type: "boolean", title: "Flip (code first)", initialValue: false }),
    defineField({
      name: "tabs",
      type: "array",
      title: "Tabs",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Tab label" }),
            defineField({ name: "filename", type: "string", title: "Filename" }),
            defineField({ name: "badge", type: "string", title: "Badge" }),
            defineField({ name: "code", type: "text", title: "Code", rows: 10 }),
          ],
          preview: { select: { title: "label", subtitle: "filename" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Code tabs", subtitle: "Code tabs" }),
  },
});
