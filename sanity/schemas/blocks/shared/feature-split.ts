import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/**
 * Feature split — a two-column section: prose (eyebrow, heading, body,
 * bullets, optional install command + link) beside a media panel
 * (code window or stylised mock). `flip` swaps the column order.
 */
export const featureSplitBlock = defineType({
  name: "featureSplitBlock",
  type: "object",
  title: "Feature split",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading", validation: (r) => r.required() }),
    headingLevelField("h2"),
    defineField({ name: "body", type: "text", title: "Body", rows: 3 }),
    defineField({
      name: "bullets",
      type: "array",
      title: "Bullets",
      of: [{ type: "string" }],
    }),
    defineField({ name: "installCommand", type: "string", title: "Install command (optional)" }),
    defineField({
      name: "cta",
      type: "object",
      title: "Link (arrow style)",
      fields: [
        defineField({ name: "label", type: "string", title: "Label" }),
        defineField({ name: "href", type: "string", title: "URL" }),
        defineField({ name: "accent", type: "boolean", title: "Accent colour", initialValue: true }),
      ],
    }),
    defineField({ name: "flip", type: "boolean", title: "Flip (media first)", initialValue: false }),
    defineField({
      name: "mediaKind",
      type: "string",
      title: "Media",
      options: {
        list: [
          { title: "Code window", value: "code" },
          { title: "None", value: "none" },
        ],
        layout: "radio",
      },
      initialValue: "code",
    }),
    defineField({ name: "codeFilename", type: "string", title: "Code filename" }),
    defineField({ name: "codeBadge", type: "string", title: "Code badge" }),
    defineField({ name: "code", type: "text", title: "Code", rows: 10 }),
    defineField({
      name: "pills",
      type: "array",
      title: "Pills (chips under the media)",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Feature split",
      subtitle: "Feature split",
    }),
  },
});
