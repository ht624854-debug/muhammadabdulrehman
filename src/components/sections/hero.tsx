"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  ArrowRight,
  Sparkles,
  Star,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { useNavStore } from "@/lib/store";
import {
  buildWhatsAppLink,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_CONFIG,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "250+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "5+", label: "Years Experience" },
  { value: "24h", label: "Avg. Response" },
];

const FLOATING_TAGS = [
  { icon: Code, label: "Web Dev", pos: "top-[12%] left-[6%]", delay: 0 },
  { icon: ShoppingBag, label: "Shopify", pos: "top-[22%] right-[8%]", delay: 0.4 },
  { icon: PenTool, label: "Logo Design", pos: "bottom-[26%] left-[4%]", delay: 0.8 },
  { icon: Sparkles, label: "AI Images", pos: "bottom-[14%] right-[6%]", delay: 1.2 },
];

import { Code, ShoppingBag, PenTool } from "lucide-react";

export function Hero() {
  const { navigate } = useNavStore();

  return (
    <section className="relative overflow-hidden bg-mesh">
      {/* subtle hero image texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]">
        { }
        <img
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>
      {/* animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div className="absolute top-[20%] right-[-10%] h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-[-10%] left-[30%] h-72 w-72 rounded-full bg-blue-400/15 blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
      </div>
      <div className="absolute inset-0 bg-grid opacity-[0.4] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-center py-12 sm:py-16 lg:py-24">
          {/* Left content */}
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass-blue px-4 py-2 text-xs sm:text-sm font-semibold text-primary mb-6"
            >
              <span className="flex -space-x-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              Trusted by 250+ happy clients worldwide
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] text-foreground"
            >
              Transform Your Ideas Into{" "}
              <span className="text-gradient-blue">Stunning Digital</span>{" "}
              Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              Professional Websites, Shopify Stores, AI Design Solutions,
              Branding, and Graphic Design Services — crafted to grow your
              business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue h-12 px-7 text-base"
              >
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Order on WhatsApp
                </a>
              </Button>
              <Button
                onClick={() => navigate("portfolio")}
                size="lg"
                variant="outline"
                className="h-12 px-7 text-base border-primary/30 hover:bg-primary/5 hover:border-primary/50"
              >
                View Portfolio
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>

            {/* trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-primary" /> Fast Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" /> Quality Assured
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" /> Unlimited Revisions
              </span>
            </motion.div>

            {/* stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-lg"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold text-gradient-blue">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* soft blue glow behind */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-30 blur-2xl animate-float-slow" />
              {/* profile image inside circle */}
              <div className="absolute inset-8 rounded-full overflow-hidden ring-4 ring-white/80 shadow-glow-blue animate-float-slow">
                <img
                  src="/images/profile/hero-portrait.jpg"
                  alt="Muhammad Abdulrehman Abid — Professional Digital Creator"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 rounded-full ring-4 ring-inset ring-blue-600/30" />
                {/* gradient sheen for premium look */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-900/20 via-transparent to-cyan-400/10" />
              </div>

              {/* rings */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-primary/10 animate-[spin_30s_linear_infinite_reverse]" />

              {/* floating service tags */}
              {FLOATING_TAGS.map((tag) => (
                <motion.div
                  key={tag.label}
                  className={`absolute ${tag.pos}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                  transition={{
                    opacity: { delay: 0.8 + tag.delay, duration: 0.4 },
                    scale: { delay: 0.8 + tag.delay, duration: 0.4 },
                    y: { repeat: Infinity, duration: 3, delay: tag.delay },
                  }}
                >
                  <div className="flex items-center gap-2 rounded-xl glass px-3 py-2 shadow-glow-blue">
                    <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center">
                      <tag.icon className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      {tag.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* marquee strip */}
        <div className="relative border-y border-border/60 py-4 overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex gap-8 items-center shrink-0">
                {[
                  "Website Development",
                  "Shopify Stores",
                  "AI Image Generation",
                  "Logo Design",
                  "Packaging Design",
                  "Branding Solutions",
                  "Web Applications",
                  "Social Media Design",
                  "Photo Manipulation",
                ].map((label) => (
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
      </div>
    </section>
  );
}
