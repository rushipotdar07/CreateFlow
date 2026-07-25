module.exports = {
  hero: {
    kicker: "Pricing",
    heading: "Priced by warehouses, not by how many SKUs you're afraid to count",
    sub: "Every plan includes unlimited SKUs and unlimited stock syncs. You only move up a tier for more warehouse locations or more connected channels.",
  },
  tiers: [
    {
      name: "Starter",
      price: "₹2,499",
      period: "/month",
      description: "For a single warehouse selling on one or two channels.",
      features: ["1 warehouse location", "Up to 2 connected channels", "Unlimited SKUs", "Low-stock email alerts", "1 carrier integration"],
      cta: { label: "Start free trial", href: "contact.html" },
      highlight: false,
    },
    {
      name: "Growth",
      price: "₹6,499",
      period: "/month",
      description: "For brands running multiple warehouses or selling everywhere at once.",
      features: ["Up to 5 warehouse locations", "Unlimited connected channels", "Unlimited SKUs", "Reorder planning & purchase orders", "Unlimited carrier integrations", "Channel-level stock allocation"],
      cta: { label: "Start free trial", href: "contact.html" },
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For larger operations that need SLAs and dedicated support.",
      features: ["Unlimited warehouse locations", "Dedicated onboarding", "Priority phone support", "Custom API access", "Custom reporting"],
      cta: { label: "Talk to sales", href: "contact.html" },
      highlight: false,
    },
  ],
  faq: [
    {
      q: "Does CrateFlow work with offline retail, or only online channels?",
      a: "Both. You can connect an in-store POS alongside your online storefronts and marketplaces, and stock stays synced across all of them.",
    },
    {
      q: "What happens if I add a warehouse mid-billing-cycle?",
      a: "We'll prorate the difference for the rest of your current cycle — you're never charged the full new tier immediately.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes, plans are billed monthly with no lock-in contract. You can cancel from your account settings at any time.",
    },
    {
      q: "Do you offer a discount for annual billing?",
      a: "Yes, paying annually saves two months compared to monthly billing on the Starter and Growth plans.",
    },
    {
      q: "Which carriers do you integrate with?",
      a: "Delhivery and Shiprocket out of the box, with more Indian carrier integrations added regularly — Enterprise plans can request custom carrier connections.",
    },
  ],
};
