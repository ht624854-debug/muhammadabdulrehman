export const SITE_CONFIG = {
  name: "Abdulrehman Abid Digital Studio",
  shortName: "AA Digital Studio",
  owner: "Muhammad Abdulrehman Abid",
  role: "Professional Digital Creator",
  // WhatsApp number in international format without + or spaces
  whatsappNumber: "923141919520",
  email: "hello@abdulrehmanabid.studio",
  phoneDisplay: "0314 1919520",
  location: "Lahore, Pakistan",
  tagline: "Transform Your Ideas Into Stunning Digital Experiences",
  social: {
    tiktok: "https://www.tiktok.com/@abdulrehmanabid_1?_r=1&_t=ZS-97YhCVhxFUO",
    instagram: "https://www.instagram.com/abdulrehmanabid_1?igsh=MTN5cXB0azJyMG0w",
    facebook: "https://www.facebook.com/share/1CiAvtadB1/",
    linkedin:
      "https://www.linkedin.com/in/hero-abdulrehman-733921413?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
};

// ============================================================
// BATCH CONFIG — edit these values to update batch info site-wide
// ============================================================
export const BATCH_CONFIG = {
  // Display date shown across the site (e.g. "5th July")
  batchDateDisplay: "5th July",
  // Short label used in badges / countdown copy
  batchDateShort: "5th July",
  // Full sentence used in registration sections
  batchStartsLabel: "New Batch Starting on 5th July",
} as const;

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

// Social media links as an array for easy iteration in nav/footer/contact
export const SOCIAL_LINKS = [
  { name: "TikTok", href: SITE_CONFIG.social.tiktok, key: "tiktok" as const },
  { name: "Instagram", href: SITE_CONFIG.social.instagram, key: "instagram" as const },
  { name: "Facebook", href: SITE_CONFIG.social.facebook, key: "facebook" as const },
  { name: "LinkedIn", href: SITE_CONFIG.social.linkedin, key: "linkedin" as const },
] as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Abdulrehman! I'm interested in your digital services. Can we discuss my project?";
