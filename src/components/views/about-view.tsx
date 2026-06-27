"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  Eye,
  Award,
  MessageCircle,
  Code2,
  ShoppingBag,
  Palette,
  ShieldCheck,
  Wand2,
  Package,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { SITE_CONFIG, buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/constants";
import { useNavStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { SocialButtons } from "@/components/site/social-icons";
import { cn } from "@/lib/utils";

const SPECIALTIES = [
  { icon: Code2, label: "Website Development", gradient: "from-blue-500 to-cyan-400" },
  { icon: ShoppingBag, label: "Shopify Stores", gradient: "from-emerald-500 to-teal-400" },
  { icon: Palette, label: "Graphic Design", gradient: "from-pink-500 to-rose-400" },
  { icon: ShieldCheck, label: "Branding", gradient: "from-blue-600 to-sky-400" },
  { icon: Wand2, label: "AI Image Creation", gradient: "from-fuchsia-500 to-purple-400" },
  { icon: Package, label: "Packaging Design", gradient: "from-teal-500 to-emerald-400" },
];

const SKILLS = [
  { name: "Web Development", level: 95 },
  { name: "Shopify & E-commerce", level: 92 },
  { name: "Graphic Design", level: 90 },
  { name: "AI Image Generation", level: 88 },
  { name: "Branding & Identity", level: 93 },
  { name: "UI/UX Design", level: 91 },
];

const EXPERIENCE = [
  { year: "5+ Years", title: "Professional Experience", desc: "Delivering premium digital solutions to clients worldwide." },
  { year: "250+", title: "Projects Completed", desc: "Websites, stores, designs, and AI projects shipped." },
  { year: "60+", title: "Happy Clients", desc: "Across 15+ countries and diverse industries." },
  { year: "98%", title: "Satisfaction Rate", desc: "Clients who return or refer new business." },
];

export function AboutView() {
  const { navigate } = useNavStore();

  return (
    <div className="flex flex-col">
      {/* Intro */}
      <section className="relative overflow-hidden bg-mesh py-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-10 right-1/4 h-56 w-56 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-cyan-400 opacity-90 shadow-glow-blue" />
                <img
                  src="/images/profile/about.jpg"
                  alt="Muhammad Abdulrehman Abid — Professional Digital Creator"
                  className="absolute inset-0 h-full w-full object-cover rounded-[2.5rem] shadow-glow-blue"
                />
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
                {/* floating badges */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute -top-5 -right-5 glass rounded-2xl px-4 py-3 shadow-glow-blue"
                >
                  <div className="text-2xl font-bold text-gradient-blue">5+</div>
                  <div className="text-[11px] text-muted-foreground">Years Exp.</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 shadow-glow-blue"
                >
                  <div className="text-2xl font-bold text-gradient-blue">250+</div>
                  <div className="text-[11px] text-muted-foreground">Projects</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="About Me"
                title="Muhammad"
                highlight="Abdulrehman Abid"
                align="left"
              />
              <p className="mt-4 text-lg text-foreground leading-relaxed font-medium">
                Muhammad Abdulrehman Abid is a professional digital creator
                specializing in Website Development, Shopify Stores, AI Image
                Creation, Graphic Design, Branding, Packaging Design, Print
                Design, and Digital Solutions.
              </p>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                With over 5 years of experience, I blend creativity with
                technology to deliver premium digital experiences that look
                stunning and perform flawlessly — helping businesses grow and
                stand out in a competitive online world.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {SPECIALTIES.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3"
                    >
                      <span
                        className={cn(
                          "h-9 w-9 rounded-lg bg-gradient-to-br flex items-center justify-center shrink-0",
                          s.gradient
                        )}
                      >
                        <Icon className="h-4.5 w-4.5 text-white" />
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {s.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue h-12 px-7"
                >
                  <a
                    href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Let&apos;s Work Together
                  </a>
                </Button>
                <Button
                  onClick={() => navigate("portfolio")}
                  size="lg"
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/5 h-12 px-7"
                >
                  View My Work
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Follow Me</span>
                <SocialButtons className="mt-2" size="md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To empower businesses with premium digital solutions that drive growth, build trust, and create lasting impressions. I strive to make professional design and development accessible, fast, and impactful for every client — big or small.",
                gradient: "from-blue-600 to-cyan-400",
              },
              {
                icon: Eye,
                title: "Our Vision",
                desc: "To be a globally recognized digital studio where creativity meets technology — setting the standard for quality, innovation, and client satisfaction in web, design, and AI-powered services.",
                gradient: "from-violet-500 to-fuchsia-400",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-8 sm:p-10"
                >
                  <div
                    className={cn(
                      "absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-10 blur-2xl",
                      item.gradient
                    )}
                  />
                  <div
                    className={cn(
                      "h-14 w-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg mb-5",
                      item.gradient
                    )}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 sm:py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Skills & Expertise"
            title="My"
            highlight="Core Skills"
            description="A versatile skill set honed over years of professional work across design and development."
          />
          <div className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-6 max-w-3xl mx-auto">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-foreground">
                    {skill.name}
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience stats */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Experience"
            title="Numbers That"
            highlight="Speak for Themselves"
            description="A track record built on quality, consistency, and client trust."
          />
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative rounded-2xl border border-border/70 bg-card p-6 text-center overflow-hidden group hover:shadow-card-hover transition-shadow"
              >
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-colors" />
                <Award className="h-7 w-7 text-primary mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-bold text-gradient-blue">
                  {item.year}
                </div>
                <div className="mt-2 text-sm font-semibold text-foreground">
                  {item.title}
                </div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
