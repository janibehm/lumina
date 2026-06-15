#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const developers = pageDoc({
  slug: "developers",
  title: "Developers",
  seoDescription: "One REST API, five typed SDKs, and a CLI that replays production traffic on your laptop.",
  blocks: [
    {
      _type: "heroBlock",
      variant: "plain",
      align: "left",
      eyebrow: "Developers",
      heading: "The API is the product.",
      lead: "Everything Lumina does is reachable in one REST API, five typed SDKs, and a CLI that replays production traffic on your laptop.",
      primaryCta: { label: "Get sandbox keys", href: "/contact" },
      secondaryCta: { label: "Talk to an engineer", href: "/contact" },
    },
    {
      _type: "stepsBlock",
      eyebrow: "quickstart",
      heading: "Three steps to production.",
      columns: 3,
      steps: [
        { title: "Install & authenticate", body: "npm install @lumina/node, then lumina login writes a sandbox key to your .env." },
        { title: "First charge", body: "One typed call to lumina.charges.create — amount in minor units, a currency, a method." },
        { title: "Hear back", body: "Subscribe to charge.settled. Deliveries are signed, retried, and ordered per object." },
      ],
    },
    {
      _type: "codeTabsBlock",
      anchor: "api",
      eyebrow: "api reference",
      heading: "Your language, same shape.",
      lead: "Six core resources. Every list endpoint paginates the same way; every object carries the same metadata envelope.",
      flip: true,
      tabs: [
        {
          label: "Node",
          filename: "charge.ts",
          badge: "node",
          code: `import Lumina from '@lumina/node';
const lumina = new Lumina(process.env.LUMINA_KEY);
const charge = await lumina.charges.create({
  amount: 12000, currency: 'eur', method: 'card',
});`,
        },
        {
          label: "Python",
          filename: "charge.py",
          badge: "python",
          code: `import lumina
client = lumina.Client(os.environ["LUMINA_KEY"])
charge = client.charges.create(
    amount=12000, currency="eur", method="card",
)`,
        },
        {
          label: "Go",
          filename: "charge.go",
          badge: "go",
          code: `client := lumina.New(os.Getenv("LUMINA_KEY"))
charge, err := client.Charges.Create(ctx,
  &lumina.ChargeParams{
    Amount: 12000, Currency: "eur", Method: "card",
  })`,
        },
        {
          label: "Ruby",
          filename: "charge.rb",
          badge: "ruby",
          code: `lumina = Lumina::Client.new(ENV["LUMINA_KEY"])
charge = lumina.charges.create(
  amount: 12000, currency: "eur", method: "card",
)`,
        },
      ],
    },
    {
      _type: "comparisonTableBlock",
      variant: "matrix",
      heading: "Reference, previewed.",
      lead: "The core resources. Every object carries the same metadata envelope and full event history.",
      columns: ["Endpoint", "Method", "What it does"],
      rows: [
        { cells: ["/v1/charges", "POST", "Create a charge (amount, currency, method, idempotency_key)"] },
        { cells: ["/v1/charges/:id", "GET", "Retrieve a charge with its full event history. Immutable once settled."] },
        { cells: ["/v1/payouts", "POST", "Send a payout or batch of up to 10,000 items. Rails chosen per leg."] },
        { cells: ["/v1/fx/quotes", "POST", "Lock an FX quote. Holds for 30 seconds; fill by quote id."] },
        { cells: ["/v1/accounts/:id/ledger", "GET", "Stream double-entry ledger records. Supports ?as_of= balances."] },
        { cells: ["/v1/events", "GET", "Everything that ever happened to your account, replayable."] },
      ],
    },
    {
      _type: "featureSplitBlock",
      anchor: "webhooks",
      eyebrow: "webhooks",
      heading: "Webhooks that hold up.",
      body: "Signed with rotating keys, delivered in order per object, retried on a 36-hour backoff schedule. If your endpoint is down for a deploy, nothing is lost — replay any window from the CLI.",
      bullets: [
        "HMAC-SHA256 signatures, 24h key rotation",
        "Per-object ordering guarantee",
        "At-least-once delivery + idempotency keys",
        "lumina events replay --since 2h",
      ],
      mediaKind: "code",
      codeFilename: "webhook.ts",
      codeBadge: "node",
      code: `lumina.webhooks.on(
  'charge.settled',
  (ev) => ship(ev.charge),
);
// signed, retried, in order`,
    },
    {
      _type: "featureSplitBlock",
      anchor: "cli",
      eyebrow: "cli",
      heading: "Production, on your laptop.",
      body: "The CLI tunnels live events to localhost and replays any historical window against your dev server. Stop testing webhooks by buying things.",
      flip: true,
      mediaKind: "code",
      codeFilename: "terminal",
      codeBadge: "lumina-cli 2.4.1",
      code: `$ lumina listen --forward localhost:3000/webhooks
✓ tunnel open · whsec_…k2Lq
→ charge.authorized ch_9fKb2Lq 200 OK (41ms)
→ charge.settled    ch_9fKb2Lq 200 OK (38ms)
→ payout.sent       po_5cD1mT  200 OK (44ms)
$ lumina events replay --since 2h --only payout.*`,
    },
    {
      _type: "changelogBlock",
      anchor: "changelog",
      heading: "Changelog.",
      entries: [
        { version: "Payout schedules", date: "Jun 04, 2026", items: ["Define recurring payout rules per recipient — daily sweeps, weekly net-outs, or threshold triggers. Available on all plans."] },
        { version: "Smarter webhook retries", date: "May 22, 2026", items: ["Backoff schedule now adapts to your endpoint’s recovery pattern. Median redelivery time after an outage dropped 64%."] },
        { version: "EU data residency for all plans", date: "May 09, 2026", items: ["Pin all processing and storage to eu-central. Previously Enterprise-only."] },
        { version: "Go SDK 3.0", date: "Apr 24, 2026", items: ["Context-first API, typed webhook payloads, and zero-allocation signature verification."] },
        { version: "?as_of= point-in-time balances", date: "Apr 10, 2026", items: ["Query any account’s balance as of any second in its history."] },
      ],
    },
    {
      _type: "ctaBlock",
      heading: "Read the docs. Ship today.",
      lead: "Sandbox keys are instant. Production approval takes one business day.",
      primaryCta: { label: "Get sandbox keys", href: "/contact" },
      secondaryCta: { label: "API reference", href: "/developers#api" },
      compliance: ["api.lumina.dev · operational", "99.99% (90d)"],
    },
  ],
});

await seed([developers]);
