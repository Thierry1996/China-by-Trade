import { Search, UserPlus, Phone, Mail, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Client CRM" };

const CLIENTS = [
  {
    name: "Adaeze Okafor",
    company: "Lagos Linen Co.",
    country: "Nigeria",
    phone: "+234 801 234 5678",
    whatsapp: "+234 801 234 5678",
    email: "adaeze@lagoslinen.ng",
    status: "Active",
    statusColor: "bg-emerald-500/20 text-emerald-300",
    projects: 3,
    tags: ["textiles", "hospitality"],
  },
  {
    name: "Carlos Mendoza",
    company: "Mendoza Imports",
    country: "Mexico",
    phone: "+52 155 5000 000",
    whatsapp: "+52 155 5000 000",
    email: "carlos@mendozaimports.mx",
    status: "Qualified",
    statusColor: "bg-primary/20 text-primary",
    projects: 1,
    tags: ["kitchen"],
  },
  {
    name: "Sophie Laurent",
    company: "Maison Maroquinerie",
    country: "France",
    phone: "+33 6 12 34 56 78",
    whatsapp: "+33 6 12 34 56 78",
    email: "sophie@maison.fr",
    status: "Active",
    statusColor: "bg-emerald-500/20 text-emerald-300",
    projects: 2,
    tags: ["leather", "luxury"],
  },
  {
    name: "Thabo Molefe",
    company: "Jozi Power",
    country: "South Africa",
    phone: "+27 11 555 0000",
    whatsapp: "+27 11 555 0000",
    email: "thabo@jozipower.co.za",
    status: "Proposal",
    statusColor: "bg-amber-500/20 text-amber-300",
    projects: 1,
    tags: ["energy", "inverters"],
  },
];

export default function CRMPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Client CRM</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Database of buyers, prospects, and partners.
          </p>
        </div>
        <Button>
          <UserPlus size={16} /> Add client
        </Button>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[240px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input placeholder="Search clients, companies, countries…" className="pl-9" />
        </div>
        <Button variant="outline">Export CSV</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {CLIENTS.map((c) => (
          <div
            key={c.email}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold">{c.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {c.company} · {c.country}
                </p>
              </div>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${c.statusColor}`}
              >
                {c.status}
              </span>
            </div>

            <div className="space-y-2 text-xs text-foreground/80">
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-primary" /> {c.phone}
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle size={12} className="text-emerald-400" /> {c.whatsapp}
              </div>
              <div className="flex items-center gap-2">
                <Mail size={12} className="text-primary" /> {c.email}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 bg-white/5"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {c.projects} project{c.projects !== 1 && "s"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
