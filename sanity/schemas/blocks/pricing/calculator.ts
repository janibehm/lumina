import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Pricing calculator — interactive volume → cost estimator. The rate
 *  curve is computed client-side from the configured tiers. */
export const pricingCalculatorBlock = defineType({
  name: "pricingCalculatorBlock",
  type: "object",
  title: "Pricing calculator",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading", initialValue: "What would you pay?" }),
    defineField({ name: "avgCharge", type: "number", title: "Average charge (€)", initialValue: 48 }),
    defineField({ name: "minVolume", type: "number", title: "Min monthly volume (€)", initialValue: 10000 }),
    defineField({ name: "maxVolume", type: "number", title: "Max monthly volume (€)", initialValue: 10000000 }),
    defineField({ name: "note", type: "text", title: "Note", rows: 2 }),
    defineField({
      name: "breakpoints",
      type: "array",
      title: "Rate breakpoints (ascending volume)",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "upTo", type: "number", title: "Up to volume (€)" }),
            defineField({ name: "plan", type: "string", title: "Plan name" }),
            defineField({ name: "ratePct", type: "number", title: "Effective rate (%)" }),
          ],
          preview: { select: { title: "plan", subtitle: "ratePct" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Pricing calculator", subtitle: "Calculator" }),
  },
});
