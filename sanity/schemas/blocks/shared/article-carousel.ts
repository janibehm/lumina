import { defineField, defineType } from "sanity";
import { blockNameField } from "../_block-name";
import { headingLevelField } from "../_heading-level";

/**
 * Article carousel — a horizontally-scrolling rail of blog posts.
 * `source == "latest"` pulls the most recent published articles;
 * `source == "manual"` uses the editor's hand-picked selection.
 */
export const articleCarouselBlock = defineType({
  name: "articleCarouselBlock",
  type: "object",
  title: "Article carousel",
  fields: [
    blockNameField,
    defineField({ name: "heading", type: "string", title: "Heading" }),
    headingLevelField("h2"),
    defineField({ name: "viewAllLabel", type: "string", title: "View-all label", initialValue: "All posts" }),
    defineField({ name: "viewAllHref", type: "string", title: "View-all URL", initialValue: "/blog" }),
    defineField({
      name: "source",
      type: "string",
      title: "Source",
      options: {
        list: [
          { title: "Latest", value: "latest" },
          { title: "Manual selection", value: "manual" },
        ],
        layout: "radio",
      },
      initialValue: "latest",
    }),
    defineField({ name: "limit", type: "number", title: "Max items (latest)", initialValue: 6 }),
    defineField({
      name: "articles",
      type: "array",
      title: "Articles (manual)",
      of: [{ type: "reference", to: [{ type: "article" }] }],
      hidden: ({ parent }) => parent?.source !== "manual",
    }),
  ],
  preview: {
    select: { blockName: "blockName", title: "heading" },
    prepare: ({ blockName, title }) => ({
      title: blockName || title || "Article carousel",
      subtitle: "Article carousel",
    }),
  },
});
