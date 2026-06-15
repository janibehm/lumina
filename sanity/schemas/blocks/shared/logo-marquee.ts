import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Logo / wordmark row — the scrolling "methods strip", customer walls,
 *  and the static "integrations" chips (via the `chips` display). */
export const logoMarqueeBlock = defineType({
  name: "logoMarqueeBlock",
  type: "object",
  title: "Logo marquee",
  fields: [
    blockNameField,
    defineField({
      name: "display",
      type: "string",
      title: "Display",
      options: {
        list: [
          { title: "Marquee (scrolling)", value: "marquee" },
          { title: "Chips (static row)", value: "chips" },
        ],
        layout: "radio",
      },
      initialValue: "marquee",
    }),
    defineField({
      name: "heading",
      type: "string",
      title: "Heading",
      description: "Section heading. Used by the chips display.",
      hidden: ({ parent }) => parent?.display !== "chips",
    }),
    defineField({
      name: "label",
      type: "string",
      title: "Label (optional)",
      description: "Small eyebrow above the marquee.",
      hidden: ({ parent }) => parent?.display === "chips",
    }),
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
      hidden: ({ parent }) => parent?.display === "chips",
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
