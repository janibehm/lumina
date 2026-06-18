#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const developers = pageDoc({
  slug: "developers",
  title: "Developers",
  seoDescription: "One REST API, five typed SDKs, and a CLI that replays production traffic on your laptop.",
  blocks: [
    // 1 · code-first hero
    {
      _type: "devHeroBlock",
      heading: "The API is the product.",
      lead: "Everything Lumina does is reachable in one REST API, five typed SDKs, and a CLI that replays production traffic on your laptop.",
      install: "npm install @lumina/node",
    },

    // 2 · quickstart — three code windows
    {
      _type: "quickstartBlock",
      heading: "Three steps to production.",
      steps: [
        {
          num: "01",
          label: "install & authenticate",
          filename: "terminal",
          code: `$ npm install @lumina/node
$ lumina login
✓ authenticated as dev@yourco.com
✓ sandbox key written to .env`,
        },
        {
          num: "02",
          label: "first charge",
          filename: "charge.ts",
          code: `const charge = await lumina
  .charges.create({
    amount: 12000,
    currency: 'eur',
    method: 'card',
  });`,
        },
        {
          num: "03",
          label: "hear back",
          filename: "webhook.ts",
          code: `lumina.webhooks.on(
  'charge.settled',
  (ev) => ship(ev.charge)
);
// signed, retried, in order`,
        },
      ],
    },

    // 3 · API reference preview — expandable endpoint list
    {
      _type: "apiReferenceBlock",
      anchor: "api",
      heading: "Reference, previewed.",
      lead: "Six core resources. Every list endpoint paginates the same way; every object carries the same metadata envelope.",
      endpoints: [
        {
          method: "POST",
          path: "/v1/charges",
          summary: "Create a charge",
          code: `"amount"            int · minor units, required
"currency"          iso-4217, required
"method"            card | ideal | pix | sepa_dd | …
"idempotency_key"   header, recommended`,
        },
        {
          method: "GET",
          path: "/v1/charges/:id",
          summary: "Retrieve a charge",
          detail: "Returns the charge with its full event history embedded. Immutable once settled.",
        },
        {
          method: "POST",
          path: "/v1/payouts",
          summary: "Send a payout or batch",
          detail: "Single destination or up to 10,000 items per batch. Rails are chosen per leg unless pinned.",
        },
        {
          method: "POST",
          path: "/v1/fx/quotes",
          summary: "Lock an FX quote",
          detail: "Quotes hold for 30 seconds. Fill by referencing the quote id in a conversion or payout.",
        },
        {
          method: "GET",
          path: "/v1/accounts/:id/ledger",
          summary: "Stream ledger entries",
          detail: "Double-entry records, cursor-paginated. Supports ?as_of= for point-in-time balances.",
        },
        {
          method: "GET",
          path: "/v1/events",
          summary: "List events",
          detail: "Everything that ever happened to your account, replayable. The same stream your webhooks read.",
        },
      ],
    },

    // 4 · webhooks — copy + live event feed
    {
      _type: "webhookFeedBlock",
      anchor: "webhooks",
      eyebrow: "webhooks",
      heading: "Webhooks that hold up.",
      lead: "Signed with rotating keys, delivered in order per object, retried on a 36-hour backoff schedule. If your endpoint is down for a deploy, nothing is lost — replay any window from the CLI.",
      bullets: [
        "HMAC-SHA256 signatures, 24h key rotation",
        "Per-object ordering guarantee",
        "At-least-once delivery + idempotency keys",
        "lumina events replay --since 2h",
      ],
    },

    // 5 · SDK row — shared code-tabs block
    {
      _type: "codeTabsBlock",
      heading: "Your language, same shape.",
      flip: true,
      tabs: [
        {
          label: "Node",
          filename: "charge.ts",
          code: `import Lumina from '@lumina/node';

const lumina = new Lumina(process.env.LUMINA_KEY);
const charge = await lumina.charges.create({
  amount: 12000, currency: 'eur', method: 'card',
});`,
        },
        {
          label: "Python",
          filename: "charge.py",
          code: `import lumina

client = lumina.Client(os.environ["LUMINA_KEY"])
charge = client.charges.create(
    amount=12000, currency="eur", method="card",
)`,
        },
        {
          label: "Go",
          filename: "charge.go",
          code: `client := lumina.New(os.Getenv("LUMINA_KEY"))

charge, err := client.Charges.Create(ctx,
  &lumina.ChargeParams{
    Amount: 12000, Currency: "eur", Method: "card",
  })`,
        },
        {
          label: "Ruby",
          filename: "charge.rb",
          code: `lumina = Lumina::Client.new(ENV["LUMINA_KEY"])

charge = lumina.charges.create(
  amount: 12000, currency: "eur", method: "card",
)`,
        },
      ],
    },

    // 6 · CLI — full-width terminal window
    {
      _type: "cliBlock",
      anchor: "cli",
      heading: "Production, on your laptop.",
      lead: "The CLI tunnels live events to localhost and replays any historical window against your dev server. Stop testing webhooks by buying things.",
      filename: "terminal",
      badge: "lumina-cli 2.4.1",
      code: `$ lumina listen --forward localhost:3000/webhooks
✓ tunnel open · whsec_…k2Lq
→ charge.authorized   ch_9fKb2Lq   200 OK (41ms)
→ charge.settled      ch_9fKb2Lq   200 OK (38ms)
→ payout.sent         po_5cD1mT    200 OK (44ms)
$ lumina events replay --since 2h --only payout.*`,
    },

    // 7 · changelog — vertical timeline
    {
      _type: "changelogTimelineBlock",
      anchor: "changelog",
      heading: "Changelog.",
      entries: [
        {
          date: "Jun 04, 2026",
          title: "Payout schedules",
          tag: "NEW",
          major: true,
          body: "Define recurring payout rules per recipient — daily sweeps, weekly net-outs, or threshold triggers. Available on all plans.",
        },
        {
          date: "May 22, 2026",
          title: "Smarter webhook retries",
          body: "Backoff schedule now adapts to your endpoint's recovery pattern. Median redelivery time after an outage dropped 64%.",
        },
        {
          date: "May 09, 2026",
          title: "EU data residency for all plans",
          body: "Pin all processing and storage to eu-central. Previously Enterprise-only.",
        },
        {
          date: "Apr 24, 2026",
          title: "Go SDK 3.0",
          body: "Context-first API, typed webhook payloads, and zero-allocation signature verification.",
        },
        {
          date: "Apr 10, 2026",
          title: "?as_of= point-in-time balances",
          body: "Query any account's balance as of any second in its history. Auditors cried tears of joy.",
        },
      ],
    },

    // 8 · docs CTA — shared block
    {
      _type: "ctaBlock",
      heading: "Read the docs. Ship today.",
      lead: "Sandbox keys are instant. Production approval takes one business day.",
      primaryCta: { label: "Get sandbox keys", href: "/contact" },
      secondaryCta: { label: "API reference", href: "/developers#api" },
      compliance: ["api.lumina.dev · operational · 99.99% (90d)"],
    },
  ],
});

await seed([developers]);
