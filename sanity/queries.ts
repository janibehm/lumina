import { groq } from "next-sanity";

/* -------------------------------------------------------------------------- */
/*  Projections                                                                */
/* -------------------------------------------------------------------------- */

/** Compact projection for blog cards (carousel + listing). */
export const articleCardProjection = groq`
  _id,
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  readingTimeMinutes,
  artVariant,
  artGrid,
  featured,
  coverImage{ ..., "alt": coalesce(alt, asset->altText) },
  "category": category->{title, "slug": slug.current}
`;

/**
 * Block projection — covers every block type referenced from any
 * document. Blocks without references project their fields directly;
 * `articleCarouselBlock` resolves its articles here.
 */
export const blocksProjection = groq`
  blocks[]{
    _key,
    _type,

    _type == "heroBlock" => {
      variant, align, eyebrow, heading, headingLevel, lead, primaryCta, secondaryCta,
      ticker[]{ id, amount, latency }
    },

    _type == "logoMarqueeBlock" => { display, heading, label, items, speedSeconds },

    _type == "stickyStoryBlock" => {
      variant, eyebrow, heading, headingLevel, lead,
      steps[]{
        stepno, title, body, filename, badge, badgeTone, code, imageUrl, imageAlt,
        "uploadedImageUrl": image.asset->url,
        "uploadedImageAlt": coalesce(image.alt, image.asset->altText),
        "uploadedVideoUrl": video.asset->url
      }
    },

    _type == "stepsBlock" => {
      eyebrow, heading, headingLevel, lead, columns,
      steps[]{ title, body }
    },

    _type == "cardGridBlock" => {
      eyebrow, heading, headingLevel, lead, columns,
      cards[]{ title, body, href, badge }
    },

    _type == "statsBlock" => { items[]{ value, unit, label } },

    _type == "dashboardBlock" => {
      eyebrow, heading, headingLevel, lead, navItems, chart,
      cards[]{ label, value },
      rows[]{ id, label, status, statusOk, amount }
    },

    _type == "featureSplitBlock" => {
      anchor, eyebrow, heading, headingLevel, body, bullets, installCommand,
      cta, flip, mediaKind, codeFilename, codeBadge, code, pills
    },

    _type == "productFeatureBlock" => {
      mock, anchor, kicker, heading, lead, pills,
      codeWindows[]{ filename, badge, badgeTone, copyable, code }
    },

    _type == "devHeroBlock" => { heading, lead, install },

    _type == "quickstartBlock" => {
      anchor, heading,
      steps[]{ num, label, filename, code }
    },

    _type == "apiReferenceBlock" => {
      anchor, eyebrow, heading, lead,
      endpoints[]{ method, path, summary, detail, code }
    },

    _type == "webhookFeedBlock" => { anchor, eyebrow, heading, lead, bullets },

    _type == "cliBlock" => { anchor, heading, lead, filename, badge, code },

    _type == "changelogTimelineBlock" => {
      anchor, heading,
      entries[]{ date, title, body, tag, major }
    },

    _type == "customerHeroBlock" => { heading, lead, aggHighlight, aggText },

    _type == "caseStudyBlock" => {
      logo, problem, heading, body, quote, attribution,
      statValue, statUnit, statLabel, flip
    },

    _type == "codeTabsBlock" => {
      anchor, eyebrow, heading, headingLevel, lead, bullets, flip,
      tabs[]{ label, filename, badge, code }
    },

    _type == "comparisonTableBlock" => {
      eyebrow, heading, lead, variant, columns,
      rows[]{ cells }
    },

    _type == "pricingTiersBlock" => {
      eyebrow, heading, lead, variant,
      tiers[]{ name, badge, description, rate, rateSuffix, sub, features, ctaLabel, ctaHref, ctaPrimary, featured }
    },

    _type == "pricingCalculatorBlock" => {
      heading, avgCharge, minVolume, maxVolume, note,
      breakpoints[]{ upTo, plan, ratePct }
    },

    _type == "securityBlock" => {
      anchor, heading, body, footnotePrefix, linkLabel, linkHref,
      badges[]{ label, sub }
    },

    _type == "accordionBlock" => {
      eyebrow, heading, headingLevel, lead,
      items[]{ question, answer }
    },

    _type == "changelogBlock" => {
      anchor, eyebrow, heading,
      entries[]{ version, date, items }
    },

    _type == "teamBlock" => {
      eyebrow, heading, lead,
      members[]{
        name, role, initials,
        "imageUrl": image.asset->url,
        "imageAlt": coalesce(image.alt, image.asset->altText)
      }
    },

    _type == "timelineBlock" => {
      eyebrow, heading,
      entries[]{ marker, title, body }
    },

    _type == "missionBlock" => {
      paragraphs[]{ parts[]{ text, dim } }
    },

    _type == "principlesBlock" => {
      items[]{ no, title, body }
    },

    _type == "pressBlock" => { prefix, linkLabel, linkHref, legal },

    _type == "quoteBlock" => { quote, author, role, metric },

    _type == "quoteWallBlock" => {
      eyebrow, heading, columns,
      quotes[]{ quote, author, role }
    },

    _type == "richTextBlock" => { eyebrow, heading, width, content },

    _type == "contactBlock" => {
      heading, lead, projectTypes, volumes, submitLabel, promise,
      successTitle, successBody,
      infoGroups[]{ title, items[]{ label, value, href } }
    },

    _type == "ctaBlock" => { heading, lead, primaryCta, secondaryCta, compliance, newsletter },

    _type == "articleCarouselBlock" => {
      heading, headingLevel, viewAllLabel, viewAllHref, source, limit,
      "items": select(
        source == "manual" => articles[]->{ ${articleCardProjection} },
        *[
          _type == "article" &&
          defined(slug.current) &&
          defined(publishedAt) &&
          publishedAt <= now()
        ] | order(publishedAt desc) [0...24] {
          ${articleCardProjection}
        }
      )
    }
  }
`;

/* -------------------------------------------------------------------------- */
/*  Document queries                                                           */
/* -------------------------------------------------------------------------- */

/** Home page — singleton, fetched by fixed `_id`. */
export const homePageQuery = groq`
  *[_type == "homePage" && _id == "homePage"][0]{
    _id, title, seoTitle, seoDescription,
    ${blocksProjection}
  }
`;

/** Legacy fallback: a generic `page` with slug "home". */
export const legacyHomePageQuery = groq`
  *[_type == "page" && slug.current == "home"][0]{
    _id, title, seoDescription,
    ${blocksProjection}
  }
`;

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0]{
    _id, title, seoDescription,
    ${blocksProjection}
  }
`;

export const pageSlugsQuery = groq`
  *[_type == "page" && defined(slug.current)].slug.current
`;

/* -------------------------------------------------------------------------- */
/*  Article queries                                                            */
/* -------------------------------------------------------------------------- */

export const articlesListQuery = groq`
  *[_type == "article" && defined(slug.current) && publishedAt <= now()]
    | order(featured desc, publishedAt desc) {
      ${articleCardProjection}
    }
`;

export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readingTimeMinutes,
    artVariant,
    artGrid,
    seoTitle,
    seoDescription,
    "category": category->{title, "slug": slug.current},
    coverImage{..., "alt": coalesce(alt, asset->altText)},
    author{ name, role, avatar{..., "alt": coalesce(alt, asset->altText)} },
    body
  }
`;

export const articleSlugsQuery = groq`
  *[_type == "article" && defined(slug.current) && publishedAt <= now()].slug.current
`;

/** Titles + slugs of the latest articles, excluding the current one. */
export const latestArticleLinksQuery = groq`
  *[_type == "article" && defined(slug.current) && publishedAt <= now() && slug.current != $slug]
    | order(publishedAt desc) [0...6] {
      title,
      "slug": slug.current
    }
`;
