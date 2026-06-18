import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Webhooks — copy + bullets beside a live (decorative) event feed. */
export const webhookFeedBlock = defineType({
  name: "webhookFeedBlock",
  type: "object",
  title: "Webhook feed",
  fields: [
    blockNameField,
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", rows: 3, title: "Lead" }),
    defineField({
      name: "bullets",
      type: "array",
      title: "Bullets",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Webhook feed",
      subtitle: "Developers · Webhooks",
    }),
  },
});
