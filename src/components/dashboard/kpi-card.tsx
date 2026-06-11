import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
}

export function KpiCard({ icon: Icon, label, value, delta, deltaPositive }: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon size={16} className="text-primary" />
        </div>
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-display text-3xl font-bold tracking-tight mt-1">{value}</div>
      {delta && (
        <div
          className={cn(
            "text-[11px] mt-2",
            deltaPositive ? "text-emerald-400" : "text-muted-foreground",
          )}
        >
          {delta}
        </div>
      )}
    </div>
  );
}
