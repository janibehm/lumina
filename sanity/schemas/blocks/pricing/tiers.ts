import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Pricing tiers — a row of plan cards. */
export const pricingTiersBlock = defineType({
  name: "pricingTiersBlock",
  type: "object",
  title: "Pricing tiers",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({ name: "variant", type: "string", title: "Heading style", options: { list: ["display", "h1"] }, initialValue: "display" }),
    defineField({
      name: "tiers",
      type: "array",
      title: "Tiers",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", title: "Name" }),
            defineField({ name: "badge", type: "string", title: "Badge (optional)" }),
            defineField({ name: "description", type: "text", title: "Description", rows: 2 }),
            defineField({ name: "rate", type: "string", title: "Rate (large)" }),
            defineField({ name: "rateSuffix", type: "string", title: "Rate suffix (small)" }),
            defineField({ name: "sub", type: "string", title: "Sub-note (mono)" }),
            defineField({ name: "features", type: "array", title: "Features", of: [{ type: "string" }] }),
            defineField({ name: "ctaLabel", type: "string", title: "CTA label" }),
            defineField({ name: "ctaHref", type: "string", title: "CTA URL" }),
            defineField({ name: "ctaPrimary", type: "boolean", title: "Primary CTA", initialValue: false }),
            defineField({ name: "featured", type: "boolean", title: "Featured (highlighted)", initialValue: false }),
          ],
          preview: { select: { title: "name", subtitle: "rate" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Pricing tiers", subtitle: "Pricing tiers" }),
  },
});
