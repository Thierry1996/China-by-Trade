"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  max?: number;
  size?: number;
  interactive?: boolean;
  onChange?: (v: number) => void;
  className?: string;
}

export function StarRating({
  value,
  max = 5,
  size = 16,
  interactive = false,
  onChange,
  className,
}: StarRatingProps) {
  const [hover, setHover] = useState<number | null>(null);
  const display = hover ?? value;

  return (
    <div
      className={cn("inline-flex items-center gap-1", className)}
      role={interactive ? "radiogroup" : "img"}
      aria-label={`${value} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(display);
        const half = !filled && i < display;
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onMouseEnter={() => interactive && setHover(i + 1)}
            onMouseLeave={() => interactive && setHover(null)}
            onClick={() => interactive && onChange?.(i + 1)}
            className={cn(
              "transition-transform",
              interactive && "hover:scale-125 cursor-pointer",
            )}
            aria-label={`${i + 1} star${i ? "s" : ""}`}
          >
            <Star
              size={size}
              className={cn(
                "transition-colors",
                filled || half
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-foreground/20",
              )}
            />
          </button>
        );
      })}
      <span className="ml-1 text-xs font-semibold text-foreground/70">
        {value.toFixed(1)}
      </span>
    </div>
  );
}
