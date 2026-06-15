import { defineField, defineType } from "sanity";

/**
 * Article — blog post composed of structured metadata and a Portable
 * Text body. Rendered on its own `/blog/[slug]` route and used as the
 * data source for the shared `articleCarouselBlock` and blog listing.
 *
 * Lumina blog cards use abstract gradient "cover art" rather than
 * photography: `artVariant` selects one of the recipes defined in
 * globals.css (`.art-a` … `.art-f`) and `artGrid` overlays the faint
 * grid texture. A `coverImage` may still be supplied for OG/article use.
 */
export const article = defineType({
  name: "article",
  type: "document",
  title: "Article",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "meta", title: "Metadata" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      group: "content",
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      title: "Excerpt",
      group: "content",
      rows: 3,
      description: "Short summary used in cards and link previews.",
      validation: (r) => r.max(240),
    }),
    defineField({
      name: "artVariant",
      type: "string",
      title: "Cover art",
      group: "content",
      description: "Abstract gradient recipe for cards (see globals.css).",
      initialValue: "a",
      options: {
        list: [
          { title: "A — aurora bloom", value: "a" },
          { title: "B — conic sweep", value: "b" },
          { title: "C — corner glow", value: "c" },
          { title: "D — base spotlight", value: "d" },
          { title: "E — diagonal wash", value: "e" },
          { title: "F — twin glow", value: "f" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "artGrid",
      type: "boolean",
      title: "Grid overlay on cover art",
      group: "content",
      initialValue: false,
    }),
    defineField({
      name: "coverImage",
      type: "image",
      title: "Cover image",
      group: "content",
      description: "Optional. Used for OG/social and the article header.",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "body",
      type: "portableText",
      title: "Body",
      group: "content",
    }),
    defineField({
      name: "category",
      type: "reference",
      title: "Category",
      group: "meta",
      to: [{ type: "articleCategory" }],
    }),
    defineField({
      name: "author",
      type: "object",
      title: "Author",
      group: "meta",
      fields: [
        defineField({
          name: "name",
          type: "string",
          title: "Name",
          validation: (r) => r.required(),
        }),
        defineField({ name: "role", type: "string", title: "Role" }),
        defineField({
          name: "avatar",
          type: "image",
          title: "Avatar",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      title: "Published at",
      group: "meta",
      validation: (r) => r.required(),
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "readingTimeMinutes",
      type: "number",
      title: "Reading time (minutes)",
      group: "meta",
      validation: (r) => r.min(1).max(120).integer(),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      title: "Featured",
      group: "meta",
      description: "Surface this article in the blog lead slot.",
      initialValue: false,
    }),
    defineField({
      name: "seoTitle",
      type: "string",
      title: "SEO title",
      group: "seo",
      validation: (r) => r.max(70),
    }),
    defineField({
      name: "seoDescription",
      type: "text",
      title: "SEO description",
      group: "seo",
      rows: 3,
      validation: (r) => r.max(180),
    }),
  ],
  orderings: [
    {
      name: "publishedDesc",
      title: "Published — newest first",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category.title", date: "publishedAt" },
    prepare: ({ title, subtitle, date }) => ({
      title: title || "Untitled article",
      subtitle: [subtitle, date ? new Date(date).toLocaleDateString() : null]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
