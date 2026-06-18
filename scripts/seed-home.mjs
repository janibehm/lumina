#!/usr/bin/env node
// Seed the homePage singleton. Safe to re-run (createOrReplace).
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { seed, withKeys, getClient, uploadImage } from "./lib/sanity.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const asset = (...p) => join(here, "assets", ...p);

// Generated indigo-on-black panels for the "one transaction" story
// (scripts/assets/home), filling steps 01–05.
// Content-addressed uploads: re-running reuses assets instead of duplicating.
const client = getClient();
const panel = (file, alt) => uploadImage(client, asset("home", file), { alt });
const [createdImg, authorizedImg, routedImg, settledImg, reconciledImg] = await Promise.all([
  panel("1.png", "POST /v1/charges glowing on a dark laptop screen — a single API request"),
  panel("2.png", "Two payment cards edge-on with a pulse of indigo light between them — network authorization"),
  panel("3.png", "Glowing routes arcing over a dark globe — choosing the cheapest settlement rail"),
  panel("4.png", "Brushed-metal coins settling onto an indigo-lit surface with a ripple — funds landing"),
  panel("5.png", "Two columns of figures aligned by a thread of light — the ledger matching the money"),
]);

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
      heading: "Financial infrastructure in one API.",
      lead: "Lumina is one API for the full life of a transaction — accept payments, send payouts in 135 currencies, convert currencies, and hold multi-currency balances.",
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
      items: ["Visa", "Mastercard", "Amex", "ACH", "SEPA Instant", "iDEAL", "Pix", "BACS", "Apple Pay", "USDC"],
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
          image: createdImg,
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
          image: authorizedImg,
          body: "Risk scoring and network authorization in a single round trip — 38 ms on this charge, against a 47 ms global median.",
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
          image: routedImg,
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
          image: settledImg,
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
          image: reconciledImg,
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
        { value: "99.99", unit: "%", label: "Uptime, trailing 90 days" },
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
      body: "Typed SDKs in five languages, webhooks with at-least-once delivery, and a CLI that replays production events locally.",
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
      heading: "Latest from the blog.",
      viewAllLabel: "All posts",
      viewAllHref: "/blog",
      source: "latest",
      limit: 6,
    },
    {
      _type: "ctaBlock",
      heading: "Get started in minutes.",
      lead: "Create an account and send your first test charge in minutes. No contracts, no minimums.",
      primaryCta: { label: "Start building", href: "/developers" },
      secondaryCta: { label: "Talk to sales", href: "/contact" },
      compliance: ["Independently audited", "GDPR-ready", "EU data residency"],
    },
  ],
});

await seed([home]);
