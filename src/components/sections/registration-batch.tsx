"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight, GraduationCap, Sparkles, CheckCircle2 } from "lucide-react";
import { useNavStore } from "@/lib/store";
import { CountdownTimer } from "@/components/site/countdown-timer";
import { Button } from "@/components/ui/button";
import { COURSE_LEARNING } from "@/lib/data";
import { BATCH_CONFIG } from "@/lib/constants";

const HIGHLIGHTS = [
  "Website & Software Development",
  "Shopify Development",
  "Web Applications",
  "UI/UX Design",
  "AI Tools",
  "Professional Freelancing",
];

export function RegistrationBatch() {
  const { navigate } = useNavStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500">
      {/* decorative background */}
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl animate-blob pointer-events-none" />
      <div
        className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-blob pointer-events-none"
        style={{ animationDelay: "4s" }}
      />

      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-14 relative">
        {/* Pulsing alert badge — highly visible */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-6"
        >
          <div className="relative inline-flex items-center gap-2 rounded-full bg-orange-500/25 backdrop-blur-md border-2 border-orange-300/60 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-orange-300 opacity-90 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-400" />
            </span>
            <Flame className="h-4 w-4 text-orange-200" />
            <span className="drop-shadow">Registration is Open · Limited Seats Available</span>
          </div>
        </motion.div>

        <div className="glass rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border-white/40 max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-orange-500/25 border border-orange-400/50 px-3.5 py-1.5 text-xs font-bold text-orange-50 mb-4 shadow"
              >
                <Flame className="h-3.5 w-3.5" />
                {BATCH_CONFIG.batchStartsLabel}
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight"
                style={{ color: "#FFFFFF" }}
              >
                🚀 Website & Software Development Master Batch
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-sm sm:text-base leading-relaxed"
                style={{ color: "#F5F5F5" }}
              >
                Learn Website Development, Web Applications, Software Development,
                Shopify Development, UI/UX, AI Tools, and Professional Freelancing
                from{" "}
                <span className="font-bold" style={{ color: "#FFFFFF" }}>
                  Muhammad Abdulrehman Abid
                </span>
                .
              </motion.p>

              {/* highlights — pure white text with bright green checks */}
              <div className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start">
                {HIGHLIGHTS.map((h, i) => (
                  <motion.span
                    key={h}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/30 px-2.5 py-1 text-[11px] font-semibold"
                    style={{ color: "#FFFFFF" }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" style={{ color: "#22C55E" }} />
                    {h}
                  </motion.span>
                ))}
              </div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Button
                  onClick={() => navigate("register-form")}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white h-12 px-7 text-base font-bold shadow-glow-blue group"
                >
                  <GraduationCap className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Register Now
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  onClick={() => navigate("register-details")}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white border-0 h-12 px-7 text-base font-semibold"
                >
                  Learn More
                  <Sparkles className="h-4 w-4 ml-2" />
                </Button>
              </motion.div>

              {/* Course fee note — blue highlighted */}
              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/25 border border-blue-300/50 px-3 py-1.5 text-xs font-semibold" style={{ color: "#FFFFFF" }}>
                  <Sparkles className="h-3.5 w-3.5" style={{ color: "#7DD3FC" }} />
                  Course fee will be shared personally after registration.
                </span>
              </div>
            </div>

            {/* Right — countdown */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/25 p-6 sm:p-8">
              <CountdownTimer />
            </div>
          </div>
        </div>

        {/* Bottom marquee of learning topics (subtle) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 max-w-4xl mx-auto"
        >
          {COURSE_LEARNING.slice(0, 8).map((item) => (
            <span
              key={item}
              className="text-[11px] sm:text-xs font-medium"
              style={{ color: "#E0F2FE" }}
            >
              • {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
