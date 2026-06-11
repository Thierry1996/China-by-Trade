interface LegalDoc {
  title: string;
  summary: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    summary:
      "How China By Trade collects, uses, and protects personal data of buyers and visitors.",
    updated: "2026-01-15",
    sections: [
      {
        heading: "1. Who we are",
        paragraphs: [
          "China By Trade (\"CBT\", \"we\", \"us\") is a foreign-owned company headquartered at Tianhe District, Guangzhou, Guangdong, China. We act as a data controller for the personal information processed via chinabytrade.com and our client portal.",
        ],
      },
      {
        heading: "2. Data we collect",
        paragraphs: [
          "Identification data — name, company, country, email, phone (including WhatsApp) — submitted through consultation forms, contact forms, and account registration.",
          "Sourcing data — product specifications, target quantities, budgets, and shipping ports you share with us to scope a sourcing engagement.",
          "Technical data — IP address, browser type, device identifiers, and analytics events from Google Analytics and PostHog.",
        ],
      },
      {
        heading: "3. How we use it",
        paragraphs: [
          "To respond to enquiries, scope sourcing projects, manage active engagements, send transactional emails, and improve our services.",
          "To send marketing communications where you have opted in. You may opt out at any time via the unsubscribe link.",
        ],
      },
      {
        heading: "4. Legal basis",
        paragraphs: [
          "For EU/UK visitors: consent (marketing), contract performance (sourcing engagements), and legitimate interest (security, fraud prevention).",
        ],
      },
      {
        heading: "5. Your rights",
        paragraphs: [
          "You may request access, correction, deletion, or portability of your data. EU/UK residents may lodge a complaint with their supervisory authority. African and South American residents are protected under POPIA, LGPD, and equivalent regional frameworks where applicable.",
        ],
      },
      {
        heading: "6. Retention",
        paragraphs: [
          "We retain identification data for the duration of the client relationship plus 24 months. Tax and financial records are retained as required by Chinese law.",
        ],
      },
      {
        heading: "7. International transfers",
        paragraphs: [
          "Data may be transferred between our HQ in China and our processors in the EU and US. Standard contractual clauses apply where required.",
        ],
      },
      {
        heading: "8. Contact",
        paragraphs: [
          "Privacy queries: privacy@chinabytrade.com.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    summary:
      "The contractual terms governing use of the CBT website, client portal, and sourcing services.",
    updated: "2026-01-15",
    sections: [
      {
        heading: "1. Acceptance",
        paragraphs: [
          "By using chinabytrade.com or signing a sourcing engagement letter, you accept these terms.",
        ],
      },
      {
        heading: "2. Services",
        paragraphs: [
          "CBT provides sourcing, supplier verification, factory audit, quality inspection, and logistics coordination services. Specific scope, deliverables, and fees are governed by a separate engagement letter.",
        ],
      },
      {
        heading: "3. Fees & payment",
        paragraphs: [
          "Retainer plans are billed monthly in advance via Stripe. One-off project fees are quoted per engagement. All amounts are exclusive of VAT and applicable duties.",
        ],
      },
      {
        heading: "4. Liability",
        paragraphs: [
          "CBT acts as a sourcing agent. Title to goods passes between manufacturer and buyer directly. Our liability is capped at fees paid in the preceding 12 months.",
        ],
      },
      {
        heading: "5. Governing law",
        paragraphs: [
          "These terms are governed by the laws of Hong Kong SAR. Disputes are resolved by HKIAC arbitration.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    summary: "How we use cookies and similar technologies.",
    updated: "2026-01-15",
    sections: [
      {
        heading: "1. What are cookies",
        paragraphs: [
          "Cookies are small files stored on your device that help us deliver, secure, and improve our services.",
        ],
      },
      {
        heading: "2. Categories",
        paragraphs: [
          "Strictly necessary — session, authentication, CSRF.",
          "Analytics — Google Analytics, PostHog (anonymised).",
          "Marketing — only where explicit consent is given.",
        ],
      },
      {
        heading: "3. Control",
        paragraphs: [
          "Manage preferences via the cookie banner. Browser-level controls also apply.",
        ],
      },
    ],
  },
  gdpr: {
    title: "GDPR Statement",
    summary: "Our commitment to the EU General Data Protection Regulation.",
    updated: "2026-01-15",
    sections: [
      {
        heading: "1. Lawful processing",
        paragraphs: [
          "We process personal data of EU/EEA visitors only on lawful bases: consent, contract performance, legal obligation, or legitimate interest.",
        ],
      },
      {
        heading: "2. Data subject rights",
        paragraphs: [
          "Access, rectification, erasure, restriction, portability, objection, and rights related to automated decision-making. Submit requests to privacy@chinabytrade.com.",
        ],
      },
      {
        heading: "3. Data Protection Officer",
        paragraphs: [
          "Acting DPO: dpo@chinabytrade.com.",
        ],
      },
    ],
  },
};
