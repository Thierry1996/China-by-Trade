export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  cover: string;
  author: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "sourcing-leather-footwear-from-quanzhou",
    title: "Sourcing Leather Footwear From Quanzhou: The Honest Playbook",
    excerpt:
      "Quanzhou makes more shoes than most countries. Here's how to pick the right factory, vet the leather, and negotiate without getting burned.",
    body: "Quanzhou's Jinjiang district is the global capital of footwear OEM...",
    category: "Sourcing",
    cover:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80",
    author: "Wei Zhang",
    publishedAt: "2026-05-12",
    readTime: 9,
    tags: ["leather", "footwear", "Quanzhou", "OEM"],
  },
  {
    slug: "solar-panel-mocs-africa",
    title: "Why MOQs for Solar Panels Just Halved in West Africa",
    excerpt:
      "Container consolidation and a maturing supplier base have pushed solar MOQs down. What that means for your import strategy.",
    body: "...",
    category: "Energy",
    cover:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80",
    author: "Amara Diallo",
    publishedAt: "2026-05-04",
    readTime: 7,
    tags: ["solar", "Africa", "MOQ"],
  },
  {
    slug: "ocean-freight-2026",
    title: "Ocean Freight 2026: Rates, Routes, and Red Flags",
    excerpt:
      "Spot rates from South China to West Africa, Latin America, and Northern Europe — plus the carriers we'd avoid this quarter.",
    body: "...",
    category: "Logistics",
    cover:
      "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=1600&q=80",
    author: "Henrik Larsen",
    publishedAt: "2026-04-22",
    readTime: 11,
    tags: ["freight", "logistics", "ocean"],
  },
  {
    slug: "qc-inspection-checklist",
    title: "The 47-Point QC Inspection Checklist We Use on Every Shipment",
    excerpt:
      "From sample approval to container loading — exactly what our inspectors check, and why each item is on the list.",
    body: "...",
    category: "Quality",
    cover:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1600&q=80",
    author: "Mei Lin",
    publishedAt: "2026-04-11",
    readTime: 14,
    tags: ["QC", "inspection", "operations"],
  },
  {
    slug: "alibaba-vs-direct",
    title: "Alibaba vs. Going Direct: When Each Actually Wins",
    excerpt:
      "The platform makes sense for some buyers. For others it's the worst-of-both-worlds. Our framework for choosing.",
    body: "...",
    category: "Strategy",
    cover:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&q=80",
    author: "Wei Zhang",
    publishedAt: "2026-03-30",
    readTime: 6,
    tags: ["Alibaba", "strategy"],
  },
  {
    slug: "agri-machinery-tractors",
    title: "Importing Compact Tractors Into South America: A Field Report",
    excerpt:
      "We followed two containers from a Henan factory to a Paraguayan dealer. Lessons in customs, parts, and warranty.",
    body: "...",
    category: "Agriculture",
    cover:
      "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=1600&q=80",
    author: "Lucia Fernández",
    publishedAt: "2026-03-18",
    readTime: 10,
    tags: ["agriculture", "tractors", "South America"],
  },
  {
    slug: "textile-trends-europe",
    title: "Textile Trends Hitting Europe From China This Season",
    excerpt:
      "Bamboo blends, regenerative cotton, and the fitness-wear segment that's quietly exploding.",
    body: "...",
    category: "Textiles",
    cover:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80",
    author: "Mei Lin",
    publishedAt: "2026-03-05",
    readTime: 5,
    tags: ["textiles", "trends", "Europe"],
  },
];

export function findPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
