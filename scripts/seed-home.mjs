#!/usr/bin/env node
// Seed the homePage singleton. Safe to re-run (createOrReplace).
import { seed, withKeys } from "./lib/sanity.mjs";

const home = withKeys({
  _id: "homePage",
  _type: "homePage",
  title: "Home",
  seoTitle: "Lumina — Financial infrastructure for software companies",
  seoDescription:
    "Accept payments, send payouts, convert currencies and hold balances — through one API.",
  blocks: [
    {
      _type: "heroBlock",
      variant: "ticker",
      heading: "Move money like it’s data.",
      lead: "Lumina is one API for the full life of a transaction — accept payments, send payouts, convert currencies, and hold balances in 135 currencies.",
      primaryCta: { label: "Start building", href: "/developers" },
      secondaryCta: { label: "Talk to sales", href: "/contact" },
      ticker: [
        { id: "pay_8Kc2vQ", amount: "€1,240.00", latency: "38ms" },
        { id: "pay_3mX9aL", amount: "$86.50", latency: "41ms" },
        { id: "po_7Ru4kD", amount: "£12,400.00", latency: "52ms" },
        { id: "fx_2Nv8xR", amount: "€4,902.10", latency: "33ms" },
        { id: "pay_6Tb1pW", amount: "$310.25", latency: "36ms" },
        { id: "pay_9Qe5sH", amount: "¥48,200", latency: "44ms" },
        { id: "po_4Lk7jZ", amount: "$9,180.00", latency: "47ms" },
        { id: "fx_1Hd3cF", amount: "£730.40", latency: "35ms" },
      ],
    },
    {
      _type: "logoMarqueeBlock",
      items: ["VISA", "Mastercard", "AMEX", "ACH", "SEPA Instant", "iDEAL", "Pix", "BACS", "Apple Pay", "USDC"],
      speedSeconds: 52,
    },
    {
      _type: "stickyStoryBlock",
      heading: "One transaction, end to end.",
      lead: "Follow a €120 charge from request to closed books. Every stage is one object, one webhook, zero spreadsheets.",
      steps: [
        {
          stepno: "01",
          title: "Created",
          imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Source code on a laptop screen — a single API request",
          body: "One POST request. The charge exists — idempotent, versioned, yours to query forever.",
          filename: "POST /v1/charges",
          badge: "201",
          badgeTone: "default",
          code: `{
  "id": "ch_9fKb2Lq",
  "object": "charge",
  "amount": 12000,
  "currency": "eur",
  "method": "card_visa",
  "status": "created"
}`,
        },
        {
          stepno: "02",
          title: "Authorized",
          imageUrl: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Payment cards — network authorization in one round trip",
          body: "Risk scoring and network authorization in a single round trip. 38 ms at the median.",
          filename: "event: charge.authorized",
          badge: "38ms",
          badgeTone: "ok",
          code: `{
  "id": "ch_9fKb2Lq",
  "status": "authorized",
  "auth_ms": 38,
  "risk": {
    "score": 4,
    "action": "allow"
  }
}`,
        },
        {
          stepno: "03",
          title: "Routed",
          imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "A connected global network — choosing the cheapest rail",
          body: "Lumina picks the cheapest rail that meets your settlement window — and shows you the cost before the money moves.",
          filename: "event: charge.routed",
          badge: "sepa_instant",
          badgeTone: "default",
          code: `{
  "id": "ch_9fKb2Lq",
  "status": "routing",
  "rail": "sepa_instant",
  "route_cost_bps": 11,
  "eta": "< 2s"
}`,
        },
        {
          stepno: "04",
          title: "Settled",
          imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Stacked coins — funds landing in your balance",
          body: "Funds land in your Lumina balance, net of one transparent fee. No T+2. No mystery holds.",
          filename: "event: charge.settled",
          badge: "settled",
          badgeTone: "ok",
          code: `{
  "id": "ch_9fKb2Lq",
  "status": "settled",
  "net": 11964,
  "fee": 36,
  "settled_at": "2026-06-11T09:14:07Z"
}`,
        },
        {
          stepno: "05",
          title: "Reconciled",
          imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80&auto=format&fit=crop",
          imageAlt: "Calculator and ledgers — the books matching the money",
          body: "The ledger entry writes itself and maps to the payout that carries it. Your books match the money, always.",
          filename: "event: charge.reconciled",
          badge: "ledger",
          badgeTone: "accent",
          code: `{
  "id": "ch_9fKb2Lq",
  "status": "reconciled",
  "ledger_entry": "le_2vN8xR",
  "payout": "po_5cD1mT",
  "balance_delta": "+€119.64"
}`,
        },
      ],
    },
    {
      _type: "cardGridBlock",
      heading: "Four products. One balance.",
      columns: 4,
      cards: [
        { title: "Payments", body: "Accept cards, bank transfers, wallets, and local methods with one integration.", href: "/products#payments" },
        { title: "Payouts", body: "Send money to sellers, creators, and suppliers in 135 currencies — in seconds.", href: "/products#payouts" },
        { title: "FX", body: "Convert at mid-market plus a fixed margin you can read on one line.", href: "/products#fx" },
        { title: "Accounts", body: "Hold multi-currency balances on a ledger that closes itself, every day.", href: "/products#accounts" },
      ],
    },
    {
      _type: "statsBlock",
      items: [
        { value: "47", unit: "ms", label: "Median authorization, global" },
        { value: "99.99", unit: "%", label: "Uptime, trailing twelve months" },
        { value: "135", label: "Settlement currencies" },
      ],
    },
    {
      _type: "dashboardBlock",
      heading: "The whole operation, one screen.",
      lead: "Balances, flows, and exceptions in real time. Built for the person who closes the month, not just the one who ships the code.",
      navItems: ["Overview", "Payments", "Payouts", "FX", "Accounts", "Developers"],
      cards: [
        { label: "Total balance", value: "€1,284,902.44" },
        { label: "Available", value: "€1,102,388.10" },
        { label: "In transit", value: "€182,514.34" },
      ],
      chart: [34, 42, 38, 55, 48, 61, 52, 66, 58, 71, 63, 78, 69, 74, 82, 76, 88, 80, 92, 97],
      rows: [
        { id: "pay_8Kc2vQ", label: "Checkout · card_visa", status: "settled", statusOk: true, amount: "€1,240.00" },
        { id: "po_7Ru4kD", label: "Payout · sepa_instant", status: "sent", statusOk: true, amount: "−£12,400.00" },
        { id: "fx_2Nv8xR", label: "FX · eur→usd", status: "filled", statusOk: true, amount: "€4,902.10" },
        { id: "pay_6Tb1pW", label: "Checkout · ideal", status: "settled", statusOk: true, amount: "€310.25" },
        { id: "pay_2Wd5nM", label: "Checkout · card_amex", status: "authorized", statusOk: false, amount: "€96.00" },
      ],
    },
    {
      _type: "featureSplitBlock",
      heading: "Ship in an afternoon.",
      body: "Typed SDKs in five languages, webhooks with exactly-once delivery, and a CLI that replays production events locally.",
      installCommand: "npm install @lumina/node",
      cta: { label: "Explore the docs", href: "/developers", accent: true },
      mediaKind: "code",
      codeFilename: "charge.ts",
      codeBadge: "node",
      code: `import Lumina from '@lumina/node';

const lumina = new Lumina(process.env.LUMINA_KEY);

const charge = await lumina.charges.create({
  amount: 12000,
  currency: 'eur',
  method: 'card',
});
// → settled in 1.2s`,
    },
    {
      _type: "quoteBlock",
      quote: "We replaced four payment vendors with one API. Our finance team noticed before our engineers did.",
      author: "Maya Lindqvist",
      role: "CFO, Mosaic",
      metric: "−83% time spent on reconciliation",
    },
    {
      _type: "articleCarouselBlock",
      heading: "Latest from the blog",
      viewAllLabel: "All posts",
      viewAllHref: "/blog",
      source: "latest",
      limit: 6,
    },
    {
      _type: "ctaBlock",
      heading: "Start moving money.",
      lead: "Create an account and send your first test charge in minutes. No contracts, no minimums.",
      primaryCta: { label: "Start building", href: "/developers" },
      secondaryCta: { label: "Talk to sales", href: "/contact" },
      compliance: ["SOC 2 Type II", "PCI-DSS Level 1", "ISO 27001"],
    },
  ],
});

await seed([home]);
