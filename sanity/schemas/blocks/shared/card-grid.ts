import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/** Card grid — a heading over a 2/3/4-column grid of linkable cards. */
export const cardGridBlock = defineType({
  name: "cardGridBlock",
  type: "object",
  title: "Card grid",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "columns",
      type: "number",
      title: "Columns",
      options: { list: [2, 3, 4] },
      initialValue: 4,
    }),
    defineField({
      name: "cards",
      type: "array",
      title: "Cards",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", title: "Body", rows: 2 }),
            defineField({ name: "href", type: "string", title: "URL (optional)" }),
            defineField({ name: "badge", type: "string", title: "Badge (optional)" }),
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading", cards: "cards" },
    prepare: ({ blockName, title, cards }) => ({
      title: blockName || title || "Card grid",
      subtitle: `${(cards || []).length} cards`,
    }),
  },
});
