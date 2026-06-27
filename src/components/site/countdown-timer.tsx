"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type RegStatus = "open" | "closed";

interface RegState {
  status: RegStatus;
  target: Date;
}

// Registration logic:
// - Count down to the 5th of every month
// - On the 5th and 6th: registration OPEN (open window)
// - On the 7th through end of month: closed, count down to next 5th
function getRegistrationState(now: Date): RegState {
  const day = now.getDate();
  if (day === 5 || day === 6) {
    // Open window — target is the 7th 00:00 (end of open period)
    const endOfOpen = new Date(now.getFullYear(), now.getMonth(), 7, 0, 0, 0);
    return { status: "open", target: endOfOpen };
  }
  // Closed — find next 5th
  let targetMonth = now.getMonth();
  let targetYear = now.getFullYear();
  if (day >= 7) {
    targetMonth += 1;
    if (targetMonth > 11) {
      targetMonth = 0;
      targetYear += 1;
    }
  }
  const next5th = new Date(targetYear, targetMonth, 5, 0, 0, 0);
  return { status: "closed", target: next5th };
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

const UNITS: { label: string; key: keyof TimeLeft }[] = [
  { label: "Days", key: "days" },
  { label: "Hours", key: "hours" },
  { label: "Minutes", key: "minutes" },
  { label: "Seconds", key: "seconds" },
];

interface CountdownTimerProps {
  variant?: "default" | "compact";
  className?: string;
}

export function CountdownTimer({ variant = "default", className }: CountdownTimerProps) {
  const [state, setState] = useState<RegState>(() => {
    // SSR-safe initial state; computed on client only via effect
    return { status: "closed", target: new Date() };
  });
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const s = getRegistrationState(now);
      setState(s);
      setTimeLeft(getTimeLeft(s.target));
    };
    tick();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("flex gap-2 sm:gap-3", className)}>
        {UNITS.map((u) => (
          <div
            key={u.key}
            className="rounded-xl bg-white/10 border border-white/30 px-3 py-2 sm:px-4 sm:py-3 min-w-[58px] sm:min-w-[72px] text-center backdrop-blur-md"
          >
            <div className="text-xl sm:text-2xl font-extrabold" style={{ color: "#FFFFFF" }}>
              --
            </div>
            <div className="text-[10px] sm:text-xs font-semibold" style={{ color: "#7DD3FC" }}>
              {u.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const isOpen = state.status === "open";

  if (variant === "compact") {
    return (
      <div className={cn("inline-flex items-center gap-2", className)}>
        <Clock className={cn("h-4 w-4", isOpen ? "text-green-300" : "text-white")} />
        <span className="text-sm font-semibold text-white">
          {isOpen
            ? "Registration Open Now!"
            : `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold backdrop-blur-sm border",
          isOpen
            ? "bg-green-500/30 text-white border-green-300/50"
            : "bg-orange-500/30 text-white border-orange-300/50"
        )}
      >
        <Flame className={cn("h-3.5 w-3.5", !isOpen && "animate-pulse")} />
        {isOpen ? "🔥 Registration is OPEN — Apply Now!" : "🔥 Registration Closing Soon"}
      </motion.div>
      <div className="flex gap-2 sm:gap-3">
        {UNITS.map((u) => (
          <div
            key={u.key}
            className={cn(
              "rounded-xl border px-3 py-2 sm:px-4 sm:py-3 min-w-[58px] sm:min-w-[72px] text-center bg-white/10 backdrop-blur-md",
              isOpen ? "border-green-400/40" : "border-white/30"
            )}
          >
            <div
              className="text-xl sm:text-2xl font-extrabold tabular-nums"
              style={{ color: "#FFFFFF" }}
            >
              {String(timeLeft[u.key]).padStart(2, "0")}
            </div>
            <div
              className="text-[10px] sm:text-xs font-semibold"
              style={{ color: "#7DD3FC" }}
            >
              {u.label}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-center max-w-md" style={{ color: "#E0F2FE" }}>
        {isOpen
          ? "Registration is open for 2 days only. Secure your seat before the 7th!"
          : "New batch starts on the 5th of every month. Registration opens for 2 days only."}
      </p>
    </div>
  );
}
