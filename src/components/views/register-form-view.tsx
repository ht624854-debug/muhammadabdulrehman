"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  GraduationCap,
  CheckCircle2,
  MessageCircle,
  Loader2,
  Flame,
} from "lucide-react";
import { useNavStore } from "@/lib/store";
import { SITE_CONFIG, buildWhatsAppLink } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CountrySelect } from "@/components/site/country-select";
import { cn } from "@/lib/utils";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  country: string;
  age: string;
  qualification: string;
  occupation: string;
  role: string;
  experience: string;
  whyJoin: string;
  notes: string;
  confirm: boolean;
}

const INITIAL: FormData = {
  firstName: "", lastName: "", phone: "", whatsapp: "", email: "", city: "",
  country: "Pakistan", age: "", qualification: "", occupation: "", role: "",
  experience: "", whyJoin: "", notes: "", confirm: false,
};

const ROLES = ["Student", "Freelancer", "Business Owner", "Job Seeker", "Other"];

export function RegisterFormView() {
  const { navigate } = useNavStore();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormData, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const buildWhatsAppMessage = (d: FormData): string => {
    const lines = [
      "🚀 *REGISTRATION — Website & Software Development Master Batch*",
      "",
      `Name: ${d.firstName} ${d.lastName}`,
      `Phone: ${d.phone}`,
      `WhatsApp: ${d.whatsapp}`,
      `Email: ${d.email}`,
      `City: ${d.city}`,
      `Country: ${d.country}`,
      `Age: ${d.age}`,
      `Qualification: ${d.qualification}`,
      `Occupation: ${d.occupation}`,
      `I am a: ${d.role}`,
      `Previous Experience: ${d.experience}`,
      `Why I want to join: ${d.whyJoin}`,
      `Additional Notes: ${d.notes || "—"}`,
      "",
      "✅ I confirm that the above information is correct.",
    ];
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.confirm) return;
    setSubmitting(true);
    // Simulate a brief processing step for UX, then show thank-you interstitial
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const redirectToWhatsApp = () => {
    const msg = buildWhatsAppMessage(form);
    const url = buildWhatsAppLink(msg);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isInvalid =
    !form.firstName ||
    !form.lastName ||
    !form.phone ||
    !form.email ||
    !form.city ||
    !form.role ||
    !form.whyJoin ||
    !form.confirm;

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 pt-6 pb-10">
        <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative">
          <button
            onClick={() => navigate("register-details")}
            className="inline-flex items-center gap-1.5 text-sm text-blue-50/90 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Course Details
          </button>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-4 py-2 text-xs font-bold text-white mb-3">
            <Flame className="h-4 w-4 text-orange-300" />
            New Batch Starting on the 5th
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            🚀 Registration Form
          </h1>
          <p className="mt-2 text-sm sm:text-base text-blue-50/90 max-w-2xl">
            Fill in your details below. After submitting, you&apos;ll be
            redirected to WhatsApp where course fee and remaining details will
            be shared personally.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-10 sm:py-14 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thankyou"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border border-green-200 bg-green-50 p-8 sm:p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30"
                >
                  <CheckCircle2 className="h-9 w-9 text-white" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  ✅ Thank you for registering!
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-md mx-auto">
                  Course fee and remaining details will be provided personally on
                  WhatsApp. Please click <span className="font-semibold text-foreground">Continue</span> to
                  send your registration details to WhatsApp.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={redirectToWhatsApp}
                    size="lg"
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-12 px-7 font-semibold"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Continue to WhatsApp
                  </Button>
                  <Button
                    onClick={() => navigate("home")}
                    size="lg"
                    variant="outline"
                    className="border-border hover:bg-secondary h-12 px-7"
                  >
                    Back to Home
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="rounded-3xl border border-border/70 bg-card p-6 sm:p-8 shadow-sm space-y-5"
              >
                {/* Name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="First Name" required>
                    <Input value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="Ahmed" className="h-11" required />
                  </Field>
                  <Field label="Last Name" required>
                    <Input value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Ali" className="h-11" required />
                  </Field>
                </div>

                {/* Phone + WhatsApp */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Phone Number" required>
                    <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="0314 1919520" className="h-11" required />
                  </Field>
                  <Field label="WhatsApp Number" required>
                    <Input value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="0314 1919520" className="h-11" required />
                  </Field>
                </div>

                {/* Email */}
                <Field label="Email Address" required>
                  <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className="h-11" required />
                </Field>

                {/* City + Country */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="City" required>
                    <Input value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Lahore" className="h-11" required />
                  </Field>
                  <Field label="Country" required>
                    <CountrySelect
                      value={form.country}
                      onChange={(v) => set("country", v)}
                      required
                    />
                  </Field>
                </div>

                {/* Age + Qualification */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Age">
                    <Input type="number" min="10" max="100" value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="22" className="h-11" />
                  </Field>
                  <Field label="Qualification">
                    <Input value={form.qualification} onChange={(e) => set("qualification", e.target.value)} placeholder="Bachelors / Intermediate / Matric" className="h-11" />
                  </Field>
                </div>

                {/* Occupation */}
                <Field label="Occupation">
                  <Input value={form.occupation} onChange={(e) => set("occupation", e.target.value)} placeholder="Student / Job / Business" className="h-11" />
                </Field>

                {/* Role */}
                <Field label="Are You Student / Freelancer / Business Owner?" required>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => set("role", r)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                          form.role === r
                            ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-glow-blue"
                            : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </Field>

                {/* Experience */}
                <Field label="Previous Experience">
                  <Textarea value={form.experience} onChange={(e) => set("experience", e.target.value)} placeholder="Do you have any prior coding/design experience? (Optional)" rows={3} className="resize-none" />
                </Field>

                {/* Why join */}
                <Field label="Why Do You Want To Join?" required>
                  <Textarea value={form.whyJoin} onChange={(e) => set("whyJoin", e.target.value)} placeholder="Tell me your goals and why you want to join this batch." rows={3} className="resize-none" required />
                </Field>

                {/* Notes */}
                <Field label="Additional Notes">
                  <Textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Anything else you'd like to share? (Optional)" rows={2} className="resize-none" />
                </Field>

                {/* Confirm checkbox */}
                <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-border/60 bg-secondary/30 p-4">
                  <Checkbox
                    checked={form.confirm}
                    onCheckedChange={(v) => set("confirm", v === true)}
                    className="mt-0.5"
                  />
                  <span className="text-sm text-foreground leading-relaxed">
                    I confirm that the above information is correct.
                  </span>
                </label>

                {/* Submit */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={submitting || isInvalid}
                    size="lg"
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-glow-blue font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <GraduationCap className="h-5 w-5 mr-2" />
                        Submit Registration
                      </>
                    )}
                  </Button>
                  <p className="mt-3 text-xs text-muted-foreground text-center">
                    After submitting, you&apos;ll be redirected to WhatsApp. Course fee shared personally after registration.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      {children}
    </div>
  );
}
