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
  "devHeroBlock",
  "quickstartBlock",
  "apiReferenceBlock",
  "webhookFeedBlock",
  "cliBlock",
  "changelogTimelineBlock",
  "customerHeroBlock",
  "caseStudyBlock",
  "codeTabsBlock",
  "comparisonTableBlock",
  "pricingTiersBlock",
  "pricingCalculatorBlock",
  "securityBlock",
  "accordionBlock",
  "changelogBlock",
  "teamBlock",
  "timelineBlock",
  "missionBlock",
  "principlesBlock",
  "pressBlock",
  "quoteBlock",
  "quoteWallBlock",
  "richTextBlock",
  "contactBlock",
  "articleCarouselBlock",
  "ctaBlock",
] as const;
