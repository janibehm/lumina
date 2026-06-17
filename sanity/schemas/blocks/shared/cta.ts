import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Closing CTA — centered heading, lead, actions and compliance badges. */
export const ctaBlock = defineType({
  name: "ctaBlock",
  type: "object",
  title: "CTA",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading", validation: (r) => r.required() }),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "primaryCta",
      type: "object",
      title: "Primary CTA",
      fields: [
        defineField({ name: "label", type: "string", title: "Label" }),
        defineField({ name: "href", type: "string", title: "URL" }),
      ],
    }),
    defineField({
      name: "secondaryCta",
      type: "object",
      title: "Secondary CTA",
      fields: [
        defineField({ name: "label", type: "string", title: "Label" }),
        defineField({ name: "href", type: "string", title: "URL" }),
      ],
    }),
    defineField({
      name: "compliance",
      type: "array",
      title: "Compliance badges",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "newsletter",
      type: "boolean",
      title: "Newsletter signup (instead of buttons)",
      initialValue: false,
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "CTA",
      subtitle: "Closing CTA",
    }),
  },
});
