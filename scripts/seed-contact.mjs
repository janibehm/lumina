#!/usr/bin/env node
import { seed, pageDoc } from "./lib/sanity.mjs";

const contact = pageDoc({
  slug: "contact",
  title: "Contact",
  seoDescription: "One call, no deck. We’ll map your flow to the API and quote your rate on the spot.",
  blocks: [
    {
      _type: "contactBlock",
      heading: "Tell us how your money moves.",
      lead: "One call, no deck. We’ll map your flow to the API and quote your rate on the spot.",
      projectTypes: ["Marketplace", "SaaS / subscriptions", "Creator platform", "Travel", "Gaming", "Nonprofit", "Something else"],
      volumes: ["Pre-launch", "< €50k", "€50k – €250k", "€250k – €2M", "> €2M"],
      submitLabel: "Send",
      promise: "first reply within 4 business hours",
      successTitle: "Sent.",
      successBody: "A human (usually Marko or Ana) will reply from sales@lumina.dev within four business hours. Check your spam folder once, then trust us.",
      infoGroups: [
        {
          title: "Direct",
          items: [
            { label: "Sales", value: "sales@lumina.dev", href: "mailto:sales@lumina.dev" },
            { label: "Support", value: "support@lumina.dev", href: "mailto:support@lumina.dev" },
            { label: "Security", value: "security@lumina.dev", href: "mailto:security@lumina.dev" },
            { label: "Press", value: "press@lumina.dev", href: "mailto:press@lumina.dev" },
          ],
        },
        {
          title: "Offices",
          items: [
            { label: "Helsinki", value: "Lapinlahdenkatu 16, 00180" },
            { label: "Amsterdam", value: "Herengracht 124, 1015 BT" },
          ],
        },
        {
          title: "Legal",
          items: [
            { value: "Lumina Financial Technologies Oy" },
            { value: "Business ID 3387624-1 · EMI license FIN-2026-0114" },
            { value: "Supervised by the Finnish FSA" },
          ],
        },
        {
          title: "Status",
          items: [{ value: "api.lumina.dev · operational · 99.99% (90d)" }],
        },
      ],
    },
  ],
});

await seed([contact]);
