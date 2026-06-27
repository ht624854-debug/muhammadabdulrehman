"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Star,
  ShieldCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Plus,
  Minus,
  Mail,
} from "lucide-react";
import { useNavStore } from "@/lib/store";
import { getServiceBySlug, getRelatedServices, getCategoryMeta } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/constants";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function ServiceDetailsView() {
  const { selectedServiceSlug, navigate } = useNavStore();
  const service = getServiceBySlug(selectedServiceSlug);
  const [activeSlide, setActiveSlide] = useState(0);

  if (!service) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-muted-foreground">Service not found.</p>
        <Button
          onClick={() => navigate("services")}
          className="mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
        >
          Back to Services
        </Button>
      </div>
    );
  }

  const Icon = service.icon;
  const related = getRelatedServices(service.slug, 4);
  const categoryMeta = getCategoryMeta(service.category);
  const gallery = service.galleryImages; // 4 images

  const whatsappMsg = `Hello Abdulrehman! I'm interested in your "${service.name}" service. Can you share more details and a custom quote?`;

  return (
    <div className="flex flex-col">
      {/* Service Banner */}
      <section className="relative overflow-hidden bg-mesh pt-4 pb-12 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-10 right-1/4 h-56 w-56 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          {/* Breadcrumb */}
          <button
            onClick={() => navigate("services")}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </button>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Gallery — 4 real images */}
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-glow-blue">
                {/* gradient fallback */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br",
                    service.gradient
                  )}
                />
                {/* active image */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide}
                    src={gallery[activeSlide]}
                    alt={`${service.name} — image ${activeSlide + 1}`}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>
                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-white/20 blur-3xl" />

                {/* slide indicator */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/95 text-foreground hover:bg-white/95 backdrop-blur-sm border-0 text-[11px] font-semibold shadow-md">
                    {activeSlide + 1} / {gallery.length}
                  </Badge>
                </div>

                {/* nav arrows */}
                <button
                  onClick={() => setActiveSlide((a) => (a - 1 + gallery.length) % gallery.length)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-white/90 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5 text-foreground" />
                </button>
                <button
                  onClick={() => setActiveSlide((a) => (a + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-white/90 transition-colors"
                >
                  <ChevronRight className="h-5 w-5 text-foreground" />
                </button>
              </div>

              {/* thumbnails — all 4 real images */}
              <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={cn(
                      "relative aspect-square rounded-xl overflow-hidden border-2 transition-all",
                      activeSlide === i
                        ? "border-primary scale-[1.03] shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br",
                        service.gradient
                      )}
                    />
                    <img
                      src={img}
                      alt={`${service.name} thumbnail ${i + 1}`}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 flex-wrap mb-4">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-0">
                  {service.category}
                </Badge>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">
                    (4.9 · 120+ reviews)
                  </span>
                </div>
              </div>

              {/* Service icon + name */}
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={cn(
                    "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-md shrink-0",
                    service.gradient
                  )}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-semibold text-primary">
                  {service.tagline}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
              >
                {service.name}
              </motion.h1>

              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {service.detailedDescription}
              </p>

              {/* Custom pricing note */}
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-foreground">Custom Pricing</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our pricing depends on your business requirements, project complexity,
                  features, and goals. Get a personalized quote on WhatsApp.
                </p>
              </div>

              {/* Features */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  What&apos;s Included
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-center gap-2.5"
                    >
                      <span className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="h-3.5 w-3.5 text-primary" />
                      </span>
                      <span className="text-sm font-medium text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* WhatsApp Inquiry section */}
              <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-1">
                  Get a Custom Quote
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Discuss your project requirements and get a personalized quote.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-12"
                  >
                    <a
                      href={buildWhatsAppLink(whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      WhatsApp Inquiry
                    </a>
                  </Button>
                  <Button
                    onClick={() => navigate("contact")}
                    size="lg"
                    variant="outline"
                    className="flex-1 border-primary/30 hover:bg-primary/5 hover:border-primary/50 h-12"
                  >
                    <Mail className="h-5 w-5 mr-2" />
                    Request Quote
                  </Button>
                </div>
              </div>

              {/* mini trust */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-primary" /> 2-5 day delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" /> Quality assured
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-primary" /> Unlimited revisions
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits + Features split */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Benefits */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Benefits for Your Business
              </h3>
              <p className="text-muted-foreground mb-6">
                Why this service matters and how it helps your business grow.
              </p>
              <div className="space-y-3">
                {service.benefits.map((benefit, i) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4"
                  >
                    <span
                      className={cn(
                        "h-8 w-8 rounded-lg bg-gradient-to-br flex items-center justify-center shrink-0",
                        service.gradient
                      )}
                    >
                      <Check className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-sm font-medium text-foreground pt-1">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Frequently Asked Questions
              </h3>
              <p className="text-muted-foreground mb-6">
                Common questions about this service.
              </p>
              <Accordion type="single" collapsible className="space-y-3">
                {service.faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="rounded-xl border border-border/60 bg-card px-4 data-[state=open]:shadow-sm"
                  >
                    <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline py-4">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Category banner */}
      {categoryMeta && (
        <section className="pb-8 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-border/60 bg-secondary/30 p-5">
              <div
                className={cn(
                  "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0 shadow-md",
                  categoryMeta.gradient
                )}
              >
                <categoryMeta.icon className="h-6 w-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-foreground">
                  Part of {categoryMeta.name}
                </h4>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {categoryMeta.description}
                </p>
              </div>
              <Button
                onClick={() => navigate("services")}
                variant="outline"
                size="sm"
                className="shrink-0 border-primary/30 hover:bg-primary/5"
              >
                View Category
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Keep Exploring"
            title="Related"
            highlight="Services"
            description="You might also be interested in these services."
            align="left"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
