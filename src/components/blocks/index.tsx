import type { ComponentType } from "react";

import HeroBlock from "./shared/hero";
import LogoMarqueeBlock from "./shared/logo-marquee";
import StickyStoryBlock from "./shared/sticky-story";
import StepsBlock from "./steps";
import CardGridBlock from "./shared/card-grid";
import StatsBlock from "./home/stats";
import DashboardBlock from "./home/dashboard";
import FeatureSplitBlock from "./shared/feature-split";
import ProductFeatureBlock from "./products/product-feature";
import DevHeroBlock from "./developers/dev-hero";
import QuickstartBlock from "./developers/quickstart";
import ApiReferenceBlock from "./developers/api-reference";
import WebhookFeedBlock from "./developers/webhook-feed";
import CliBlock from "./developers/cli";
import ChangelogTimelineBlock from "./developers/changelog-timeline";
import CustomerHeroBlock from "./customers/customer-hero";
import CaseStudyBlock from "./customers/case-study";
import CodeTabsBlock from "./code-tabs";
import ComparisonTableBlock from "./shared/comparison-table";
import PricingTiersBlock from "./pricing/tiers";
import PricingCalculatorBlock from "./pricing/calculator";
import SecurityBlock from "./pricing/security";
import AccordionBlock from "./accordion";
import ChangelogBlock from "./changelog";
import TeamBlock from "./about/team";
import TimelineBlock from "./about/timeline";
import MissionBlock from "./about/mission";
import PrinciplesBlock from "./about/principles";
import PressBlock from "./about/press";
import QuoteBlock from "./shared/quote";
import QuoteWallBlock from "./quote-wall";
import RichTextBlock from "./shared/rich-text";
import ContactBlock from "./contact";
import CtaBlock from "./shared/cta";
import ArticleCarouselBlock from "./shared/article-carousel";

import type { Block } from "./types";

/**
 * Registry mapping Sanity `_type` to the React component that renders
 * it. Add a new entry here when introducing a new block. Components
 * accept loose props (their internal types narrow them), so the
 * registry is typed as `ComponentType<any>`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REGISTRY: Record<string, ComponentType<any>> = {
  heroBlock: HeroBlock,
  logoMarqueeBlock: LogoMarqueeBlock,
  stickyStoryBlock: StickyStoryBlock,
  stepsBlock: StepsBlock,
  cardGridBlock: CardGridBlock,
  statsBlock: StatsBlock,
  dashboardBlock: DashboardBlock,
  featureSplitBlock: FeatureSplitBlock,
  productFeatureBlock: ProductFeatureBlock,
  devHeroBlock: DevHeroBlock,
  quickstartBlock: QuickstartBlock,
  apiReferenceBlock: ApiReferenceBlock,
  webhookFeedBlock: WebhookFeedBlock,
  cliBlock: CliBlock,
  changelogTimelineBlock: ChangelogTimelineBlock,
  customerHeroBlock: CustomerHeroBlock,
  caseStudyBlock: CaseStudyBlock,
  codeTabsBlock: CodeTabsBlock,
  comparisonTableBlock: ComparisonTableBlock,
  pricingTiersBlock: PricingTiersBlock,
  pricingCalculatorBlock: PricingCalculatorBlock,
  securityBlock: SecurityBlock,
  accordionBlock: AccordionBlock,
  changelogBlock: ChangelogBlock,
  teamBlock: TeamBlock,
  timelineBlock: TimelineBlock,
  missionBlock: MissionBlock,
  principlesBlock: PrinciplesBlock,
  pressBlock: PressBlock,
  quoteBlock: QuoteBlock,
  quoteWallBlock: QuoteWallBlock,
  richTextBlock: RichTextBlock,
  contactBlock: ContactBlock,
  ctaBlock: CtaBlock,
  articleCarouselBlock: ArticleCarouselBlock,
};

/**
 * GROQ returns `null` for absent fields, but a component's default
 * params (`= []`) only apply to `undefined`. Recursively drop nulls so
 * those defaults engage and optional arrays never blow up on `.map`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function stripNulls(value: any): any {
  if (Array.isArray(value)) return value.map(stripNulls);
  if (value && typeof value === "object") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const out: Record<string, any> = {};
    for (const [key, val] of Object.entries(value)) {
      const cleaned = stripNulls(val);
      if (cleaned !== undefined && cleaned !== null) out[key] = cleaned;
    }
    return out;
  }
  return value === null ? undefined : value;
}

/** Top-level dispatcher. Iterates `blocks[]` and renders each entry
 *  through its registered component. Unknown types surface as a soft
 *  warning in development. */
export function BlockRenderer({ blocks }: { blocks: Block[] | null | undefined }) {
  if (!blocks?.length) return null;
  return (
    <>
      {blocks.map((block) => {
        const Component = REGISTRY[block._type];
        if (Component) {
          return <Component key={block._key} {...stripNulls(block)} />;
        }
        if (process.env.NODE_ENV !== "production") {
          return (
            <div key={block._key} className="container" style={{ padding: "24px 0", color: "var(--text-3)" }}>
              Unknown block type: <code>{block._type}</code>
            </div>
          );
        }
        return null;
      })}
    </>
  );
}

export type { Block } from "./types";
