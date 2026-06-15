#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const products = pageDoc({
  slug: "products",
  title: "Products",
  seoDescription: "Payments, payouts, FX and accounts — four products on one balance, one ledger, one API.",
  blocks: [
    {
      _type: "heroBlock",
      variant: "tesseract",
      align: "left",
      eyebrow: "Products",
      heading: "One platform. The full life of money.",
      lead: "Most stacks bolt a payment gateway to a payout vendor to an FX desk to a spreadsheet. Lumina is the four of them as one system — every product reads and writes the same balance, the same ledger, the same API.",
      primaryCta: { label: "Start building", href: "/developers" },
      secondaryCta: { label: "Talk to sales", href: "/contact" },
    },
    {
      _type: "featureSplitBlock",
      anchor: "payments",
      eyebrow: "payments",
      heading: "Accept everything, everywhere.",
      body: "Cards, bank transfers, wallets, and the local methods that decide your conversion rate in each market. One integration, one settlement currency of your choice.",
      mediaKind: "code",
      codeFilename: "request",
      code: `$ curl https://api.lumina.dev/v1/charges \\
  -u sk_live_…: \\
  -d amount=12000 \\
  -d currency=eur \\
  -d method=card`,
      pills: ["visa", "mastercard", "amex", "apple_pay", "ideal", "pix", "sepa_dd", "ach", "blik", "usdc"],
    },
    {
      _type: "featureSplitBlock",
      anchor: "payouts",
      eyebrow: "payouts",
      heading: "Pay thousands like you’d pay one.",
      body: "Mass payouts to sellers, creators, and suppliers in 135 currencies. One API call carries the whole batch; each leg settles on the fastest rail available to it.",
      flip: true,
      mediaKind: "code",
      codeFilename: "payouts.ts",
      codeBadge: "node",
      code: `await lumina.payouts.createBatch({
  source: 'acct_main_eur',
  items: sellers.map(s => ({
    destination: s.iban,
    amount: s.balanceDue,
    currency: s.currency,
  })),
});
// 1,847 legs · 14 rails · one call`,
    },
    {
      _type: "featureSplitBlock",
      anchor: "fx",
      eyebrow: "fx",
      heading: "Mid-market, plus one number.",
      body: "Every conversion is priced at the live mid-market rate plus a fixed margin you can read on a single line. No spreads that widen on Fridays.",
      mediaKind: "code",
      codeFilename: "fx.quote",
      codeBadge: "t+0",
      code: `{
  "pair": "eur→usd",
  "mid": 1.0842,
  "margin_bps": 25,
  "your_rate": 1.0815,
  "held_for": "30s"
}`,
      pills: ["EUR", "USD", "GBP", "JPY", "BRL", "PLN"],
    },
    {
      _type: "comparisonTableBlock",
      variant: "rates",
      heading: "Indicative FX rates",
      lead: "Live quotes stream over the API and hold for 30 seconds.",
      columns: ["Pair", "Mid", "Your rate", "Margin"],
      rows: [
        { cells: ["EUR / USD", "1.0842", "1.0815", "25 bps"] },
        { cells: ["EUR / GBP", "0.8531", "0.8510", "25 bps"] },
        { cells: ["USD / JPY", "156.24", "155.85", "25 bps"] },
        { cells: ["EUR / BRL", "5.9806", "5.9657", "25 bps"] },
        { cells: ["EUR / PLN", "4.2811", "4.2704", "25 bps"] },
      ],
    },
    {
      _type: "featureSplitBlock",
      anchor: "accounts",
      eyebrow: "accounts",
      heading: "A ledger that closes itself.",
      body: "Hold balances in 31 currencies with local account details in 12. Every charge, payout, and conversion writes a double-entry record the moment it happens.",
      flip: true,
      mediaKind: "code",
      codeFilename: "ledger · acct_main_eur",
      codeBadge: "11 Jun 2026",
      code: `le_2vN8xR  charge ch_9fKb2Lq settled   +€119.64
le_2vN8xQ  payout po_5cD1mT funded     −€4,210.00
le_2vN8xP  fx eur→usd                  −€10,000.00
le_2vN8xN  charge ch_9fKb1Xw settled   +€1,236.28`,
    },
    {
      _type: "stickyStoryBlock",
      heading: "How it fits together.",
      lead: "Four products as four stages of one money flow. A marketplace sale, start to finish.",
      steps: [
        {
          stepno: "01 · payments",
          title: "A buyer pays",
          body: "€120 arrives by iDEAL from a customer in Rotterdam. Authorized, routed, settled into your EUR balance.",
          filename: "charge.settled",
          badge: "+€120.00",
          badgeTone: "ok",
          code: `{
  "id": "ch_3bQv8Nm",
  "method": "ideal",
  "amount": 12000,
  "currency": "eur",
  "balance": "acct_main_eur"
}`,
        },
        {
          stepno: "02 · accounts",
          title: "The balance holds it",
          body: "The ledger splits the sale: your commission stays, the seller’s share is reserved against payout.",
          filename: "ledger.split",
          badge: "2 entries",
          badgeTone: "default",
          code: `{
  "commission": {
    "amount": 1800, "to": "acct_main_eur"
  },
  "seller_share": {
    "amount": 10200, "to": "reserved"
  }
}`,
        },
        {
          stepno: "03 · fx",
          title: "It changes currency",
          body: "Your seller invoices in dollars. The reserved share converts at mid-market plus 25 bps, quoted before it moves.",
          filename: "fx.quote → fill",
          badge: "eur→usd",
          badgeTone: "accent",
          code: `{
  "sell": "€102.00",
  "mid": 1.0842,
  "margin_bps": 25,
  "buy": "$110.31",
  "held_for": "30s"
}`,
        },
        {
          stepno: "04 · payouts",
          title: "The seller is paid",
          body: "Funds land in their account in seconds over the fastest local rail. The ledger entry references every hop.",
          filename: "payout.sent",
          badge: "1.4s",
          badgeTone: "ok",
          code: `{
  "id": "po_8wXc3Rd",
  "rail": "fedwire_instant",
  "amount": "$110.31",
  "trace": ["ch_3bQv8Nm", "fx_7pL2kV"]
}`,
        },
      ],
    },
    {
      _type: "comparisonTableBlock",
      variant: "matrix",
      heading: "What ships on each plan.",
      columns: ["Capability", "Starter", "Growth", "Enterprise"],
      rows: [
        { cells: ["Card & wallet acceptance", "yes", "yes", "yes"] },
        { cells: ["Local payment methods", "yes", "yes", "yes"] },
        { cells: ["Instant payouts", "no", "yes", "yes"] },
        { cells: ["FX at mid + 25 bps", "mid + 40", "yes", "yes"] },
        { cells: ["Multi-currency accounts", "3", "12", "31"] },
        { cells: ["Dedicated IBANs", "no", "yes", "yes"] },
        { cells: ["SSO / SAML & audit log", "no", "no", "yes"] },
        { cells: ["Named support engineer", "no", "no", "yes"] },
      ],
    },
    {
      _type: "logoMarqueeBlock",
      label: "Plays well with your stack",
      items: ["Shopify", "Xero", "QuickBooks", "NetSuite", "Slack", "Zapier"],
      speedSeconds: 40,
    },
    {
      _type: "articleCarouselBlock",
      heading: "Latest from the blog",
      source: "latest",
      limit: 6,
    },
    {
      _type: "ctaBlock",
      heading: "Four products. One integration.",
      lead: "Send your first test charge today and watch it move through the whole flow.",
      primaryCta: { label: "Start building", href: "/developers" },
      secondaryCta: { label: "Talk to sales", href: "/contact" },
      compliance: ["SOC 2 Type II", "PCI-DSS Level 1", "ISO 27001"],
    },
  ],
});

await seed([products]);
