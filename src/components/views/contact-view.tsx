"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import {
  SITE_CONFIG,
  buildWhatsAppLink,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SocialButtons } from "@/components/site/social-icons";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Social links rendered via SocialButtons component (TikTok, Instagram, Facebook)

const CONTACT_METHODS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE_CONFIG.phoneDisplay,
    href: buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE),
    gradient: "from-green-500 to-green-600",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
    gradient: "from-blue-600 to-cyan-400",
    external: false,
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE_CONFIG.phoneDisplay,
    href: `tel:${SITE_CONFIG.phoneDisplay.replace(/\s/g, "")}`,
    gradient: "from-violet-500 to-purple-400",
    external: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE_CONFIG.location,
    href: "#",
    gradient: "from-amber-500 to-orange-400",
    external: false,
  },
];

export function ContactView() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.details) {
      toast.error("Please fill in your name, email, and project details.");
      return;
    }
    setSubmitting(true);
    // Frontend-only: show success, then redirect to WhatsApp with form data.
    // No backend / database required — works on Netlify static hosting.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Message ready! Click continue to send via WhatsApp.");
    }, 500);
  };

  const redirectToWhatsApp = () => {
    const msg = `Hello Abdulrehman!%0A%0AName: ${form.name || "—"}%0AEmail: ${form.email || "—"}%0APhone: ${form.phone || "—"}%0A%0AProject Details:%0A${form.details || "—"}`;
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const whatsappMsg = `Hello Abdulrehman!%0A%0AName: ${form.name || "—"}%0AEmail: ${form.email || "—"}%0APhone: ${form.phone || "—"}%0A%0AProject Details:%0A${form.details || "—"}`;

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-mesh py-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/4 h-48 w-48 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something"
            highlight="Amazing Together"
            description="Have a project in mind? Send a message or chat with me directly on WhatsApp. I respond within 24 hours."
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact methods */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {CONTACT_METHODS.map((method, i) => {
                const Icon = method.icon;
                const content = (
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 hover:shadow-card-hover transition-shadow"
                  >
                    <span
                      className={cn(
                        "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform",
                        method.gradient
                      )}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-muted-foreground">
                        {method.label}
                      </div>
                      <div className="text-sm font-semibold text-foreground truncate">
                        {method.value}
                      </div>
                    </div>
                  </motion.div>
                );
                if (method.href === "#") return <div key={method.label}>{content}</div>;
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                );
              })}

              {/* Hours */}
              <div className="rounded-2xl border border-border/70 bg-secondary/30 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold">Working Hours</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Monday – Saturday: 9:00 AM – 9:00 PM (PKT)
                </p>
                <p className="text-sm text-muted-foreground">
                  Sunday: Limited availability
                </p>
              </div>

              {/* Social */}
              <div className="rounded-2xl border border-border/70 bg-card p-5">
                <span className="text-sm font-semibold">Follow Me</span>
                <SocialButtons className="mt-3" size="lg" />
              </div>

              {/* WhatsApp big button */}
              <div className="relative rounded-2xl bg-gradient-to-br from-green-500 to-green-600 p-[1.5px] shadow-lg shadow-green-500/30">
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-5 py-4 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="relative h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="absolute inset-0 rounded-full bg-white/30 animate-ping opacity-60" />
                      <MessageCircle className="h-5 w-5 relative" />
                    </span>
                    <span className="flex flex-col leading-tight text-left">
                      <span className="text-sm font-semibold">Chat on WhatsApp Now</span>
                      <span className="text-xs text-green-50/90 font-medium">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <span className="text-xs font-bold bg-white/20 rounded-full px-3 py-1.5">
                    Online
                  </span>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="relative rounded-3xl border border-border/70 bg-card p-6 sm:p-8 shadow-sm overflow-hidden">
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    Send a Message
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Fill in the form and I&apos;ll get back to you within 24
                    hours.
                  </p>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-8 text-center"
                    >
                      <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-3" />
                      <h4 className="text-lg font-bold text-foreground">
                        ✅ Thank you!
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Your message is ready. Please click <span className="font-semibold text-foreground">Continue</span> to send it via WhatsApp. I&apos;ll respond within 24 hours.
                      </p>
                      <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
                        <Button
                          onClick={redirectToWhatsApp}
                          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Continue to WhatsApp
                        </Button>
                        <Button
                          onClick={() => {
                            setSubmitted(false);
                            setForm({ name: "", email: "", phone: "", details: "" });
                          }}
                          variant="outline"
                        >
                          Send another message
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            required
                            className="h-11"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="0314 1919520"
                            className="h-11"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="details">Project Details *</Label>
                        <Textarea
                          id="details"
                          name="details"
                          value={form.details}
                          onChange={handleChange}
                          placeholder="Tell me about your project — what you need, timeline, budget, etc."
                          required
                          rows={5}
                          className="resize-none"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        <Button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="h-5 w-5 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                        <Button
                          asChild
                          type="button"
                          variant="outline"
                          className="flex-1 h-12 border-green-500/40 text-green-600 hover:bg-green-500/5 hover:border-green-500/60"
                        >
                          <a
                            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="h-5 w-5 mr-2" />
                            Send via WhatsApp
                          </a>
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
