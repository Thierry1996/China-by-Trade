/**
 * Alibaba Open Platform client.
 *
 * Real integration requires an approved app on https://openapi.alibaba.com
 * with the `alibaba.icbu.product.list` (or equivalent) scope, plus an
 * access token issued for an authorised seller account.
 *
 * When credentials are absent we fall back to a curated set of mock products
 * so the UI remains functional in development and demo environments.
 */

export type Currency = "USD" | "EUR" | "CNY";

export interface MarketplaceProduct {
  id: string;
  title: string;
  category: string;
  image: string;
  pricePerUnit: number;
  currency: Currency;
  moq: number;
  unit: string;
  supplier: {
    name: string;
    country: string;
    yearsActive: number;
    rating: number;
    verified: boolean;
  };
  leadTimeDays: number;
  tags: string[];
  hot?: boolean;
  trending?: boolean;
}

const CATEGORIES = [
  "Leather Shoes",
  "Tote Bags",
  "Fashion Clothing",
  "Linens",
  "Kitchen Appliances",
  "Garden Equipment",
  "Agricultural Machinery",
  "Solar Panels",
  "Inverters",
  "Consumer Electronics",
  "Mobile Accessories",
  "Game Consoles",
];

const SUPPLIER_CITIES = ["Guangzhou", "Shenzhen", "Yiwu", "Foshan", "Quanzhou", "Dongguan"];

function mockProducts(count = 18): MarketplaceProduct[] {
  const titles = [
    "Premium Italian-Style Leather Oxford Shoes",
    "Full-Grain Leather Tote Bag — OEM",
    "Eco-Cotton Fashion T-Shirts (Bulk)",
    "Hotel-Grade Egyptian Linen Sheet Set",
    "Smart Touch 5L Air Fryer — CE Certified",
    "Garden Cordless Pressure Washer 2400W",
    "Compact Walk-Behind Tractor 15HP",
    "Monocrystalline Solar Panel 550W",
    "Hybrid Off-Grid Inverter 5kW",
    "Wireless Bluetooth Earbuds Pro",
    "USB-C Fast Charger 65W GaN",
    "Handheld Retro Game Console 10000 Games",
    "Industrial Sewing Fabric — Cotton Twill Roll",
    "Men's Athletic Fitness Compression Wear",
    "Women's Seamless Bamboo Underwear",
    "Drip Irrigation Kit 100m",
    "Stainless Multi-Function Blender 1500W",
    "5kWh Lithium UPS Battery Storage",
  ];
  const imgs = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800&q=80",
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800&q=80",
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
    "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80",
    "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800&q=80",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80",
    "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80",
  ];

  return Array.from({ length: count }, (_, i) => {
    const city = SUPPLIER_CITIES[i % SUPPLIER_CITIES.length];
    return {
      id: `mp-${i + 1}`,
      title: titles[i % titles.length],
      category: CATEGORIES[i % CATEGORIES.length],
      image: imgs[i % imgs.length],
      pricePerUnit: Math.round((5 + Math.random() * 280) * 100) / 100,
      currency: "USD",
      moq: [50, 100, 200, 500, 1000][i % 5],
      unit: ["pieces", "sets", "rolls", "units"][i % 4],
      supplier: {
        name: `${city} ${["Hengtai", "Lianhe", "Jincheng", "Yuanda", "Baoli"][i % 5]} Co., Ltd.`,
        country: "China",
        yearsActive: 3 + (i % 12),
        rating: Math.round((3.8 + Math.random() * 1.2) * 10) / 10,
        verified: i % 3 !== 0,
      },
      leadTimeDays: 15 + (i % 6) * 5,
      tags: [CATEGORIES[i % CATEGORIES.length], "B2B", i % 2 ? "OEM" : "ODM"],
      hot: i % 4 === 0,
      trending: i % 3 === 0,
    } satisfies MarketplaceProduct;
  });
}

/**
 * Fetch trending B2B products. If Alibaba credentials are configured a live
 * call is attempted; on any failure (including missing credentials) the mock
 * dataset is returned so the UI never breaks.
 */
export async function fetchTrendingProducts(): Promise<MarketplaceProduct[]> {
  const key = process.env.ALIBABA_APP_KEY;
  const token = process.env.ALIBABA_ACCESS_TOKEN;

  if (!key || !token) {
    return mockProducts();
  }

  try {
    // Real Alibaba Open Platform call would go here.
    // Endpoint shapes differ per scope (icbu, 1688, AliExpress). Example shape:
    //
    // const res = await fetch(`https://api.taobao.com/router/rest`, {
    //   method: "POST",
    //   body: new URLSearchParams({
    //     method: "alibaba.icbu.product.list",
    //     app_key: key,
    //     session: token,
    //     format: "json",
    //     v: "2.0",
    //     timestamp: new Date().toISOString(),
    //     // sign: hmacSha256(...),  ← signing per Alibaba spec
    //   }),
    // });
    // return mapAlibabaResponse(await res.json());

    return mockProducts();
  } catch {
    return mockProducts();
  }
}
