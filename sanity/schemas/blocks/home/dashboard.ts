import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/** Dashboard preview — a stylised product UI mock (sidebar, KPI cards,
 *  bar chart, recent-activity table) inside an edge-faded frame. */
export const dashboardBlock = defineType({
  name: "dashboardBlock",
  type: "object",
  title: "Dashboard preview",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "navItems",
      type: "array",
      title: "Sidebar items",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "cards",
      type: "array",
      title: "KPI cards",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "value", type: "string", title: "Value" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
    }),
    defineField({
      name: "chart",
      type: "array",
      title: "Chart bar heights (%)",
      of: [{ type: "number" }],
    }),
    defineField({
      name: "rows",
      type: "array",
      title: "Activity rows",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "id", type: "string", title: "Id" }),
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "status", type: "string", title: "Status" }),
            defineField({
              name: "statusOk",
              type: "boolean",
              title: "Status is positive (green)",
              initialValue: true,
            }),
            defineField({ name: "amount", type: "string", title: "Amount" }),
          ],
          preview: { select: { title: "id", subtitle: "label" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Dashboard preview",
      subtitle: "Dashboard mock",
    }),
  },
});
