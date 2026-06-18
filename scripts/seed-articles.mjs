#!/usr/bin/env node
// Seed blog categories + articles. Safe to re-run (createOrReplace).
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { seed, withKeys, getClient, uploadImage } from "./lib/sanity.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const asset = (...p) => join(here, "assets", ...p);

// Generated indigo-on-black cover art, one per article (scripts/assets/articles).
// Keyed by article _id → source file + alt. Filled into the `coverImage` slot.
const coverArt = {
  "article-settlement": { file: "1.png", alt: "Abstract double-entry ledger — two columns of figures aligning, a thread of light linking a debit to its credit" },
  "article-fx": { file: "2.png", alt: "Two interlocking streams of exchange-rate figures meeting at a steady midpoint" },
  "article-webhooks": { file: "3.png", alt: "A signal arcing toward an endpoint, a faint duplicate fading harmlessly, over an immutable event log" },
  "article-local-methods": { file: "4.png", alt: "A row of dark checkout buttons with a single one lit in indigo" },
  "article-changelog-q1": { file: "5.png", alt: "A clean timeline of milestones, several marked shipped with a soft glow" },
  "article-emi-license": { file: "6.png", alt: "A vault-like scene — safeguarded columns of light beneath a ring of EU stars" },
};

// Portable Text helpers — withKeys adds _key to blocks and spans.
const p = (text) => ({ _type: "block", style: "normal", markDefs: [], children: [{ _type: "span", text, marks: [] }] });
const h2 = (text) => ({ _type: "block", style: "h2", markDefs: [], children: [{ _type: "span", text, marks: [] }] });
const code = (language, filename, codeStr) => ({ _type: "codeBlock", language, filename, code: codeStr });

const categories = [
  { _id: "category-engineering", _type: "articleCategory", title: "Engineering", slug: { _type: "slug", current: "engineering" } },
  { _id: "category-product", _type: "articleCategory", title: "Product", slug: { _type: "slug", current: "product" } },
  { _id: "category-company", _type: "articleCategory", title: "Company", slug: { _type: "slug", current: "company" } },
];

const articles = [
  {
    _id: "article-settlement",
    title: "Inside the instant settlement rail",
    slug: "inside-the-instant-settlement-rail",
    excerpt: "How a charge becomes spendable balance in 1.2 seconds — the pre-funding model, the risk math, and what we gave up to get there.",
    category: "category-engineering",
    artVariant: "a",
    artGrid: true,
    featured: true,
    publishedAt: "2026-05-28T09:00:00.000Z",
    readingTimeMinutes: 9,
    author: { name: "Akseli Virtanen", role: "CTO, co-founder" },
    body: [
      p("A card charge clears networks, acquirers, and clearing windows before the money is really yours — usually a day or two later. Ours lands as spendable balance in 1.2 seconds. This is how, and what it costs us."),
      p("When a customer taps Pay, two very different things happen. The first is fast: the card network authorizes the charge in tens of milliseconds. The second is slow: the actual money crawls through clearing files, batch windows, and bank cut-off times, arriving in the merchant’s account one to two business days later — longer over weekends."),
      p("Most platforms paper over the gap with language. The dashboard says “paid,” the books say “receivable,” and somewhere a finance person maintains the spreadsheet that reconciles the two. We decided the gap itself was the product problem worth solving."),
      h2("Why settlement is slow"),
      p("Card settlement is slow for institutional reasons, not technical ones. Networks clear in daily batch cycles. Acquirers net their positions against each other once per cycle. Each hop has a cut-off time, and missing one means waiting for the next. The honest version of “instant settlement” is not making the networks faster. It is deciding the network delay is our problem instead of yours."),
      h2("The pre-funding model"),
      p("When your charge authorizes, we already know — with high confidence — that the money will arrive in our settlement account in T+1 or T+2. So we credit your Lumina balance immediately from our own pre-funded float, and we collect from the network when the batch lands."),
      p("In effect, we extend every merchant an interest-free, fully-collateralized loan with a tenor of about a day, thousands of times per second. The float requirement scales with volume, which is why “just pre-fund it” is easy to say and expensive to do: the float is capital that earns nothing while it waits."),
      h2("Pricing the risk"),
      p("The risk in the gap is narrow but real: the network could claw back the batch, the charge could be reversed before clearing, or we could have authorized a charge that the issuer later disputes. Our risk engine scores every charge at authorization time on reversal probability, per-merchant exposure, and concentration limits."),
      p("Charges that score clean — about 97% of volume — settle instantly. The rest settle on the network schedule, and the API tells you which path each charge took and why, in the settlement.mode field. No silent downgrades."),
      h2("What we gave up"),
      p("Three things, deliberately: capital efficiency, since the float is a standing cost; universal coverage, since the 3% of charges that settle slow are the exotic ones; and simplicity of explanation. “Your money, immediately, minus a precisely-stated risk model” is a longer sentence than “T+2.” We think it is the better sentence."),
    ],
  },
  {
    _id: "article-fx",
    title: "An FX engine that never sleeps",
    slug: "an-fx-engine-that-never-sleeps",
    excerpt: "Streaming mid-market rates, one fixed margin, and the math of never being the worst price.",
    category: "category-engineering",
    artVariant: "b",
    publishedAt: "2026-05-12T09:00:00.000Z",
    readingTimeMinutes: 7,
    author: { name: "Salla Niemi", role: "Markets engineering" },
    body: [
      p("Banks widen spreads when markets are closed, volatile, or simply when it’s Friday. We publish one margin and hold to it — mid-market plus 25 basis points, with a disclosed weekend buffer and nothing hidden. Keeping that predictable through weekends and rate shocks is an engineering problem, not a pricing one."),
      h2("What “mid-market” means"),
      p("There is no single official exchange rate. There are venues — EBS, LMAX, Currenex, a dozen others — each with its own order book. “Mid-market” is a constructed number: the midpoint between the best bid and best ask across the venues you trust, weighted by depth. We compute our mid from five institutional venues, refreshed every 50ms for major pairs, trimming outliers before the midpoint is taken."),
      h2("The rate stream"),
      p("Internally, rates are a stream, not a table. Every consumer — the quote API, the converter widget, the payout engine, the ledger’s revaluation job — subscribes to the same feed, so there is exactly one answer to “what was EUR/USD at 09:14:07.250” anywhere in the system."),
      code("json", "rate tick, internal", `{
  "pair": "EURUSD",
  "mid": 1.08423,
  "venues": 5,
  "spread_bps": 0.4,
  "staleness_ms": 38,
  "regime": "open"
}`),
      h2("30-second quotes"),
      p("An indicative rate is a screenshot; a quote is a contract. When you request a quote, we freeze the rate for 30 seconds and will fill at that rate even if the market moves against us inside the window. The 30-second risk is hedged statistically across the whole book rather than per-trade: at our volume, the moves cancel."),
      h2("The weekend problem"),
      p("FX markets close Friday 22:00 UTC and reopen Sunday 21:00 UTC. Your marketplace does not. We price weekend conversions from Friday’s close plus a regime-dependent buffer that we publish — currently 15 bps for majors. So a weekend EUR→USD costs mid + 40 instead of mid + 25, the number is on the pricing page, and Monday morning it snaps back automatically."),
      h2("Never the worst price"),
      p("The goal is the one that compounds: never being the worst price you got that month, and never making you check. A fixed, published margin over a defensible mid turns FX from a thing finance teams audit into a constant they configure. The best FX rate is the one you stop thinking about."),
    ],
  },
  {
    _id: "article-webhooks",
    title: "Webhooks you can actually trust",
    slug: "webhooks-you-can-actually-trust",
    excerpt: "Exactly-once delivery is a lie. Here is the contract we offer instead, and why it holds.",
    category: "category-engineering",
    artVariant: "c",
    artGrid: true,
    publishedAt: "2026-04-30T09:00:00.000Z",
    readingTimeMinutes: 6,
    author: { name: "Deniz Aydın", role: "Events & delivery" },
    body: [
      p("Every payment platform promises reliable webhooks. Then your endpoint has a bad deploy, a retry storm double-ships an order, and you learn what the promise was worth. Exactly-once delivery is impossible — so we offer a different contract."),
      h2("The exactly-once lie"),
      p("We POST an event to your endpoint. You process it, then the connection drops before your 200 reaches us. From our side this is indistinguishable from your server crashing before processing. We must choose: retry (risking a duplicate) or don’t (risking a loss). We retry. Lost events are silent and catastrophic; duplicate events are noisy and — with the right contract — harmless."),
      h2("Our contract instead"),
      p("Lumina’s delivery contract has three clauses, each checkable from your side: at-least-once with a stable event.id; HMAC-signed and versioned deliveries; and nothing that exists only as a webhook — every event is also in the GET /v1/events log, forever. Webhooks are a latency optimization over the log, not the source of truth."),
      code("ts", "idempotent consumer", `const ev = lumina.webhooks.verify(req); // throws on bad sig
if (await redis.setnx(\`seen:\${ev.id}\`, 1)) {
  await handle(ev);   // first time: process
}
res.sendStatus(200);  // duplicate: ack and drop`),
      h2("Ordering per object"),
      p("Global ordering across a distributed system is a tarpit, and you don’t need it. The guarantee is that events are delivered in order per object, serialized on the object’s own timeline. Two different charges may interleave arbitrarily; one charge never contradicts itself."),
      h2("Recovery as a feature"),
      p("Failures are normal: deploys, cert expiries, that one proxy timeout no one can explain. Recovery ships as a first-class workflow — adaptive backoff over a 36-hour schedule, replay from the CLI against any endpoint including localhost, and full delivery introspection for every attempt. Design for the Tuesday your load balancer ate every third request."),
    ],
  },
  {
    _id: "article-local-methods",
    title: "The long tail of local payment methods",
    slug: "the-long-tail-of-local-payment-methods",
    excerpt: "Pix, iDEAL, BLIK — why conversion lives and dies on the second checkout button.",
    category: "category-product",
    artVariant: "d",
    publishedAt: "2026-04-16T09:00:00.000Z",
    readingTimeMinutes: 5,
    author: { name: "Ana Barros", role: "Developer experience" },
    body: [
      p("Cards are the default in the boardroom and a minority at checkout in most of the world. In Brazil it is Pix; in the Netherlands, iDEAL; in Poland, BLIK. Offer the wrong button first and conversion quietly leaks, market by market."),
      p("Lumina exposes every local method through the same charge object, with the same settlement currency of your choice. You don’t integrate Pix — you set method to pix and the rest is identical: one webhook stream, one ledger, one reconciliation. The hard part is not the integration; it is knowing which method to surface to which customer, which we infer from locale, device, and amount."),
      p("The result is a checkout that feels native everywhere without a per-market engineering project. The second button — the one that isn’t a card — is where the revenue is."),
    ],
  },
  {
    _id: "article-changelog-q1",
    title: "Changelog: payout schedules, smarter retries",
    slug: "changelog-payout-schedules-smarter-retries",
    excerpt: "Everything we shipped this quarter, including EU data residency for all plans.",
    category: "category-product",
    artVariant: "e",
    artGrid: true,
    publishedAt: "2026-06-10T09:00:00.000Z",
    readingTimeMinutes: 4,
    author: { name: "Marko Tikkanen", role: "Rails & partners" },
    body: [
      p("A quiet quarter by design — fewer features, more depth on the ones that matter most. Highlights below; the full log is in the developer changelog."),
      p("Payout schedules let you batch and time payouts per recipient with splits, so a marketplace can pay sellers on their own cadence without a cron job. Smarter retries watch issuer behavior and re-present declined charges at the moment they’re most likely to succeed, lifting recovered revenue without annoying customers."),
      p("And EU data residency is now available on every plan, not just Enterprise — pin storage and processing to the EEA with a single setting."),
    ],
  },
  {
    _id: "article-emi-license",
    title: "Lumina is now a licensed EMI in the EEA",
    slug: "lumina-is-now-a-licensed-emi-in-the-eea",
    excerpt: "What our e-money license means for your funds, and what changes (nothing, for you).",
    category: "category-company",
    artVariant: "f",
    publishedAt: "2026-03-05T09:00:00.000Z",
    readingTimeMinutes: 5,
    author: { name: "Lena Moreau", role: "Risk & compliance" },
    body: [
      p("As of this month, Lumina Financial Technologies Oy holds an Electronic Money Institution license, supervised by the Finnish Financial Supervisory Authority and passported across the EEA."),
      p("In practice it means customer funds are safeguarded in segregated accounts, held apart from our operating capital, and protected if anything ever happened to us. It means we can issue IBANs and hold balances in our own right rather than through a sponsor bank. And for you, day to day, it changes nothing: the same API, the same rates, the same dashboard."),
      p("The license is the unglamorous foundation under the instant settlement rail and the multi-currency accounts. It is the part of financial infrastructure you should never have to think about — which is exactly the point."),
    ],
  },
];

const client = getClient();

// Content-addressed: re-running reuses the same asset instead of duplicating.
async function coverImageFor(id) {
  const art = coverArt[id];
  if (!art) return undefined;
  return uploadImage(client, asset("articles", art.file), { alt: art.alt });
}

const docs = [
  ...categories,
  ...(await Promise.all(
    articles.map(async (a) =>
      withKeys({
        _id: a._id,
        _type: "article",
        title: a.title,
        slug: { _type: "slug", current: a.slug },
        excerpt: a.excerpt,
        artVariant: a.artVariant,
        artGrid: a.artGrid || false,
        featured: a.featured || false,
        publishedAt: a.publishedAt,
        readingTimeMinutes: a.readingTimeMinutes,
        category: { _type: "reference", _ref: a.category },
        author: a.author,
        coverImage: await coverImageFor(a._id),
        body: a.body,
      }),
    ),
  )),
];

await seed(docs);
