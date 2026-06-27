"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  GraduationCap,
  Rocket,
  Video,
  Users,
  Award,
  TrendingUp,
  MessageSquare,
  GraduationCap as Grad,
  Laptop,
  Store,
  Briefcase,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Flame,
  Clock,
  ShieldCheck,
  AlertCircle,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavStore } from "@/lib/store";
import { BATCH_CONFIG } from "@/lib/constants";
import {
  COURSE_ROADMAP,
  COURSE_LEARNING,
  COURSE_BENEFITS,
  WHO_CAN_JOIN,
  SUCCESS_STORIES,
  COURSE_FAQS,
  COURSE_SCHEDULE,
} from "@/lib/data";
import { SectionHeading } from "@/components/site/section-heading";
import { CountdownTimer } from "@/components/site/countdown-timer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const BENEFIT_ICONS: Record<string, LucideIcon> = {
  rocket: Rocket, video: Video, users: Users, award: Award, trending: TrendingUp, message: MessageSquare,
};
const WHO_ICONS: Record<string, LucideIcon> = {
  graduation: Grad, laptop: Laptop, store: Store, briefcase: Briefcase, sparkles: Sparkles, refresh: RefreshCw,
};

export function RegisterDetailsView() {
  const { navigate } = useNavStore();

  return (
    <div className="flex flex-col">
      {/* Course Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 pt-6 pb-12 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl animate-blob pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <button
            onClick={() => navigate("home")}
            className="inline-flex items-center gap-1.5 text-sm text-blue-50/90 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-4 py-2 text-xs font-bold text-white mb-4">
              <Flame className="h-4 w-4 text-orange-300" />
              {BATCH_CONFIG.batchStartsLabel}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              🚀 Website & Software Development Master Batch
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-50/90 leading-relaxed">
              Learn Website Development, Web Applications, Software Development,
              Shopify Development, UI/UX, AI Tools, and Professional Freelancing
              from Muhammad Abdulrehman Abid.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => navigate("register-form")}
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 h-12 px-7 font-bold"
              >
                <GraduationCap className="h-5 w-5 mr-2" />
                Register Now
              </Button>
              <div className="flex items-center justify-center sm:justify-start">
                <CountdownTimer variant="compact" className="text-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Introduction */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <SectionHeading
                eyebrow="Course Introduction"
                title="From Zero to"
                highlight="Professional"
                align="left"
              />
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                The Website & Software Development Master Batch is a complete,
                beginner-friendly training program designed to take you from
                absolute zero to a job-ready professional developer and
                freelancer. Over 16 weeks, you&apos;ll master modern web
                development, build real projects, learn Shopify & e-commerce,
                explore AI tools, and launch your freelancing career — all under
                the personal mentorship of Muhammad Abdulrehman Abid.
              </p>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                Whether you&apos;re a student, freelancer, business owner, or
                career switcher in Pakistan, this batch gives you the exact
                skills and roadmap to earn online and build a future-proof
                digital career.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {COURSE_SCHEDULE.slice(0, 3).map((s) => (
                  <div key={s.label} className="rounded-xl border border-border/60 bg-card p-3 text-center">
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="text-sm font-bold text-foreground mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-glow-blue">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-400" />
                <img
                  src="/images/services/web-dev-1.jpg"
                  alt="Website & Software Development Master Batch"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-white shrink-0">
                    <img src="/images/profile/profile-square.jpg" alt="Muhammad Abdulrehman Abid" className="h-full w-full object-cover" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm font-bold">Muhammad Abdulrehman Abid</div>
                    <div className="text-xs text-blue-50/90">Your Instructor & Mentor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-16 sm:py-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Curriculum"
            title="What You Will"
            highlight="Learn"
            description="A complete, structured curriculum covering everything from web basics to professional freelancing."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COURSE_LEARNING.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4 hover:shadow-card-hover transition-shadow"
              >
                <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm font-medium text-foreground pt-0.5">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Benefits */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why Join"
            title="Course"
            highlight="Benefits"
            description="Everything you need to learn, build, and start earning — all in one program."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSE_BENEFITS.map((b, i) => {
              const Icon = BENEFIT_ICONS[b.icon] ?? Sparkles;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.07 }}
                  className="relative rounded-2xl border border-border/70 bg-card p-6 overflow-hidden group hover:shadow-card-hover transition-shadow"
                >
                  <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-colors" />
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-md mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{b.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Can Join */}
      <section className="py-16 sm:py-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="For Everyone"
            title="Who Can"
            highlight="Join?"
            description="This batch is designed for anyone ready to build a digital career — no prior experience needed."
          />
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4">
            {WHO_CAN_JOIN.map((w, i) => {
              const Icon = WHO_ICONS[w.icon] ?? Sparkles;
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4"
                >
                  <span className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-foreground">{w.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{w.description}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Roadmap — Zig-Zag Timeline */}
      <section className="py-16 sm:py-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Step by Step"
            title="Learning"
            highlight="Roadmap"
            description="A clear, phased journey from beginner to professional — over 7 structured phases."
          />

          <div className="mt-14 relative">
            {/* DESKTOP: vertical center line with animated gradient flow */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 rounded-full bg-border overflow-hidden">
              <motion.div
                className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-blue-600 via-cyan-400 to-transparent"
                animate={{ y: ["-100%", "400%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
            {/* MOBILE: left vertical line */}
            <div className="md:hidden absolute left-5 top-0 bottom-0 w-1 rounded-full bg-border overflow-hidden">
              <motion.div
                className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-blue-600 via-cyan-400 to-transparent"
                animate={{ y: ["-100%", "500%"] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="space-y-8 md:space-y-12">
              {COURSE_ROADMAP.map((phase, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="relative"
                  >
                    <div className={cn(
                      "md:grid md:grid-cols-2 md:gap-12 md:items-center",
                      !isLeft && "md:[&>.roadmap-card]:order-2"
                    )}>
                      {/* Card (glass) */}
                      <div className="roadmap-card relative pl-14 md:pl-0">
                        <motion.div
                          whileHover={{ y: -4, scale: 1.01 }}
                          className={cn(
                            "glass rounded-2xl border border-border/60 p-5 sm:p-6 shadow-sm hover:shadow-card-hover transition-shadow",
                            isLeft ? "md:mr-2" : "md:ml-2"
                          )}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className={cn("text-xs font-extrabold bg-gradient-to-r bg-clip-text text-transparent uppercase tracking-wider", phase.gradient)}>
                              {phase.phase}
                            </span>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs font-semibold text-muted-foreground">{phase.duration}</span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-foreground">{phase.title}</h3>
                          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{phase.description}</p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {phase.topics.map((t) => (
                              <span key={t} className="rounded-md bg-white/60 dark:bg-white/5 border border-border/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                                {t}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                      {/* empty cell on the other side for desktop layout */}
                      <div className="hidden md:block" />
                    </div>

                    {/* Node — center on desktop, left on mobile */}
                    <div className="absolute top-5 left-5 md:left-1/2 -translate-x-1/2 z-10">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className={cn(
                          "h-10 w-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold ring-4 ring-background shadow-lg",
                          phase.gradient
                        )}
                      >
                        {i + 1}
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Information */}
      <section className="py-16 sm:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto rounded-3xl border border-border/60 bg-card p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-amber-400/15 blur-3xl" />
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg mx-auto mb-5">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">Professional Certificate</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Upon successful completion of the course and your final project,
                you&apos;ll receive a verified professional certificate from
                Abdulrehman Abid Digital Studio — recognized by clients and
                employers. Add it to your LinkedIn, Fiverr, and portfolio to
                boost your credibility.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["Verified Certificate", "Final Project", "Portfolio Ready", "LinkedIn Ready"].map((b) => (
                  <span key={b} className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-600">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Success Stories"
            title="Our Student"
            highlight="Success Stories"
            description="Real results from students who transformed their careers through this batch."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border/70 bg-card p-6 relative overflow-hidden"
              >
                <div className={cn("absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-10 blur-2xl", s.color)} />
                <div className="flex items-center gap-3 mb-3">
                  <div className={cn("h-12 w-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold", s.color)}>
                    {s.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">{s.name}</div>
                    <div className="text-xs text-primary">{s.role}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">&ldquo;{s.text}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Schedule */}
      <section className="py-16 sm:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Schedule"
            title="Course"
            highlight="Schedule"
            description="Everything you need to know about timings and format."
          />
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {COURSE_SCHEDULE.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-border/60 bg-card p-5 text-center"
              >
                <Clock className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <div className="text-sm font-bold text-foreground mt-1">{s.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional FAQs */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Professional"
            highlight="FAQs"
            description="Common questions about the training batch."
          />
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {COURSE_FAQS.map((faq, i) => (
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

      {/* Support Information */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto rounded-3xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-md shrink-0">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h3 className="text-lg font-bold text-foreground">Support Information</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                You&apos;ll get lifetime access to a private community, ongoing
                mentorship, and direct support from Muhammad Abdulrehman Abid —
                even after the course ends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="rounded-2xl border border-amber-300/50 bg-amber-50 p-5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-amber-800">Important Notice</div>
              <p className="text-sm text-amber-700 mt-1 leading-relaxed">
                Registration opens for only 2 days each month (the 5th and 6th).
                Seats are limited. Course fee and remaining details will be
                shared personally on WhatsApp after registration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA with countdown */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-15" />
            <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Ready to Start Your Digital Career?
              </h2>
              <p className="mt-3 text-blue-50/90 max-w-xl mx-auto">
                Register now and get all course details on WhatsApp. Don&apos;t
                miss the next batch.
              </p>
              <div className="mt-8 flex justify-center">
                <CountdownTimer />
              </div>
              <Button
                onClick={() => navigate("register-form")}
                size="lg"
                className="mt-8 bg-white text-blue-700 hover:bg-blue-50 h-12 px-8 font-bold"
              >
                <GraduationCap className="h-5 w-5 mr-2" />
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
