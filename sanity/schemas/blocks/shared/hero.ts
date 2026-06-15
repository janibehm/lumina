import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/**
 * Hero — the lead section of a page. Two variants:
 *  - `ticker`  : centered display heading over an animated canvas
 *                backdrop, with a live transaction ticker (home).
 *  - `plain`   : a left- or center-aligned heading + lead + CTAs.
 */
export const heroBlock = defineType({
  name: "heroBlock",
  type: "object",
  title: "Hero",
  fields: [
    blockNameField,
    defineField({
      name: "variant",
      type: "string",
      title: "Variant",
      options: {
        list: [
          { title: "Ticker (animated, centered)", value: "ticker" },
          { title: "Plain", value: "plain" },
          { title: "Tesseract (text over animated cube background)", value: "tesseract" },
        ],
        layout: "radio",
      },
      initialValue: "plain",
    }),
    defineField({
      name: "align",
      type: "string",
      title: "Alignment",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Center", value: "center" },
        ],
        layout: "radio",
      },
      initialValue: "center",
    }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({
      name: "heading",
      type: "text",
      rows: 2,
      title: "Heading",
      validation: (r) => r.required(),
    }),
    headingLevelField("h1"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 3 }),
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
      name: "ticker",
      type: "array",
      title: "Transaction ticker (ticker variant)",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "id", type: "string", title: "Reference id" }),
            defineField({ name: "amount", type: "string", title: "Amount" }),
            defineField({ name: "latency", type: "string", title: "Latency" }),
          ],
          preview: {
            select: { title: "id", subtitle: "amount" },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading", subtitle: "variant" },
    prepare: ({ blockName, title, subtitle }) => ({
      title: blockName || title || "Hero",
      subtitle: `Hero · ${subtitle || "plain"}`,
    }),
  },
});
