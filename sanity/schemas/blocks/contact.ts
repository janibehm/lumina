import { defineField, defineType } from "sanity";
import { blockNameField } from "./_block-name";

/** Contact — a lead form beside a column of direct-contact info. */
export const contactBlock = defineType({
  name: "contactBlock",
  type: "object",
  title: "Contact",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({ name: "projectTypes", type: "array", title: "Project types", of: [{ type: "string" }] }),
    defineField({ name: "volumes", type: "array", title: "Volume options", of: [{ type: "string" }] }),
    defineField({ name: "submitLabel", type: "string", title: "Submit label", initialValue: "Send" }),
    defineField({ name: "promise", type: "string", title: "Promise line" }),
    defineField({ name: "successTitle", type: "string", title: "Success title", initialValue: "Sent." }),
    defineField({ name: "successBody", type: "text", title: "Success body", rows: 2 }),
    defineField({
      name: "infoGroups",
      type: "array",
      title: "Info groups",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              title: "Items",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "label", type: "string", title: "Label" }),
                    defineField({ name: "value", type: "string", title: "Value" }),
                    defineField({ name: "href", type: "string", title: "Link (optional)" }),
                  ],
                  preview: { select: { title: "value", subtitle: "label" } },
                },
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Contact", subtitle: "Contact" }),
  },
});
