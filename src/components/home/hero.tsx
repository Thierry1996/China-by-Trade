"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-violet-500/15 rounded-full blur-[120px]" />
      </div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-medium tracking-wide">
            <Sparkles size={12} className="text-primary" />
            <span className="text-foreground/80">
              Headquartered in Guangzhou — serving 3 continents
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]">
            Source Directly From{" "}
            <span className="gradient-text">Trusted Chinese</span> Manufacturers
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            China By Trade helps businesses across{" "}
            <span className="text-foreground/90 font-medium">Africa, Europe</span> and{" "}
            <span className="text-foreground/90 font-medium">South America</span> source
            quality products, inspect factories, and manage international shipping —
            end to end.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button size="xl" asChild>
              <Link href="/consultation">
                Get Free Consultation <ArrowRight size={18} />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/services/sourcing">Start Sourcing Today</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { v: "1,200+", l: "Verified Factories" },
              { v: "47", l: "Countries Served" },
              { v: "$120M+", l: "Goods Shipped" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold gradient-text">
                  {s.v}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
