import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/**
 * Product feature — the bespoke Products-page sections. A `mock`
 * discriminator selects which illustrative UI mock renders alongside
 * the copy (phone checkout, batch payouts table, FX converter, or
 * balance cards + ledger), matching the lumina-claude reference.
 *
 * Editable copy (kicker, heading, lead, code, pills) lives in fields;
 * the decorative sample data inside each mock is presentational and
 * lives in the component.
 */
export const productFeatureBlock = defineType({
  name: "productFeatureBlock",
  type: "object",
  title: "Product feature",
  fields: [
    blockNameField,
    defineField({
      name: "mock",
      type: "string",
      title: "Section / mock",
      options: {
        list: [
          { title: "Payments — code + phone checkout", value: "payments" },
          { title: "Payouts — batch table + code", value: "payouts" },
          { title: "FX — converter + rate table", value: "fx" },
          { title: "Accounts — balance cards + ledger", value: "accounts" },
        ],
        layout: "radio",
      },
      initialValue: "payments",
    }),
    defineField({ name: "anchor", type: "string", title: "Anchor id (optional)" }),
    defineField({ name: "kicker", type: "string", title: "Kicker (mono accent label)" }),
    defineField({
      name: "heading",
      type: "string",
      title: "Heading",
      validation: (r) => r.required(),
    }),
    defineField({ name: "lead", type: "text", rows: 3, title: "Lead" }),
    defineField({
      name: "pills",
      type: "array",
      title: "Method pills",
      description: "Shown under the code in the Payments section.",
      of: [{ type: "string" }],
      hidden: ({ parent }) => parent?.mock !== "payments",
    }),
    defineField({
      name: "codeWindows",
      type: "array",
      title: "Code windows",
      description: "Used by the Payments (1–2) and Payouts (1) sections.",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "filename", type: "string", title: "Filename / title" }),
            defineField({ name: "badge", type: "string", title: "Badge (optional)" }),
            defineField({
              name: "badgeTone",
              type: "string",
              title: "Badge tone",
              options: {
                list: [
                  { title: "Default", value: "default" },
                  { title: "OK (green)", value: "ok" },
                  { title: "Accent", value: "accent" },
                ],
              },
              initialValue: "default",
            }),
            defineField({
              name: "copyable",
              type: "boolean",
              title: "Show copy button (instead of badge)",
              initialValue: false,
            }),
            defineField({ name: "code", type: "text", rows: 8, title: "Code" }),
          ],
          preview: { select: { title: "filename", subtitle: "badge" } },
        },
      ],
      hidden: ({ parent }) => parent?.mock !== "payments" && parent?.mock !== "payouts",
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading", subtitle: "mock" },
    prepare: ({ blockName, title, subtitle }) => ({
      title: blockName || title || "Product feature",
      subtitle: `Product · ${subtitle || ""}`,
    }),
  },
});
