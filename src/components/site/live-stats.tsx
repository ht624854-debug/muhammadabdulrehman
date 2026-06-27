"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Users, CheckCircle2, Package, Smile, Award, Headphones, Eye, UserPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
  gradient: string;
  // If true, the number is simulated (live visitor count)
  simulated?: boolean;
}

const STATS: Stat[] = [
  { label: "Students Enrolled", value: 400, suffix: "+", icon: Users, gradient: "from-blue-500 to-cyan-400" },
  { label: "Projects Completed", value: 700, suffix: "+", icon: CheckCircle2, gradient: "from-emerald-500 to-teal-400" },
  { label: "Projects Delivered", value: 250, suffix: "+", icon: Package, gradient: "from-violet-500 to-purple-400" },
  { label: "Client Satisfaction", value: 98, suffix: "%", icon: Smile, gradient: "from-amber-500 to-orange-400" },
  { label: "Years Experience", value: 5, suffix: "+", icon: Award, gradient: "from-pink-500 to-rose-400" },
  { label: "Customer Support", value: 24, suffix: "/7", icon: Headphones, gradient: "from-blue-600 to-indigo-400" },
  { label: "Live Visitors", value: 105, icon: Eye, gradient: "from-green-500 to-emerald-400", simulated: true },
  { label: "People Joined", value: 3405, suffix: "+", icon: UserPlus, gradient: "from-fuchsia-500 to-purple-400" },
];

function AnimatedNumber({ value, simulated }: { value: number; simulated?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v).toLocaleString());
  const [display, setDisplay] = useState("0");
  const [sim, setSim] = useState(value);

  // Count-up animation when in view
  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, value, {
      duration: 2,
      ease: "easeOut",
    });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, value, motionVal, rounded]);

  // Live visitor simulation
  useEffect(() => {
    if (!simulated) return;
    const id = setInterval(() => {
      setSim((prev) => {
        // Fluctuate ±3 around base, keep between 90 and 130
        const next = prev + (Math.floor(Math.random() * 7) - 3);
        return Math.max(90, Math.min(130, next));
      });
    }, 2500);
    return () => clearInterval(id);
  }, [simulated]);

  if (simulated) {
    return (
      <span ref={ref} className="tabular-nums">
        {sim}
      </span>
    );
  }
  return <span ref={ref} className="tabular-nums">{display}</span>;
}

export function LiveStats() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 text-center group hover:shadow-card-hover transition-shadow"
          >
            <div
              className={cn(
                "absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-10 blur-2xl group-hover:opacity-20 transition-opacity",
                stat.gradient
              )}
            />
            <div
              className={cn(
                "relative h-11 w-11 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-md mx-auto mb-3",
                stat.gradient
              )}
            >
              <Icon className="h-5 w-5 text-white" />
              {stat.simulated && (
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-500 ring-2 ring-card animate-pulse" />
              )}
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gradient-blue">
              <AnimatedNumber value={stat.value} simulated={stat.simulated} />
              {stat.suffix}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
              {stat.label}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
