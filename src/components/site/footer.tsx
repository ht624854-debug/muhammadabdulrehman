"use client";

import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { useNavStore, type ViewName } from "@/lib/store";
import {
  SITE_CONFIG,
  buildWhatsAppLink,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/constants";
import { SocialButtons } from "@/components/site/social-icons";
import { SERVICES } from "@/lib/data";

const QUICK_LINKS: { label: string; view: ViewName }[] = [
  { label: "Home", view: "home" },
  { label: "Services", view: "services" },
  { label: "Portfolio", view: "portfolio" },
  { label: "Pricing", view: "pricing" },
  { label: "About", view: "about" },
  { label: "Contact", view: "contact" },
];

// Social links rendered via SocialButtons component (TikTok, Instagram, Facebook)

export function Footer() {
  const { navigate } = useNavStore();

  return (
    <footer className="mt-auto relative overflow-hidden border-t border-border/60 bg-gradient-to-b from-background to-secondary/40">
      {/* decorative top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[60rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <button
              onClick={() => navigate("home")}
              className="flex items-center gap-3 group mb-4"
            >
              {/* Profile image with blue glow */}
              <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-white shadow-md group-hover:shadow-glow-blue group-hover:ring-primary/40 transition-all duration-300 shrink-0">
                <img
                  src="/images/profile/profile-square.jpg"
                  alt="Muhammad Abdulrehman Abid"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute -inset-1 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-40 blur-md transition-opacity duration-300 -z-10" />
              </div>
              <div className="flex flex-col leading-tight text-left">
                <span className="text-base font-bold tracking-tight">
                  Abdulrehman Abid
                </span>
                <span className="text-xs font-medium text-primary tracking-wider">
                  DIGITAL STUDIO
                </span>
              </div>
            </button>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Premium digital services studio specializing in web development,
              Shopify stores, graphic design, AI image generation, and complete
              branding solutions. Transforming ideas into stunning digital
              experiences.
            </p>
            <SocialButtons className="mt-5" size="md" />
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.view}>
                  <button
                    onClick={() => navigate(link.view)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <button
                    onClick={() =>
                      navigate("service-details", {
                        serviceSlug: service.slug,
                      })
                    }
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group text-left"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary shrink-0" />
                    <span className="truncate">{service.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="h-9 w-9 rounded-lg bg-green-500/10 text-green-600 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved. Crafted by {SITE_CONFIG.owner}.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with <span className="text-primary font-medium">passion</span>{" "}
            &amp; precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
