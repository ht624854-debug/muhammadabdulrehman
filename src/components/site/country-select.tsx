"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { ChevronDown, Check, Search, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

// All internationally recognized countries
export const COUNTRIES = [
  "Pakistan", "India", "Bangladesh", "Afghanistan", "Sri Lanka", "Nepal", "Bhutan", "Maldives",
  "China", "Japan", "South Korea", "North Korea", "Mongolia", "Taiwan", "Hong Kong", "Macau",
  "Indonesia", "Malaysia", "Singapore", "Thailand", "Vietnam", "Philippines", "Cambodia", "Laos",
  "Myanmar", "Brunei", "Timor-Leste",
  "Saudi Arabia", "United Arab Emirates", "Qatar", "Kuwait", "Bahrain", "Oman", "Yemen", "Jordan",
  "Lebanon", "Syria", "Iraq", "Iran", "Israel", "Palestine", "Egypt", "Turkey",
  "United States", "Canada", "Mexico", "Greenland", "Bermuda", "Costa Rica", "Panama", "Guatemala",
  "Honduras", "El Salvador", "Nicaragua", "Belize", "Cuba", "Jamaica", "Haiti", "Dominican Republic",
  "Bahamas", "Trinidad and Tobago", "Barbados", "Saint Lucia", "Grenada", "Dominica", "Antigua and Barbuda",
  "Saint Kitts and Nevis", "Saint Vincent and the Grenadines",
  "United Kingdom", "Ireland", "Germany", "France", "Italy", "Spain", "Portugal", "Netherlands",
  "Belgium", "Switzerland", "Austria", "Sweden", "Norway", "Denmark", "Finland", "Iceland",
  "Poland", "Czech Republic", "Slovakia", "Hungary", "Romania", "Bulgaria", "Greece", "Croatia",
  "Serbia", "Slovenia", "Bosnia and Herzegovina", "Montenegro", "North Macedonia", "Albania",
  "Kosovo", "Estonia", "Latvia", "Lithuania", "Belarus", "Ukraine", "Moldova", "Russia",
  "Luxembourg", "Monaco", "Andorra", "San Marino", "Vatican City", "Liechtenstein", "Malta", "Cyprus",
  "South Africa", "Nigeria", "Kenya", "Ethiopia", "Ghana", "Uganda", "Tanzania", "Sudan", "South Sudan",
  "Rwanda", "Burundi", "Somalia", "Djibouti", "Eritrea", "DR Congo", "Republic of Congo", "Cameroon",
  "Central African Republic", "Chad", "Niger", "Mali", "Burkina Faso", "Senegal", "Gambia", "Guinea",
  "Guinea-Bissau", "Sierra Leone", "Liberia", "Côte d'Ivoire", "Togo", "Benin", "Mauritania",
  "Morocco", "Algeria", "Tunisia", "Libya", "Zambia", "Zimbabwe", "Malawi", "Mozambique", "Angola",
  "Namibia", "Botswana", "Madagascar", "Mauritius", "Seychelles", "Comoros", "Cape Verde",
  "São Tomé and Príncipe", "Gabon", "Equatorial Guinea", "Eswatini", "Lesotho", "Botswana",
  "Australia", "New Zealand", "Fiji", "Papua New Guinea", "Solomon Islands", "Vanuatu", "Samoa",
  "Tonga", "Kiribati", "Marshall Islands", "Micronesia", "Palau", "Nauru", "Tuvalu", "Cook Islands",
  "Niue", "Tuvalu",
  "Brazil", "Argentina", "Chile", "Colombia", "Peru", "Venezuela", "Ecuador", "Bolivia", "Paraguay",
  "Uruguay", "Guyana", "Suriname",
].filter((v, i, a) => a.indexOf(v) === i); // dedupe

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
}

export function CountrySelect({ value, onChange, className, required }: CountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => c.toLowerCase().includes(q));
  }, [query]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-11 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background text-left",
          "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          !value && "text-muted-foreground"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 truncate">
          <Globe className="h-4 w-4 text-primary shrink-0" />
          <span className={cn(!value && "text-muted-foreground")}>{value || "Select country..."}</span>
        </span>
        <ChevronDown className={cn("h-4 w-4 opacity-50 shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-lg overflow-hidden">
          {/* Search input */}
          <div className="relative border-b border-border">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search countries..."
              className="w-full bg-transparent pl-9 pr-3 py-2.5 text-sm outline-none"
              autoFocus
            />
          </div>
          {/* Options */}
          <div className="max-h-52 overflow-y-auto">
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => {
                    onChange(c);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={cn(
                    "flex w-full items-center justify-between px-3 py-2 text-sm text-left hover:bg-secondary transition-colors",
                    c === value && "bg-primary/10 text-primary font-medium"
                  )}
                >
                  <span className="truncate">{c}</span>
                  {c === value && <Check className="h-4 w-4 text-primary shrink-0" />}
                </button>
              ))
            ) : (
              <div className="px-3 py-4 text-sm text-muted-foreground text-center">
                No country found
              </div>
            )}
          </div>
        </div>
      )}
      {required && <input type="hidden" name="country" value={value} required />}
    </div>
  );
}
