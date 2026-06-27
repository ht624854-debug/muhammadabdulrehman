"use client";

import { motion } from "framer-motion";
import { Check, MessageCircle, Star, Sparkles, ArrowRight, PenTool, Plug, LayoutDashboard, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { PRICING_PLANS, PRICING_FACTORS } from "@/lib/data";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/constants";
import { useNavStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FACTOR_ICONS: Record<string, LucideIcon> = {
  design: PenTool,
  features: Plug,
  pages: LayoutDashboard,
  timeline: Rocket,
};

export function PricingView() {
  const { navigate } = useNavStore();
  const plans = Array.isArray(PRICING_PLANS) ? PRICING_PLANS : [];
  const factors = Array.isArray(PRICING_FACTORS) ? PRICING_FACTORS : [];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-mesh py-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/3 h-48 w-48 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Pricing"
            title="Custom"
            highlight="Pricing Plans"
            description="Our pricing depends on your business requirements, project complexity, features, and goals. Get a personalized quote on WhatsApp."
          />
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {plans.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-6 lg:gap-5 items-stretch">
              {plans.map((plan, i) => {
                const popular = plan?.popular;
                const whatsappMsg = `Hello Abdulrehman! I'm interested in the "${plan?.name}" package (${plan?.tagline}). Can you share a custom quote and details?`;
                const features = Array.isArray(plan?.includes) ? plan.includes : [];
                return (
                  <motion.div
                    key={plan?.name ?? `plan-${i}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={cn(
                      "relative flex flex-col rounded-3xl border p-6 sm:p-8 transition-all",
                      popular
                        ? "border-primary bg-card shadow-glow-blue lg:scale-[1.04] lg:-mt-2 z-10"
                        : "border-border/70 bg-card hover:shadow-card-hover"
                    )}
                  >
                    {popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-1.5 text-xs font-bold text-white shadow-glow-blue">
                          <Star className="h-3.5 w-3.5 fill-white" />
                          Most Popular
                        </span>
                      </div>
                    )}

                    {/* gradient glow */}
                    <div
                      className={cn(
                        "absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br opacity-10 blur-2xl",
                        plan?.gradient
                      )}
                    />

                    <div className="relative">
                      <div
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold mb-3",
                          popular
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-muted-foreground"
                        )}
                      >
                        <Sparkles className="h-3 w-3" />
                        {plan?.tagline}
                      </div>

                      <h3 className="text-2xl font-bold text-foreground">
                        {plan?.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed min-h-[40px]">
                        {plan?.description}
                      </p>

                      {/* Custom pricing note instead of price */}
                      <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
                        <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                          Custom Quote Available
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          Pricing depends on your requirements
                        </div>
                      </div>

                      <Button
                        asChild
                        className={cn(
                          "mt-6 w-full h-12",
                          popular
                            ? "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue"
                            : "bg-foreground text-background hover:bg-foreground/90"
                        )}
                      >
                        <a
                          href={buildWhatsAppLink(whatsappMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-5 w-5 mr-2" />
                          {plan?.cta ?? "Get Custom Quote"}
                        </a>
                      </Button>

                      {/* features */}
                      <ul className="mt-7 space-y-3">
                        {features.map((feature, fi) => (
                          <li
                            key={feature ?? `f-${fi}`}
                            className="flex items-start gap-2.5 text-sm"
                          >
                            <span
                              className={cn(
                                "h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                                popular ? "bg-primary/15" : "bg-secondary"
                              )}
                            >
                              <Check
                                className={cn(
                                  "h-3 w-3",
                                  popular ? "text-primary" : "text-muted-foreground"
                                )}
                              />
                            </span>
                            <span className="text-foreground/90">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            // Fallback if no plans
            <div className="max-w-2xl mx-auto rounded-3xl border border-border/70 bg-card p-10 text-center">
              <h3 className="text-2xl font-bold text-foreground">
                Contact us for a Custom Quote
              </h3>
              <p className="mt-3 text-muted-foreground">
                Every project is unique. Share your requirements on WhatsApp for
                a personalized quotation.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white h-12 px-7"
              >
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Get Custom Quote
                </a>
              </Button>
            </div>
          )}

          {/* Pricing factors */}
          {factors.length > 0 && (
            <div className="mt-16">
              <SectionHeading
                eyebrow="How Pricing Works"
                title="Pricing"
                highlight="Factors"
                description="Several factors influence the final quote for your project."
              />
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {factors.map((f, i) => {
                  const Icon = FACTOR_ICONS[f?.title?.toLowerCase().split(" ")[0]] ?? Sparkles;
                  return (
                    <motion.div
                      key={f?.title ?? `factor-${i}`}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="rounded-2xl border border-border/60 bg-card p-5"
                    >
                      <div
                        className={cn(
                          "h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center shadow-md mb-3",
                          f?.gradient
                        )}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h4 className="text-sm font-bold text-foreground">{f?.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {f?.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* note */}
          <div className="mt-12 max-w-2xl mx-auto text-center">
            <p className="text-sm text-muted-foreground">
              Every business project has different requirements.{" "}
              <button
                onClick={() => navigate("contact")}
                className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
              >
                Contact us for a personalized quotation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </p>
          </div>

          {/* trust strip */}
          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            {[
              { title: "No Hidden Fees", desc: "Transparent pricing, always." },
              { title: "Secure Payment", desc: "Pay safely via WhatsApp / bank." },
              { title: "Money-Back Guarantee", desc: "Not happy? Get a full refund." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-secondary/30 p-5 text-center"
              >
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
