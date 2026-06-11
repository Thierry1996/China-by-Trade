"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-background/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 h-16">
        <div className="relative max-w-md w-full hidden sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search products, suppliers, orders…"
            className="pl-9 h-10"
          />
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            className="relative size-10 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/10 transition-colors flex items-center justify-center"
            aria-label="Notifications"
          >
            <Bell size={16} />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary animate-pulse" />
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-white/10">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium">Jane Doe</div>
              <div className="text-xs text-muted-foreground">Buyer · Nigeria</div>
            </div>
            <div className="size-10 rounded-full bg-gradient-to-br from-primary to-neon-violet flex items-center justify-center font-display font-bold text-sm">
              JD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
