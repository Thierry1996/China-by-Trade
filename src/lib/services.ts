interface ServiceDetail {
  category: string;
  title: string;
  tagline: string;
  deliverables: { title: string; body: string }[];
  process: string[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  sourcing: {
    category: "Service · Sourcing",
    title: "Product Sourcing & Supplier Discovery",
    tagline:
      "We find the right factory for your brief — not the one paying for a banner ad. Vetted, audited, and negotiated on your behalf.",
    deliverables: [
      {
        title: "Supplier discovery",
        body: "We shortlist 5–10 manufacturers per RFQ from our 2,000+ vetted network plus targeted outreach.",
      },
      {
        title: "Verification",
        body: "Business licence checks, export history, certification audits, and reference calls.",
      },
      {
        title: "Negotiation",
        body: "Mandarin-native negotiators secure pricing, MOQs, payment terms, and IP protection.",
      },
      {
        title: "Factory audits",
        body: "On-site visits in Guangzhou, Shenzhen, Quanzhou, Yiwu, Foshan, Dongguan with photo reports.",
      },
    ],
    process: [
      "Submit a sourcing brief — product spec, target price, quantity, destination port.",
      "We shortlist factories and circulate a pre-qualification report.",
      "You pick finalists. We negotiate, sample, and sign on your behalf.",
      "We monitor production and inspect before payment is released.",
    ],
  },
  quality: {
    category: "Service · Quality",
    title: "Quality Assurance & Inspection",
    tagline:
      "Four-stage inspection programme that catches defects before they catch you. AQL-compliant, photo-documented, defensible.",
    deliverables: [
      {
        title: "Pre-production inspection",
        body: "Raw materials, components, and tooling verified against approved spec.",
      },
      {
        title: "Mid-production inspection",
        body: "Line audit when 30–50% of the run is complete to catch issues mid-flight.",
      },
      {
        title: "Final inspection",
        body: "Full AQL sampling. Cosmetic, functional, packaging, and labelling checks.",
      },
      {
        title: "Container loading",
        body: "Witness loading, verify quantities, seal the container, capture photos and the BL.",
      },
    ],
    process: [
      "Sign off on the AQL standard and inspection checklist.",
      "We schedule inspectors per stage and share reports within 24 hours.",
      "Failed inspections trigger root-cause analysis and a re-inspection.",
      "Container loading photos and seal numbers are documented for customs.",
    ],
  },
  "supply-chain": {
    category: "Service · Representation",
    title: "Supply Chain Representation",
    tagline:
      "We act as your sourcing office in China — full-time eyes, hands, and language on the ground in Guangzhou.",
    deliverables: [
      {
        title: "Dedicated sourcing office",
        body: "A named agent and back-up handling your factory portfolio full-time.",
      },
      {
        title: "Factory communication",
        body: "Daily Mandarin/English liaison — orders, samples, shipments, escalations.",
      },
      {
        title: "Vendor management",
        body: "Performance scorecards, payment terms, and consolidation across suppliers.",
      },
      {
        title: "Procurement support",
        body: "Spot buys, urgent re-orders, and consolidation of multi-supplier containers.",
      },
    ],
    process: [
      "Onboarding workshop to map your supplier portfolio and reporting needs.",
      "Weekly stand-up call plus async written updates and inspection photos.",
      "Quarterly business reviews with cost-savings, risk register, and roadmap.",
      "Annual factory tour for your team — we host you in Guangzhou.",
    ],
  },
  logistics: {
    category: "Service · Logistics",
    title: "International Logistics & Customs",
    tagline:
      "Door-to-door, port-to-port, or anywhere in between. Ocean, air, rail, courier — and the paperwork to clear it.",
    deliverables: [
      {
        title: "Ocean freight",
        body: "FCL and LCL with NVOCC partners. South China to West Africa, Europe, South America.",
      },
      {
        title: "Air freight",
        body: "Time-sensitive cargo via Cargolux, Emirates SkyCargo, China Southern.",
      },
      {
        title: "Rail freight",
        body: "China–Europe rail corridor (15–18 days) — Chongqing/Yiwu via Duisburg.",
      },
      {
        title: "Customs",
        body: "HS code classification, origin certificates, fumigation, customs broker liaison.",
      },
    ],
    process: [
      "Quote consolidates ex-works to destination port — no surprise line items.",
      "Booking, documentation, and BL drafting handled in-house.",
      "Real-time container tracking via your dashboard with milestone alerts.",
      "Destination customs broker introduction or full clearance handling.",
    ],
  },
};
