"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { useNavStore, type ViewName } from "@/lib/store";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/constants";
import { SocialButtons } from "@/components/site/social-icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS: { label: string; view: ViewName }[] = [
  { label: "Home", view: "home" },
  { label: "Services", view: "services" },
  { label: "Portfolio", view: "portfolio" },
  { label: "Pricing", view: "pricing" },
  { label: "About", view: "about" },
  { label: "Contact", view: "contact" },
];

export function Navbar() {
  const { view, navigate } = useNavStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (v: ViewName) => {
    navigate(v);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-3 sm:py-4"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300",
            scrolled
              ? "glass shadow-glow-blue"
              : "bg-white/60 backdrop-blur-md border border-white/40"
          )}
        >
          {/* Logo */}
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Go to home"
          >
            {/* Profile image with blue glow on hover */}
            <div className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-white shadow-md group-hover:shadow-glow-blue group-hover:ring-primary/40 transition-all duration-300">
              <img
                src="/images/profile/profile-square.jpg"
                alt="Muhammad Abdulrehman Abid"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute -inset-1 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-40 blur-md transition-opacity duration-300 -z-10" />
            </div>
            <div className="hidden sm:flex flex-col leading-none text-left">
              <span className="text-sm font-bold tracking-tight text-foreground">
                Abdulrehman Abid
              </span>
              <span className="text-[11px] font-medium text-primary">
                Digital Studio
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.view}
                onClick={() => navigate(item.view)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  view === item.view ||
                    (item.view === "services" && view === "service-details")
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {(view === item.view ||
                  (item.view === "services" && view === "service-details")) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-primary/10 -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <SocialButtons size="sm" />
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue"
            >
              <a
                href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 mr-1.5" />
                Order on WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg hover:bg-primary/10 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden mt-2"
            >
              <div className="glass rounded-2xl p-3 shadow-glow-blue flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.view}
                    onClick={() => go(item.view)}
                    className={cn(
                      "px-4 py-3 text-left text-sm font-medium rounded-xl transition-colors",
                      view === item.view ||
                        (item.view === "services" && view === "service-details")
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-primary/5"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  asChild
                  className="mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                >
                  <a
                    href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Order on WhatsApp
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
