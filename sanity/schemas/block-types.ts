/**
 * Every page-builder block type, in insert-menu order. Kept in its own
 * module (imported by `page`, `homePage`, and the schema index) so the
 * document schemas and the registry stay in sync without a circular
 * import through `index.ts`.
 */
export const BLOCK_TYPES = [
  "heroBlock",
  "logoMarqueeBlock",
  "stickyStoryBlock",
  "stepsBlock",
  "cardGridBlock",
  "statsBlock",
  "dashboardBlock",
  "featureSplitBlock",
  "productFeatureBlock",
  "codeTabsBlock",
  "comparisonTableBlock",
  "pricingTiersBlock",
  "pricingCalculatorBlock",
  "accordionBlock",
  "changelogBlock",
  "teamBlock",
  "timelineBlock",
  "quoteBlock",
  "quoteWallBlock",
  "richTextBlock",
  "contactBlock",
  "articleCarouselBlock",
  "ctaBlock",
] as const;
