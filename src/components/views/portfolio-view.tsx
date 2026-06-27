"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import {
  PORTFOLIO_ITEMS,
  PORTFOLIO_CATEGORIES,
  type PortfolioItem,
  type PortfolioCategory,
} from "@/lib/data";
import { useNavStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function PortfolioView() {
  const [category, setCategory] = useState<PortfolioCategory | "All">("All");
  const { navigate } = useNavStore();

  const filtered: PortfolioItem[] =
    category === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === category);

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-mesh py-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-1/4 h-48 w-48 rounded-full bg-primary/15 blur-3xl animate-blob" />
        {/* subtle profile watermark */}
        <div className="absolute top-1/2 right-4 sm:right-12 -translate-y-1/2 pointer-events-none opacity-[0.07]">
          <img
            src="/images/profile/watermark.jpg"
            alt=""
            aria-hidden="true"
            className="h-40 w-40 sm:h-56 sm:w-56 rounded-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Our Work"
            title="Featured"
            highlight="Portfolio"
            description="A curated selection of projects across web, e-commerce, design, and AI. Filter by category to explore."
          />

          {/* Filters */}
          <div className="mt-10 flex flex-wrap gap-2 justify-center">
            {(["All", ...PORTFOLIO_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  category === cat
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow-blue"
                    : "bg-card border border-border/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.button
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.2) }}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate("contact")}
                  className="group relative text-left overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm hover:shadow-card-hover transition-shadow"
                >
                  {/* Visual */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-110",
                        item.gradient
                      )}
                    />
                    <div className="absolute inset-0 bg-grid opacity-20" />
                    <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                    {/* mockup-ish content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
                      <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 transition-transform">
                        <Layers className="h-7 w-7 text-white" />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-white/80">
                        {item.category}
                      </span>
                    </div>
                    {/* hover overlay */}
                    <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-foreground px-4 py-2 text-sm font-semibold translate-y-2 group-hover:translate-y-0 transition-transform">
                        View Project
                        <ExternalLink className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
