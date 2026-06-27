"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/data";
import { useNavStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const { navigate } = useNavStore();
  const Icon = service.icon;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -8 }}
      onClick={() => navigate("service-details", { serviceSlug: service.slug })}
      className="group relative flex flex-col text-left w-full overflow-hidden rounded-2xl bg-card border border-border/70 shadow-sm hover:shadow-card-hover transition-shadow duration-300"
    >
      {/* Premium Thumbnail with zoom effect */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* gradient fallback */}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            service.gradient
          )}
        />
        {/* thumbnail image with zoom on hover */}
        <img
          src={service.thumbnail}
          alt={service.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* modern overlay gradient for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* premium glow on hover */}
        <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-white/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Category badge - top left */}
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-white/95 text-foreground hover:bg-white/95 backdrop-blur-sm border-0 text-[10px] sm:text-[11px] font-semibold shadow-md">
            {service.category}
          </Badge>
        </div>

        {/* Icon badge - bottom left over image */}
        <div className="absolute bottom-3 left-3 z-10">
          <div
            className={cn(
              "h-11 w-11 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 ring-2 ring-white/80",
              service.gradient
            )}
          >
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* Tagline over image - bottom right */}
        <div className="absolute bottom-3 right-3 z-10 max-w-[60%]">
          <span className="text-[10px] sm:text-[11px] font-semibold text-white/90 drop-shadow-lg line-clamp-1">
            {service.tagline}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
          {service.name}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
          {service.shortDescription}
        </p>

        {/* mini features */}
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {service.features.slice(0, 3).map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-muted-foreground"
            >
              <span className="h-1 w-1 rounded-full bg-primary" />
              {f}
            </span>
          ))}
        </div>

        {/* Footer - no prices, custom quote CTA */}
        <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Custom Quote
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
            View Details
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
