import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Comparison / data table — column headers and rows of cells. A cell
 *  value of "yes"/"no" renders a tick/dash; anything else renders as
 *  text. Covers the capability matrix and rate-detail tables. */
export const comparisonTableBlock = defineType({
  name: "comparisonTableBlock",
  type: "object",
  title: "Comparison table",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({ name: "variant", type: "string", title: "Style", options: { list: ["matrix", "rates"] }, initialValue: "matrix" }),
    defineField({ name: "columns", type: "array", title: "Column headers", of: [{ type: "string" }] }),
    defineField({
      name: "rows",
      type: "array",
      title: "Rows",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "cells", type: "array", title: "Cells (first is row label)", of: [{ type: "string" }] }),
          ],
          preview: {
            select: { cells: "cells" },
            prepare: ({ cells }) => ({ title: (cells || [])[0] || "Row" }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Comparison table", subtitle: "Table" }),
  },
});
