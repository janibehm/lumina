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
      _type: "productFeatureBlock",
      mock: "payments",
      anchor: "payments",
      kicker: "payments",
      heading: "Accept everything, everywhere.",
      lead: "Cards, bank transfers, wallets, and the local methods that decide your conversion rate in each market. One integration, one settlement currency of your choice.",
      pills: ["visa", "mastercard", "amex", "apple_pay", "ideal", "pix", "sepa_dd", "ach", "blik", "usdc"],
      codeWindows: [
        {
          filename: "request",
          copyable: true,
          code: `$ curl https://api.lumina.dev/v1/charges \\
  -u sk_live_…: \\
  -d amount=12000 \\
  -d currency=eur \\
  -d method=card`,
        },
        {
          filename: "response · 201",
          badge: "38ms",
          badgeTone: "ok",
          code: `{
  "id": "ch_9fKb2Lq",
  "status": "authorized",
  "net": 11964
}`,
        },
      ],
    },
    {
      _type: "productFeatureBlock",
      mock: "payouts",
      anchor: "payouts",
      kicker: "payouts",
      heading: "Pay thousands like you’d pay one.",
      lead: "Mass payouts to sellers, creators, and suppliers in 135 currencies. One API call carries the whole batch; each leg settles on the fastest rail available to it.",
      codeWindows: [
        {
          filename: "payouts.ts",
          badge: "node",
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
      ],
    },
    {
      _type: "productFeatureBlock",
      mock: "fx",
      anchor: "fx",
      kicker: "fx",
      heading: "Mid-market, plus one number.",
      lead: "Every conversion is priced at the live mid-market rate plus a fixed margin you can read on a single line. No spreads that widen on Fridays.",
    },
    {
      _type: "productFeatureBlock",
      mock: "accounts",
      anchor: "accounts",
      kicker: "accounts",
      heading: "A ledger that closes itself.",
      lead: "Hold balances in 31 currencies with local account details in 12. Every charge, payout, and conversion writes a double-entry record the moment it happens.",
    },
    {
      _type: "stickyStoryBlock",
      variant: "code",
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
      display: "chips",
      heading: "Plays well with your stack.",
      items: ["Shopify", "Xero", "QuickBooks", "NetSuite", "Slack", "Zapier"],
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
      compliance: ["Independently audited", "GDPR-ready", "EU data residency"],
    },
  ],
});

await seed([products]);
