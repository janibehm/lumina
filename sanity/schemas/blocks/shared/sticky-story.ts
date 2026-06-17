import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/**
 * Sticky scroll-sync story — a column of steps that drive a pinned
 * panel showing the matching code/state (the "one transaction" story).
 */
export const stickyStoryBlock = defineType({
  name: "stickyStoryBlock",
  type: "object",
  title: "Sticky story",
  fields: [
    blockNameField,
    defineField({
      name: "variant",
      type: "string",
      title: "Panel content",
      description:
        "Media fills the panel (images/video). Code centres content-height code windows so they stay aligned with the active step.",
      options: {
        list: [
          { title: "Media (image / video)", value: "media" },
          { title: "Code windows", value: "code" },
        ],
        layout: "radio",
      },
      initialValue: "media",
    }),
    defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "lead", type: "text", title: "Lead", rows: 2 }),
    defineField({
      name: "steps",
      type: "array",
      title: "Steps",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "stepno", type: "string", title: "Step number" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", title: "Body", rows: 2 }),
            defineField({ name: "filename", type: "string", title: "Panel filename / event" }),
            defineField({ name: "badge", type: "string", title: "Panel badge" }),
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
            defineField({ name: "code", type: "text", title: "Panel code", rows: 8 }),
            defineField({
              name: "image",
              type: "image",
              title: "Panel image (upload)",
              description: "Uploaded image. Shown instead of the code window. Takes priority over the image URL.",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
            }),
            defineField({
              name: "video",
              type: "file",
              title: "Panel video (upload)",
              description: "Uploaded video. Plays muted/looping in the panel and takes priority over the image.",
              options: { accept: "video/*" },
            }),
            defineField({
              name: "imageUrl",
              type: "url",
              title: "Panel image URL (external)",
              description: "Fallback when no image/video is uploaded. Shows instead of the code window.",
            }),
            defineField({ name: "imageAlt", type: "string", title: "Image alt text (for the external URL)" }),
          ],
          preview: { select: { title: "title", subtitle: "stepno", media: "image" } },
        },
      ],
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Sticky story",
      subtitle: "Sticky scroll story",
    }),
  },
});
