import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Stats strip — large mono figures with labels, divided by rules. */
export const statsBlock = defineType({
  name: "statsBlock",
  type: "object",
  title: "Stats",
  fields: [
    blockNameField,
    defineField({
      name: "items",
      type: "array",
      title: "Figures",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", type: "string", title: "Value" }),
            defineField({ name: "unit", type: "string", title: "Unit (small superscript)" }),
            defineField({ name: "label", type: "string", title: "Label" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
      validation: (r) => r.min(1),
    }),
  ],
  preview: {
    select: { blockName: "blockName", items: "items" },
    prepare: ({ blockName, items }) => ({
      title: blockName || "Stats",
      subtitle: (items || []).map((i: { value?: string }) => i.value).join(" · "),
    }),
  },
});
