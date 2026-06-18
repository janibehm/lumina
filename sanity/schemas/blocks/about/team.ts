import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";

/** Team — a grid of people with role and abstract avatar art. */
export const teamBlock = defineType({
  name: "teamBlock",
  type: "object",
  title: "Team",
  fields: [
    blockNameField,
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "members",
      type: "array",
      title: "Members",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", title: "Name" }),
            defineField({ name: "role", type: "string", title: "Role" }),
            defineField({
              name: "image",
              type: "image",
              title: "Photo",
              description: "Optional — falls back to a gradient avatar with initials when blank.",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
            }),
            defineField({
              name: "initials",
              type: "string",
              title: "Avatar initials",
              description: "Optional — derived from the name when blank. Used only when there is no photo.",
            }),
          ],
          preview: { select: { title: "name", subtitle: "role", media: "image" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({ title: blockName || title || "Team", subtitle: "Team" }),
  },
});
