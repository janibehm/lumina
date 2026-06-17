#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const customers = pageDoc({
  slug: "customers",
  title: "Customers",
  seoDescription: "Marketplaces, SaaS platforms, and creator businesses that stopped thinking about money movement.",
  blocks: [
    // 1 · intro
    {
      _type: "customerHeroBlock",
      heading: "Built on Lumina.",
      lead: "Marketplaces, SaaS platforms, and creator businesses that stopped thinking about money movement.",
      aggHighlight: "€4.2B",
      aggText: "processed in the last twelve months across 31 countries",
    },

    // 2 · case: Mosaic
    {
      _type: "caseStudyBlock",
      logo: "Mosaic",
      problem: "marketplace · furniture · 11 countries",
      heading: "Four vendors became one API.",
      body: "Mosaic ran a gateway for checkout, a payout provider for sellers, a bank for FX, and a nightly script to stitch the three together. Migrating to Lumina collapsed the stack — and the reconciliation job that broke every month-end went away entirely.",
      quote: "“We replaced four payment vendors with one API. Our finance team noticed before our engineers did.”",
      attribution: "Maya Lindqvist · CFO",
      statValue: "−83",
      statUnit: "%",
      statLabel: "time spent on monthly reconciliation",
    },

    // 3 · case: Driftloop
    {
      _type: "caseStudyBlock",
      logo: "Driftloop",
      problem: "creator platform · 240k creators · 9 currencies",
      heading: "Payouts became the product.",
      body: "Driftloop’s creators used to wait three days to get paid — their single most common support ticket. On Lumina’s instant rails, payout time dropped to seconds, and “instant cash out” became the feature their competitors now advertise against.",
      quote: "“Cash-out speed shows up in our retention curves. We can see the Lumina migration in the cohort data.”",
      attribution: "Tomas Reyes · Head of Product",
      statValue: "1.4",
      statUnit: "s",
      statLabel: "median creator payout, was 3 days",
    },

    // 4 · case: Northwind
    {
      _type: "caseStudyBlock",
      logo: "Northwind Travel",
      problem: "travel · b2b bookings · 31 currencies",
      heading: "FX stopped being a line item.",
      body: "Northwind pays hotels in 31 currencies and was losing 1.2% on every conversion through their bank — with rates that mysteriously worsened at quarter-end. Lumina’s fixed 25 bps margin made FX cost a constant they could put in the booking price.",
      quote: "“Our bank’s spread was a tax on growth. Now FX is just a number in a config file.”",
      attribution: "Imogen Hart · VP Finance",
      statValue: "€2.1M",
      statUnit: "/yr",
      statLabel: "recovered from FX spread, year one",
    },

    // 5 · use-case grid (shared card grid)
    {
      _type: "cardGridBlock",
      heading: "Whatever shape your money takes.",
      columns: 3,
      cards: [
        { title: "Marketplaces", body: "Split payments, hold seller balances, pay out on schedule or on demand.", href: "/contact" },
        { title: "SaaS", body: "Global subscriptions with local payment methods and automatic dunning.", href: "/contact" },
        { title: "Creator platforms", body: "Instant cash-outs in the creator’s currency, tax forms handled.", href: "/contact" },
        { title: "Travel", body: "Multi-currency supplier payments with FX costs you can price into the fare.", href: "/contact" },
        { title: "Gaming", body: "High-volume micro-transactions and tournament payouts that clear in seconds.", href: "/contact" },
        { title: "Nonprofits", body: "Donations in any method, grants disbursed worldwide, every cent on the ledger.", href: "/contact" },
      ],
    },

    // 6 · quote wall (shared) — no heading in the original
    {
      _type: "quoteWallBlock",
      columns: 3,
      quotes: [
        { quote: "The sandbox behaved exactly like production. That alone put them ahead of everyone we evaluated.", author: "Elif Demir", role: "Staff Engineer, Parcelform" },
        { quote: "We close our books on the first of the month now. I didn’t believe finance when they told me.", author: "Jonas Müller", role: "CEO, Stadtgarten" },
        { quote: "Support answered with a code sample in 11 minutes. On a Sunday.", author: "Priya Raman", role: "CTO, Loopwell" },
      ],
    },

    // 7 · CTA (shared)
    {
      _type: "ctaBlock",
      heading: "Your stack could be this quiet.",
      lead: "Tell us how your money moves. We’ll map it to the API in one call.",
      primaryCta: { label: "Talk to sales", href: "/contact" },
      secondaryCta: { label: "Start building", href: "/developers" },
    },
  ],
});

await seed([customers]);
