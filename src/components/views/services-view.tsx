"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MessageCircle, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { SERVICES, CATEGORIES, type ServiceCategory } from "@/lib/data";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function ServicesView() {
  const [category, setCategory] = useState<ServiceCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return SERVICES.filter((s) => {
      const matchCat = category === "All" || s.category === category;
      const q = query.toLowerCase().trim();
      const matchQuery =
        q === "" ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-mesh py-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/4 h-48 w-48 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Our Services"
            title="Explore Our"
            highlight="Digital Services"
            description="A complete marketplace of premium digital services for Pakistani businesses. Browse 50+ services across 8 categories."
          />

          {/* Search bar */}
          <div className="mt-10 max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 50+ services..."
              className="pl-11 h-12 rounded-xl bg-card border-border/70 text-base"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
              {filtered.length} found
            </span>
          </div>

          {/* Category pills with icons */}
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setCategory("All")}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                category === "All"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow-blue"
                  : "bg-card border border-border/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              All Services
            </button>
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = category === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setCategory(cat.name)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all",
                    active
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow-blue"
                      : "bg-card border border-border/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category description banner when a category is selected */}
      <section className="bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {category !== "All" && (
              <motion.div
                key={category}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                {(() => {
                  const cat = CATEGORIES.find((c) => c.name === category);
                  if (!cat) return null;
                  const Icon = cat.icon;
                  return (
                    <div className="mt-6 flex items-center gap-4 rounded-2xl border border-border/60 bg-secondary/30 p-5">
                      <div
                        className={cn(
                          "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0 shadow-md",
                          cat.gradient
                        )}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-foreground">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Grid */}
      <section className="py-8 sm:py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((service, i) => (
                  <ServiceCard key={service.slug} service={service} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                No services found. Try a different search.
              </p>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-16 rounded-3xl bg-gradient-to-br from-secondary/60 to-secondary/30 border border-border/60 p-8 sm:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
              Can&apos;t find what you need?
            </h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              We offer custom solutions tailored to your specific requirements.
              Let&apos;s discuss your project on WhatsApp and get a custom quote.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-12 px-7"
              >
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  WhatsApp Consultation
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary/30 hover:bg-primary/5 h-12 px-7"
              >
                <a
                  href={buildWhatsAppLink(
                    "Hello Abdulrehman! I'd like to discuss my project requirements and get a custom quote."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discuss Your Project
                  <ArrowRight className="h-5 w-5 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
