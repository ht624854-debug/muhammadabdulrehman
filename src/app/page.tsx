"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useNavStore } from "@/lib/store";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { HomeView } from "@/components/views/home-view";
import { ServicesView } from "@/components/views/services-view";
import { ServiceDetailsView } from "@/components/views/service-details-view";
import { PortfolioView } from "@/components/views/portfolio-view";
import { PricingView } from "@/components/views/pricing-view";
import { AboutView } from "@/components/views/about-view";
import { ContactView } from "@/components/views/contact-view";
import { RegisterDetailsView } from "@/components/views/register-details-view";
import { RegisterFormView } from "@/components/views/register-form-view";

export default function Home() {
  const view = useNavStore((s) => s.view);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-20 sm:pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {view === "home" && <HomeView />}
            {view === "services" && <ServicesView />}
            {view === "service-details" && <ServiceDetailsView />}
            {view === "portfolio" && <PortfolioView />}
            {view === "pricing" && <PricingView />}
            {view === "about" && <AboutView />}
            {view === "contact" && <ContactView />}
            {view === "register-details" && <RegisterDetailsView />}
            {view === "register-form" && <RegisterFormView />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
