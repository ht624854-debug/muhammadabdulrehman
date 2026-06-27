"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  ArrowRight,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Hero } from "@/components/sections/hero";
import { RegistrationBatch } from "@/components/sections/registration-batch";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { LiveStats } from "@/components/site/live-stats";
import {
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_FEATURES,
  INDUSTRIES,
  GENERAL_FAQS,
  MARQUEE_ITEMS,
} from "@/lib/data";
import { useNavStore } from "@/lib/store";
import {
  buildWhatsAppLink,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeView() {
  const { navigate } = useNavStore();
  const featuredServices = SERVICES.filter((s) => s.featured).slice(0, 6);

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Registration Section — appears AFTER the Hero */}
      <RegistrationBatch />

      {/* Live Statistics */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Live Statistics"
            title="Trusted by"
            highlight="Hundreds Worldwide"
            description="Real numbers from real work — students trained, projects delivered, and clients satisfied."
          />
          <div className="mt-12">
            <LiveStats />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="What We Offer"
            title="Featured"
            highlight="Services"
            description="Handpicked premium services designed to elevate your brand and grow your business online."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button
              onClick={() => navigate("services")}
              size="lg"
              variant="outline"
              className="border-primary/30 hover:bg-primary/5 hover:border-primary/50 h-12 px-7"
            >
              View All Services
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <IndustriesSection />
      <Testimonials />
      <FaqSection />
      <ContactCTA />
      <CTASection />
      <Marquee />
    </div>
  );
}

function Marquee() {
  return (
    <div className="relative border-y border-border/60 py-4 overflow-hidden bg-background">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...Array(2)].map((_, dup) => (
          <div key={dup} className="flex gap-8 items-center shrink-0">
            {MARQUEE_ITEMS.map((label) => (
              <span
                key={label + dup}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function IndustriesSection() {
  return (
    <section className="py-16 sm:py-20 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Solutions for"
          highlight="Every Industry"
          description="From e-commerce and restaurants to startups and real estate — we serve businesses across Pakistan and beyond."
        />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06 }}
                className="group rounded-2xl border border-border/70 bg-card p-5 hover:shadow-card-hover transition-shadow"
              >
                <div className={cn("h-11 w-11 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-md mb-3 group-hover:scale-110 transition-transform", ind.gradient)}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{ind.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{ind.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <SectionHeading
          eyebrow="FAQs"
          title="Frequently Asked"
          highlight="Questions"
          description="Quick answers to the most common questions about our services and process."
        />
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {GENERAL_FAQS.map((faq, i) => (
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
    </section>
  );
}

function ContactCTA() {
  const { navigate } = useNavStore();
  return (
    <section className="py-16 sm:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl border border-border/60 bg-card p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
            Have a Project in Mind?
          </h3>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Get a custom quote on WhatsApp. Every project is unique — pricing
            depends on your business requirements, complexity, and goals.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-12 px-7"
            >
              <a href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-2" />
                WhatsApp Consultation
              </a>
            </Button>
            <Button
              onClick={() => navigate("contact")}
              size="lg"
              variant="outline"
              className="border-primary/30 hover:bg-primary/5 h-12 px-7"
            >
              Contact Form
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built for"
          highlight="Your Success"
          description="We combine creativity, technology, and dedication to deliver results that exceed expectations."
        />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group relative rounded-2xl bg-card border border-border/70 p-6 hover:shadow-card-hover transition-shadow overflow-hidden"
              >
                <div
                  className={cn(
                    "absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br opacity-10 blur-2xl group-hover:opacity-20 transition-opacity",
                    feature.gradient
                  )}
                />
                <div
                  className={cn(
                    "relative h-14 w-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300",
                    feature.gradient
                  )}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const next = useCallback(
    () => setActive((a) => (a + 1) % count),
    [count]
  );
  const prev = () => setActive((a) => (a - 1 + count) % count);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  const testimonial = TESTIMONIALS[active];

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients"
          highlight="Say About Us"
          description="Real feedback from real clients who trusted us with their digital projects."
        />

        <div
          className="mt-12 max-w-4xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl glass p-8 sm:p-12 shadow-glow-blue"
          >
            <Quote className="absolute top-6 right-6 h-16 w-16 text-primary/10" />
            <div className="flex items-center gap-1 mb-5">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <p className="text-lg sm:text-xl text-foreground leading-relaxed font-medium mb-8">
              &ldquo;{testimonial.text}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "h-12 w-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm shadow-md",
                  testimonial.color
                )}
              >
                {testimonial.initials}
              </div>
              <div>
                <div className="font-bold text-foreground">
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.role} · {testimonial.location}
                </div>
              </div>
            </div>

            {/* controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === active
                        ? "w-8 bg-primary"
                        : "w-2 bg-primary/25 hover:bg-primary/50"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="h-9 w-9 rounded-lg border border-border hover:bg-primary/10 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="h-9 w-9 rounded-lg border border-border hover:bg-primary/10 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { navigate } = useNavStore();
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 px-6 py-14 sm:px-12 sm:py-20 text-center shadow-glow-blue">
          {/* decorative */}
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-white/10 blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />

          <div className="relative max-w-2xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 text-base sm:text-lg text-blue-50 leading-relaxed"
            >
              Let&apos;s turn your vision into reality. Message us on WhatsApp and
              get a free consultation within minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 h-12 px-8 text-base font-semibold shadow-lg"
              >
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Order Now on WhatsApp
                </a>
              </Button>
              <Button
                onClick={() => navigate("pricing")}
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 hover:text-white h-12 px-8 text-base"
              >
                View Pricing
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
