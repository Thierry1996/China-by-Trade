import { Package, Truck, FileSearch, TrendingUp } from "lucide-react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { OrdersChart } from "@/components/dashboard/orders-chart";
import { ShipmentsBreakdown } from "@/components/dashboard/shipments-breakdown";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { MarketplaceCarousel } from "@/components/marketplace/marketplace-carousel";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Good morning, Jane.
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here's what's moving across your projects today.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={Package}
          label="Active orders"
          value="14"
          delta="+3 this week"
          deltaPositive
        />
        <KpiCard
          icon={Truck}
          label="Containers in transit"
          value="6"
          delta="2 arriving in 7d"
        />
        <KpiCard
          icon={FileSearch}
          label="Open RFQs"
          value="9"
          delta="+2 awaiting reply"
          deltaPositive
        />
        <KpiCard
          icon={TrendingUp}
          label="Spend (YTD)"
          value="$487K"
          delta="+18% vs LY"
          deltaPositive
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg font-semibold">Orders & spend</h2>
              <p className="text-xs text-muted-foreground">Last 12 months</p>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-primary">
              Live
            </span>
          </div>
          <OrdersChart />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-6">
            <h2 className="font-display text-lg font-semibold">Shipment mix</h2>
            <p className="text-xs text-muted-foreground">By freight mode this quarter</p>
          </div>
          <ShipmentsBreakdown />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <RecentActivity />
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="font-display text-lg font-semibold mb-1">
            Marketplace picks for you
          </h2>
          <p className="text-xs text-muted-foreground mb-4">
            Hot items in your saved categories.
          </p>
          <div className="-mx-6 -mb-6">
            <MarketplaceCarousel compact />
          </div>
        </div>
      </div>
    </div>
  );
}
