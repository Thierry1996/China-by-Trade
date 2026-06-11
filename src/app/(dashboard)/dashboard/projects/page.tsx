import { Plus, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Projects" };

const PROJECTS = [
  {
    name: "Hotel-grade linen sourcing — 5,000 sets",
    category: "Textiles",
    status: "In Production",
    statusColor: "bg-amber-500/20 text-amber-300",
    factory: "Yiwu Baoli Textiles Co.",
    eta: "Aug 12, 2026",
  },
  {
    name: "Air fryers OEM — 2,000 units",
    category: "Kitchen",
    status: "Sourcing",
    statusColor: "bg-primary/20 text-primary",
    factory: "Foshan Lianhe Co.",
    eta: "Sep 02, 2026",
  },
  {
    name: "Solar inverters — 500 units",
    category: "Energy",
    status: "Shipping",
    statusColor: "bg-violet-500/20 text-violet-300",
    factory: "Guangzhou Jincheng Solar Co.",
    eta: "Jul 28, 2026",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Projects</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Active sourcing operations across your portfolio.
          </p>
        </div>
        <Button>
          <Plus size={16} /> New project
        </Button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-4 font-medium">Project</th>
              <th className="text-left px-6 py-4 font-medium">Category</th>
              <th className="text-left px-6 py-4 font-medium">Factory</th>
              <th className="text-left px-6 py-4 font-medium">Status</th>
              <th className="text-left px-6 py-4 font-medium">ETA</th>
            </tr>
          </thead>
          <tbody>
            {PROJECTS.map((p) => (
              <tr key={p.name} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-6 py-4 flex items-center gap-3 font-medium">
                  <Briefcase size={14} className="text-primary" />
                  {p.name}
                </td>
                <td className="px-6 py-4 text-muted-foreground">{p.category}</td>
                <td className="px-6 py-4 text-muted-foreground">{p.factory}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${p.statusColor}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{p.eta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
