import {
  Footprints,
  ShoppingBag,
  Shirt,
  CookingPot,
  Sprout,
  Tractor,
  Sun,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  {
    icon: Footprints,
    title: "Leather Goods",
    items: ["Formal Shoes", "Casual Shoes", "Safety Boots", "Tote Bags", "Handbags"],
  },
  {
    icon: Shirt,
    title: "Textiles",
    items: ["Fashion Clothing", "Fitness Wear", "Linens", "Underwear", "Fabric Rolls"],
  },
  {
    icon: CookingPot,
    title: "Kitchen Appliances",
    items: ["Air Fryers", "Rice Cookers", "Blenders", "Juicers", "Smart Devices"],
  },
  {
    icon: Sprout,
    title: "Garden Equipment",
    items: ["Tools", "Irrigation", "Power Equipment", "Outdoor Furniture"],
  },
  {
    icon: Tractor,
    title: "Agricultural Machinery",
    items: ["Tractors", "Harvesters", "Seeders", "Processing Equipment"],
  },
  {
    icon: Sun,
    title: "Renewable Energy",
    items: ["Solar Panels", "UPS Systems", "Inverters", "Battery Storage", "Grid Systems"],
  },
  {
    icon: ShoppingBag,
    title: "Consumer Electronics",
    items: ["Smart Devices", "Wearables", "Audio", "Accessories"],
  },
  {
    icon: Smartphone,
    title: "Mobile & Gaming",
    items: ["Mobile Accessories", "Game Consoles", "Cables", "Chargers"],
  },
];

export function Categories() {
  return (
    <section id="categories" className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            What We Source
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Eight verticals. <span className="gradient-text">One trusted partner.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map(({ icon: Icon, title, items }) => (
            <Link
              key={title}
              href={`/services/sourcing#${title.toLowerCase().replace(/\s/g, "-")}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 hover:border-primary/40 hover:bg-white/[0.05] transition-all"
            >
              <div className="size-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3">{title}</h3>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-primary/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
