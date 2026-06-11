import { CheckCircle2, FileCheck, MessageSquare, Truck, AlertCircle } from "lucide-react";

const ACTIVITY = [
  {
    icon: Truck,
    color: "text-primary",
    title: "Container CBT-1187 arrived",
    detail: "Port of Apapa, Lagos — clearance in progress",
    time: "2h ago",
  },
  {
    icon: FileCheck,
    color: "text-emerald-400",
    title: "QC report approved",
    detail: "Order #4421 · Quanzhou Hengtai Co., Ltd.",
    time: "5h ago",
  },
  {
    icon: MessageSquare,
    color: "text-violet-400",
    title: "New message from Wei Zhang",
    detail: "About solar panel MOQ adjustment",
    time: "Yesterday",
  },
  {
    icon: CheckCircle2,
    color: "text-emerald-400",
    title: "Order #4419 paid",
    detail: "Stripe · $24,800 USD",
    time: "Yesterday",
  },
  {
    icon: AlertCircle,
    color: "text-amber-400",
    title: "Pre-shipment inspection scheduled",
    detail: "Foshan Lianhe Co. · Jun 15",
    time: "2 days ago",
  },
];

export function RecentActivity() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2 className="font-display text-lg font-semibold mb-1">Recent activity</h2>
      <p className="text-xs text-muted-foreground mb-5">Your CBT timeline.</p>
      <ul className="space-y-4">
        {ACTIVITY.map((a, i) => {
          const Icon = a.icon;
          return (
            <li key={i} className="flex gap-3">
              <div className={`mt-0.5 ${a.color}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium leading-snug">{a.title}</div>
                <div className="text-xs text-muted-foreground truncate">
                  {a.detail}
                </div>
                <div className="text-[10px] text-muted-foreground/70 mt-0.5">
                  {a.time}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
