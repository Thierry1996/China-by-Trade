import Image from "next/image";
import { Star, Shield, Clock, Package } from "lucide-react";
import type { MarketplaceProduct } from "@/lib/alibaba";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({ p }: { p: MarketplaceProduct }) {
  return (
    <div className="group relative w-72 shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden hover:border-primary/40 transition-all hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,212,255,0.15)]">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={p.image}
          alt={p.title}
          fill
          sizes="288px"
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {p.hot && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-red-500/90 text-white">
              Hot
            </span>
          )}
          {p.trending && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-primary/90 text-primary-foreground">
              Trending
            </span>
          )}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-primary/80">
            {p.category}
          </p>
          <h3 className="font-display text-sm font-semibold leading-snug line-clamp-2 min-h-[2.5rem]">
            {p.title}
          </h3>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="text-lg font-bold gradient-text">
              {formatCurrency(p.pricePerUnit, p.currency)}
            </div>
            <div className="text-[10px] text-muted-foreground">per {p.unit.slice(0, -1)}</div>
          </div>
          <div className="text-right text-[10px] text-muted-foreground">
            <div className="flex items-center gap-1 justify-end">
              <Package size={10} /> MOQ {p.moq}
            </div>
            <div className="flex items-center gap-1 justify-end mt-0.5">
              <Clock size={10} /> {p.leadTimeDays}d
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-foreground/70">
            {p.supplier.verified && <Shield size={11} className="text-primary" />}
            <span className="truncate max-w-[140px]">{p.supplier.name}</span>
          </div>
          <div className="flex items-center gap-0.5 text-[11px]">
            <Star size={11} className="text-yellow-400 fill-yellow-400" />
            {p.supplier.rating}
          </div>
        </div>
      </div>
    </div>
  );
}
