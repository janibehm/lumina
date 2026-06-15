#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const variants = ["a", "b", "c", "d", "e", "f"];

const about = pageDoc({
  slug: "about",
  title: "About",
  seoDescription: "We build the version where money moves like data — observable, instant, and exactly where the ledger says it is.",
  blocks: [
    {
      _type: "heroBlock",
      variant: "plain",
      align: "left",
      eyebrow: "About",
      heading: "Money still moves like it’s 1973.",
      lead: "Files, batches, cut-off times, and a quiet industry consensus that two business days is a law of nature. We build the version where money moves like data — observable, instant, and exactly where the ledger says it is.",
    },
    {
      _type: "cardGridBlock",
      heading: "What we believe.",
      columns: 3,
      cards: [
        { badge: "01", title: "Boring is a feature.", body: "Payment infrastructure should be the least interesting part of your week. We optimize for the absence of surprises, then for everything else." },
        { badge: "02", title: "Publish the number.", body: "Rates, margins, uptime, criteria. If we can’t put a number on a public page, we treat that as a bug in the product, not in the marketing." },
        { badge: "03", title: "The ledger is the truth.", body: "Every product is a view over one double-entry ledger. If the books and the money can disagree, the design is wrong." },
      ],
    },
    {
      _type: "timelineBlock",
      heading: "Four milestones.",
      entries: [
        { marker: "2022", title: "Founded in Helsinki", body: "Three founders from banking infrastructure and one conviction: settlement speed is a product decision." },
        { marker: "2023", title: "First charge in production", body: "A €14 pour-over at a Kallio coffee shop. It settled in 1.9 seconds. We’ve since shaved 700 milliseconds." },
        { marker: "2025", title: "€1B processed, instant payouts launch", body: "The payout rail opened to all plans, and instant cash-out became our customers’ most-shipped feature." },
        { marker: "2026", title: "EMI license, 135 currencies", body: "Licensed as an e-money institution in the EEA. Customer funds safeguarded at central-bank-eligible institutions." },
      ],
    },
    {
      _type: "teamBlock",
      heading: "The team.",
      lead: "41 people across Helsinki, Amsterdam, and remote. These are the ones who agreed to be on the website.",
      members: [
        { name: "Eeva Korhonen", role: "CEO, co-founder" },
        { name: "Akseli Virtanen", role: "CTO, co-founder" },
        { name: "Joost de Vries", role: "CPO, co-founder" },
        { name: "Salla Niemi", role: "Markets engineering" },
        { name: "Deniz Aydın", role: "Events & delivery" },
        { name: "Lena Moreau", role: "Risk & compliance" },
        { name: "Rasmus Østergaard", role: "Ledger core" },
        { name: "Clara Weiss", role: "Design" },
        { name: "Marko Tikkanen", role: "Rails & partners" },
        { name: "Ana Barros", role: "Developer experience" },
      ].map((m, i) => ({ ...m, artVariant: variants[i % variants.length] })),
    },
    {
      _type: "richTextBlock",
      width: "narrow",
      content: [
        { _type: "block", style: "normal", markDefs: [], children: [{ _type: "span", text: "Press, partnerships, or the security packet: press@lumina.dev", marks: [] }] },
        { _type: "block", style: "normal", markDefs: [], children: [{ _type: "span", text: "Lumina Financial Technologies Oy · Helsinki · EMI license FIN-2026-0114", marks: [] }] },
      ],
    },
    {
      _type: "ctaBlock",
      heading: "Work on the boring, important thing.",
      lead: "We hire engineers who think double-entry bookkeeping is beautiful. You know who you are.",
      primaryCta: { label: "Open roles", href: "/contact" },
      secondaryCta: { label: "Say hello", href: "/contact" },
    },
  ],
});

await seed([about]);
