"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { StarRating } from "./star-rating";

interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  thumbnail: string;
  quote: string;
  rating: number;
  verified: boolean;
}

const VIDEOS: VideoTestimonial[] = [
  {
    id: "v1",
    name: "Adaeze Okafor",
    role: "Founder, Lagos Linen Co.",
    country: "Nigeria",
    thumbnail:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80",
    quote:
      "CBT replaced our broker and three middlemen. Our cost per container dropped 22%.",
    rating: 5,
    verified: true,
  },
  {
    id: "v2",
    name: "Mateo Álvarez",
    role: "Buyer, AndinaSolar SAS",
    country: "Colombia",
    thumbnail:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    quote:
      "550W panels delivered to Cartagena, on spec, on time. Inspections were forensic.",
    rating: 5,
    verified: true,
  },
  {
    id: "v3",
    name: "Sophie Laurent",
    role: "Director, Maison Maroquinerie",
    country: "France",
    thumbnail:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80",
    quote:
      "Full-grain leather, audited tannery, ethical sourcing — exactly what we needed.",
    rating: 5,
    verified: true,
  },
  {
    id: "v4",
    name: "Thabo Molefe",
    role: "Procurement Lead, Jozi Power",
    country: "South Africa",
    thumbnail:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
    quote:
      "Inverters arrived in Durban exactly as ordered. Their QC team caught a labelling error.",
    rating: 4.5,
    verified: true,
  },
];

export function VideoCarousel() {
  const [index, setIndex] = useState(0);
  const visible = 3;
  const maxIndex = Math.max(0, VIDEOS.length - visible);

  return (
    <section className="py-16">
      <div className="container">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
              Video Testimonials
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Hear it from the buyers
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="size-11 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
              disabled={index >= maxIndex}
              className="size-11 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(calc(-${index} * (100% / ${visible}) - ${index} * 1.25rem / ${visible}))` }}
          >
            {VIDEOS.map((v) => (
              <article
                key={v.id}
                className="shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={v.thumbnail}
                    alt={v.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <button
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`Play ${v.name} testimonial`}
                  >
                    <span className="size-16 rounded-full bg-primary/90 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform animate-glow-pulse">
                      <Play size={22} className="text-primary-foreground ml-1" fill="currentColor" />
                    </span>
                  </button>
                  {v.verified && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-emerald-500/90 text-white">
                      <ShieldCheck size={11} /> Verified
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <StarRating value={v.rating} />
                  <p className="mt-3 text-sm leading-relaxed">"{v.quote}"</p>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="font-display font-semibold">{v.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {v.role} · {v.country}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
