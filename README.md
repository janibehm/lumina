# Lumina

Marketing site for **Lumina** — financial infrastructure for software companies —
built on **Next.js 16 + Sanity 5 + Tailwind CSS 4**, following the block-based
content architecture from the `noetic` project.

The visual design is the dark, mono-accented Lumina system ported from the static
reference in `../lumina-claude`.

## Stack & architecture

- **Next.js 16** (App Router, Turbopack) — pages compose from Sanity-driven blocks.
- **Sanity 5** — embedded Studio at `/studio`; one document/object schema per block.
- **Tailwind 4** — `@import "tailwindcss"` plus a bespoke component layer in
  [`src/app/globals.css`](src/app/globals.css) that carries the Lumina design system.

### The block system

Content is composed from **blocks**. Each block exists in three places that stay in sync:

1. **Schema** — `sanity/schemas/blocks/<block>.ts` (the editable fields).
2. **Component** — `src/components/blocks/<block>.tsx` (the presentation).
3. **Registry** — `src/components/blocks/index.tsx` maps Sanity `_type` → component.

`BLOCK_TYPES` in [`sanity/schemas/block-types.ts`](sanity/schemas/block-types.ts) is
the single ordered list of block types, reused by the `page` and `homePage` document
schemas so the Studio insert menu matches the registry.

GROQ projections for every block live in [`sanity/queries.ts`](sanity/queries.ts).

### Documents & routes

| Route | Source |
| --- | --- |
| `/` | `homePage` singleton |
| `/products`, `/developers`, `/customers`, `/pricing`, `/about`, `/contact`, `/legal` | `page` documents (by slug, via `app/[slug]`) |
| `/blog` | `article` listing with category filter |
| `/blog/[slug]` | `article` document (Portable Text body) |
| `/studio` | embedded Sanity Studio |

### Blocks available

`heroBlock` · `logoMarqueeBlock` · `stickyStoryBlock` · `stepsBlock` · `cardGridBlock`
· `statsBlock` · `dashboardBlock` · `featureSplitBlock` · `codeTabsBlock`
· `comparisonTableBlock` · `pricingTiersBlock` · `pricingCalculatorBlock`
· `accordionBlock` · `changelogBlock` · `teamBlock` · `timelineBlock` · `quoteBlock`
· `quoteWallBlock` · `richTextBlock` · `contactBlock` · `articleCarouselBlock` · `ctaBlock`

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your Sanity project id
npm run dev                  # http://localhost:3000
```

The app builds and runs **without** Sanity configured (it renders a fallback hero).
To wire up live content, set the env vars below.

### Environment

```ini
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_WRITE_TOKEN=token_with_editor_permissions   # only needed for `npm run seed`
```

Create the project id at <https://www.sanity.io/manage> and a write token under
**API → Tokens** (Editor permissions).

## Seeding content

The full Lumina site content (home, all pages, and the blog) is scripted. With
the three env vars set:

```bash
npm run seed          # runs every scripts/seed-*.mjs in order
```

Individual scripts can be run on their own, e.g. `node scripts/seed-home.mjs`.
All seeds use `createOrReplace`, so they are safe to re-run. The seed helper in
[`scripts/lib/sanity.mjs`](scripts/lib/sanity.mjs) injects the `_key`s Sanity
requires on array members, so the seed files read as plain content.

After seeding, open `/studio` to edit any page, or visit the routes directly.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run seed` | Seed all content into Sanity |
# lumina
