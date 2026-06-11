"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Store,
  Briefcase,
  Package,
  Factory,
  Truck,
  ClipboardCheck,
  Receipt,
  MessageSquare,
  CalendarClock,
  BarChart3,
  Users,
  UserCircle,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

const NAV = [
  {
    section: "Workspace",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/marketplace", label: "Marketplace", icon: Store },
      { href: "/dashboard/projects", label: "Projects", icon: Briefcase },
      { href: "/dashboard/orders", label: "Orders", icon: Package },
      { href: "/dashboard/suppliers", label: "Suppliers", icon: Factory },
      { href: "/dashboard/shipments", label: "Shipments", icon: Truck },
      { href: "/dashboard/quality", label: "Quality Reports", icon: ClipboardCheck },
      { href: "/dashboard/invoices", label: "Invoices", icon: Receipt },
    ],
  },
  {
    section: "Activity",
    items: [
      { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
      { href: "/dashboard/consultations", label: "Consultations", icon: CalendarClock },
      { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/dashboard/crm", label: "CRM", icon: Users },
    ],
  },
  {
    section: "Account",
    items: [
      { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
      { href: "/dashboard/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-white/10 bg-background/80 backdrop-blur-xl z-40">
      <div className="px-6 py-5 border-b border-white/10">
        <Logo size="md" />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {NAV.map((section) => (
          <div key={section.section}>
            <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {section.section}
            </div>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                        active
                          ? "bg-primary/15 text-primary border border-primary/20"
                          : "text-foreground/70 hover:text-foreground hover:bg-white/5",
                      )}
                    >
                      <Icon size={16} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-white/5 transition-colors">
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
