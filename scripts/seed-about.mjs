#!/usr/bin/env node
import { getClient, imageByFilename, seed, pageDoc } from "./lib/sanity.mjs";

const client = getClient();

// People for the team grid. Each photo references an image asset already in
// Sanity, looked up by the filename it was uploaded with.
const teamPeople = [
  { name: "Eeva Korhonen", role: "CEO, co-founder", initials: "EK", file: "un01.jpg" },
  { name: "Akseli Virtanen", role: "CTO, co-founder", initials: "AV", file: "un02.jpg" },
  { name: "Joost de Vries", role: "CPO, co-founder", initials: "JD", file: "un03.jpg" },
  { name: "Salla Niemi", role: "Markets engineering", initials: "SN", file: "un04.jpg" },
  { name: "Bram Visser", role: "Events & delivery", initials: "BV", file: "un11.jpg" },
  { name: "Lena Moreau", role: "Risk & compliance", initials: "LM", file: "un06.jpg" },
  { name: "Rasmus Østergaard", role: "Ledger core", initials: "RO", file: "un07.jpg" },
  { name: "Clara Weiss", role: "Design", initials: "CW", file: "un08.jpg" },
  { name: "Onni Laaksonen", role: "Rails & partners", initials: "OL", file: "un13.jpg" },
  { name: "Ana Barros", role: "Developer experience", initials: "AB", file: "un10.jpg" },
];

const teamMembers = await Promise.all(
  teamPeople.map(async ({ name, role, initials, file }) => ({
    name,
    role,
    initials,
    image: await imageByFilename(client, file, { alt: `${name}, ${role}` }),
  })),
);

const about = pageDoc({
  slug: "about",
  title: "About",
  seoDescription: "We build the version where money moves like data — observable, instant, and exactly where the ledger says it is.",
  blocks: [
    // 1 · mission
    {
      _type: "missionBlock",
      paragraphs: [
        {
          parts: [
            { text: "Money still moves like it’s 1973. Files, batches, cut-off times, and a quiet industry consensus that " },
            { text: "two business days", dim: true },
            { text: " is a law of nature." },
          ],
        },
        {
          parts: [
            { text: "We build the version where money moves like data — " },
            { text: "observable, instant, and exactly where the ledger says it is.", dim: true },
          ],
        },
      ],
    },

    // 2 · principles
    {
      _type: "principlesBlock",
      items: [
        { no: "01", title: "Boring is a feature.", body: "Payment infrastructure should be the least interesting part of your week. We optimize for the absence of surprises, then for everything else." },
        { no: "02", title: "Publish the number.", body: "Rates, margins, uptime, criteria. If we can’t put a number on a public page, we treat that as a bug in the product, not in the marketing." },
        { no: "03", title: "The ledger is the truth.", body: "Every product is a view over one double-entry ledger. If the books and the money can disagree, the design is wrong." },
      ],
    },

    // 3 · timeline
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

    // 4 · team
    {
      _type: "teamBlock",
      heading: "The team.",
      lead: "41 people across Helsinki, Amsterdam, and remote. These are the ones who agreed to be on the website.",
      members: teamMembers,
    },

    // 5 · press
    {
      _type: "pressBlock",
      prefix: "Press, partnerships, or the security packet:",
      linkLabel: "press@lumina.dev",
      linkHref: "/contact",
      legal: "Lumina Financial Technologies Oy · Helsinki · EMI license FIN-2026-0114",
    },

    // 6 · CTA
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
