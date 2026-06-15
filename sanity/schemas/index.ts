import type { SchemaTypeDefinition } from "sanity";

import { portableText } from "./portable-text";
import { codeBlock } from "./code-block";

import { heroBlock } from "./blocks/shared/hero";
import { logoMarqueeBlock } from "./blocks/shared/logo-marquee";
import { stickyStoryBlock } from "./blocks/shared/sticky-story";
import { stepsBlock } from "./blocks/steps";
import { cardGridBlock } from "./blocks/shared/card-grid";
import { statsBlock } from "./blocks/shared/stats";
import { dashboardBlock } from "./blocks/dashboard";
import { featureSplitBlock } from "./blocks/shared/feature-split";
import { productFeatureBlock } from "./blocks/products/product-feature";
import { codeTabsBlock } from "./blocks/code-tabs";
import { comparisonTableBlock } from "./blocks/shared/comparison-table";
import { pricingTiersBlock } from "./blocks/pricing-tiers";
import { pricingCalculatorBlock } from "./blocks/pricing-calculator";
import { accordionBlock } from "./blocks/accordion";
import { changelogBlock } from "./blocks/changelog";
import { teamBlock } from "./blocks/team";
import { timelineBlock } from "./blocks/timeline";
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
  codeTabsBlock,
  comparisonTableBlock,
  pricingTiersBlock,
  pricingCalculatorBlock,
  accordionBlock,
  changelogBlock,
  teamBlock,
  timelineBlock,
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
