import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Customer case study — narrative column beside a headline-stat card. */
export const caseStudyBlock = defineType({
  name: "caseStudyBlock",
  type: "object",
  title: "Case study",
  fields: [
    blockNameField,
    defineField({ name: "logo", type: "string", title: "Company / logo label" }),
    defineField({
      name: "problem",
      type: "string",
      title: "Tagline",
      description: "Mono line, e.g. marketplace · furniture · 11 countries",
    }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "body", type: "text", rows: 4, title: "Body" }),
    defineField({ name: "quote", type: "text", rows: 2, title: "Pull quote" }),
    defineField({ name: "attribution", type: "string", title: "Attribution" }),
    defineField({ name: "statValue", type: "string", title: "Stat value", description: "e.g. −83, 1.4, €2.1M" }),
    defineField({ name: "statUnit", type: "string", title: "Stat unit", description: "Superscript, e.g. %, s, /yr" }),
    defineField({ name: "statLabel", type: "string", title: "Stat label" }),
    defineField({
      name: "flip",
      type: "boolean",
      title: "Stat card on the left",
      description: "Swap columns so consecutive case studies alternate.",
      initialValue: false,
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading", subtitle: "logo" },
    prepare: ({ blockName, title, subtitle }) => ({
      title: blockName || title || "Case study",
      subtitle: `Customers · ${subtitle || ""}`,
    }),
  },
});
