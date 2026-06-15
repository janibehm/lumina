import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Logo / wordmark marquee — the "methods strip" and customer walls. */
export const logoMarqueeBlock = defineType({
  name: "logoMarqueeBlock",
  type: "object",
  title: "Logo marquee",
  fields: [
    blockNameField,
    defineField({ name: "label", type: "string", title: "Label (optional)" }),
    defineField({
      name: "items",
      type: "array",
      title: "Wordmarks",
      of: [{ type: "string" }],
      validation: (r) => r.min(1),
    }),
    defineField({
      name: "speedSeconds",
      type: "number",
      title: "Scroll duration (seconds)",
      initialValue: 52,
    }),
  ],
  preview: {
    select: { blockName: "blockName", items: "items" },
    prepare: ({ blockName, items }) => ({
      title: blockName || "Logo marquee",
      subtitle: (items || []).slice(0, 4).join(" · "),
    }),
  },
});
