import type { SchemaTypeDefinition } from "sanity";

import { portableText } from "./portable-text";
import { codeBlock } from "./code-block";

import { heroBlock } from "./blocks/shared/hero";
import { logoMarqueeBlock } from "./blocks/shared/logo-marquee";
import { stickyStoryBlock } from "./blocks/shared/sticky-story";
import { stepsBlock } from "./blocks/steps";
import { cardGridBlock } from "./blocks/shared/card-grid";
import { statsBlock } from "./blocks/home/stats";
import { dashboardBlock } from "./blocks/home/dashboard";
import { featureSplitBlock } from "./blocks/shared/feature-split";
import { productFeatureBlock } from "./blocks/products/product-feature";
import { devHeroBlock } from "./blocks/developers/dev-hero";
import { quickstartBlock } from "./blocks/developers/quickstart";
import { apiReferenceBlock } from "./blocks/developers/api-reference";
import { webhookFeedBlock } from "./blocks/developers/webhook-feed";
import { cliBlock } from "./blocks/developers/cli";
import { changelogTimelineBlock } from "./blocks/developers/changelog-timeline";
import { customerHeroBlock } from "./blocks/customers/customer-hero";
import { caseStudyBlock } from "./blocks/customers/case-study";
import { codeTabsBlock } from "./blocks/code-tabs";
import { comparisonTableBlock } from "./blocks/shared/comparison-table";
import { pricingTiersBlock } from "./blocks/pricing/tiers";
import { pricingCalculatorBlock } from "./blocks/pricing/calculator";
import { securityBlock } from "./blocks/pricing/security";
import { accordionBlock } from "./blocks/accordion";
import { changelogBlock } from "./blocks/changelog";
import { teamBlock } from "./blocks/about/team";
import { timelineBlock } from "./blocks/about/timeline";
import { missionBlock } from "./blocks/about/mission";
import { principlesBlock } from "./blocks/about/principles";
import { pressBlock } from "./blocks/about/press";
import { quoteBlock } from "./blocks/shared/quote";
import { quoteWallBlock } from "./blocks/quote-wall";
import { richTextBlock } from "./blocks/shared/rich-text";
import { contactBlock } from "./blocks/contact";
import { ctaBlock } from "./blocks/shared/cta";
import { articleCarouselBlock } from "./blocks/shared/article-carousel";

import { page } from "./page";
import { homePage } from "./documents/home-page";
import { article } from "./documents/article";
import { articleCategory } from "./documents/article-category";

/** Singleton document type ids — excluded from generic document lists
 *  and pinned at the top of the Studio sidebar. */
export const SINGLETON_TYPES = new Set<string>(["homePage"]);

/** Singleton `_id` assignments — one well-known id per singleton type. */
export const SINGLETON_IDS: Record<string, string> = {
  homePage: "homePage",
};

export { BLOCK_TYPES } from "./block-types";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Primitives & shared
  portableText,
  codeBlock,
  // Blocks
  heroBlock,
  logoMarqueeBlock,
  stickyStoryBlock,
  stepsBlock,
  cardGridBlock,
  statsBlock,
  dashboardBlock,
  featureSplitBlock,
  productFeatureBlock,
  devHeroBlock,
  quickstartBlock,
  apiReferenceBlock,
  webhookFeedBlock,
  cliBlock,
  changelogTimelineBlock,
  customerHeroBlock,
  caseStudyBlock,
  codeTabsBlock,
  comparisonTableBlock,
  pricingTiersBlock,
  pricingCalculatorBlock,
  securityBlock,
  accordionBlock,
  changelogBlock,
  teamBlock,
  timelineBlock,
  missionBlock,
  principlesBlock,
  pressBlock,
  quoteBlock,
  quoteWallBlock,
  richTextBlock,
  contactBlock,
  ctaBlock,
  articleCarouselBlock,
  // Documents
  homePage,
  page,
  article,
  articleCategory,
];
