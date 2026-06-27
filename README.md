# Abdulrehman Abid Digital Studio

> **Premium Digital Agency & Training Platform** by Muhammad Abdulrehman Abid
>
> Transform Your Ideas Into Stunning Digital Experiences

A modern, fully responsive, conversion-focused website for a digital agency offering website development, Shopify stores, software development, graphic design, AI image creation, branding, and a professional **Website & Software Development Master Batch** training program — targeting the Pakistan market.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4**, **shadcn/ui**, and **Framer Motion**. 100% frontend — no backend, no database. Ready to deploy on **Netlify Free Hosting**.

---

## Table of Contents

1. [Project Introduction](#project-introduction)
2. [Folder Structure](#folder-structure)
3. [Technologies Used](#technologies-used)
4. [Installation Steps](#installation-steps)
5. [Development Commands](#development-commands)
6. [Build Commands](#build-commands)
7. [Deployment Steps](#deployment-steps)
8. [Customization Guide](#customization-guide)
9. [Image Replacement Guide](#image-replacement-guide)
10. [Logo Replacement Guide](#logo-replacement-guide)
11. [Contact Information](#contact-information)
12. [Troubleshooting](#troubleshooting)

---

## Project Introduction

This is a premium digital services marketplace and training platform for **Muhammad Abdulrehman Abid**, a professional digital creator based in Lahore, Pakistan. The website features:

- **Hero section** with profile image and animated service tags
- **Registration batch section** for the Website & Software Development Master Batch with a smart countdown timer
- **53 services** across 8 categories with premium thumbnail images
- **Service detail pages** with 4-image galleries, features, benefits, FAQs, and WhatsApp inquiry
- **Portfolio** with category filters
- **Custom pricing** (no fixed prices — quotes via WhatsApp)
- **About** page with skills, mission, vision, and experience
- **Contact** form that redirects to WhatsApp (frontend-only, no backend)
- **Registration form** (14 fields) that redirects to WhatsApp with all data
- **Live statistics** with animated counters and simulated live visitors
- **10 testimonials** in an auto-sliding slider
- **Infinite marquee** of 32 services
- **Social links**: TikTok, Instagram, Facebook, LinkedIn
- **Smart countdown timer** (monthly 5th + 2-day open window, auto-repeating)
- Fully responsive on mobile, tablet, and desktop
- Blue & White premium theme with glassmorphism and smooth animations

---

## Folder Structure

```
abdulrehman-abid-digital-studio/
├── public/                          # Static assets served directly
│   ├── images/                      # All website images
│   │   ├── profile/                 # Muhammad Abdulrehman Abid's photos
│   │   │   ├── profile-square.jpg   # Navbar & footer profile image
│   │   │   ├── hero-portrait.jpg    # Hero section profile image
│   │   │   ├── about.jpg            # About section profile image
│   │   │   └── watermark.jpg        # Portfolio watermark
│   │   ├── services/                # 32 service category images (4 per category)
│   │   ├── hero.jpg                 # Hero background texture
│   │   ├── about.jpg                # (legacy)
│   │   └── ...                      # Other service thumbnails
│   ├── favicon-32.png               # Browser tab favicon (profile image)
│   ├── apple-touch-icon.png         # Apple touch icon
│   ├── icon-192.png                 # PWA icon 192x192
│   ├── icon-512.png                 # PWA icon 512x512
│   ├── site.webmanifest             # PWA manifest
│   ├── logo.svg                     # Default logo
│   ├── maa-logo.svg                 # MAA brand logo (with wordmark)
│   ├── maa-mark.svg                 # MAA icon-only mark
│   ├── robots.txt                   # SEO crawler instructions
│   └── sitemap.xml                  # SEO sitemap
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── globals.css              # Global styles, theme variables, utilities
│   │   ├── layout.tsx               # Root layout (metadata, fonts, toaster)
│   │   └── page.tsx                 # Main page (SPA view router)
│   │
│   ├── components/
│   │   ├── ui/                      # shadcn/ui component library (60+ components)
│   │   │   ├── accordion.tsx        # Accordion (FAQs)
│   │   │   ├── button.tsx           # Button component
│   │   │   ├── card.tsx             # Card component
│   │   │   ├── input.tsx            # Input field
│   │   │   ├── textarea.tsx         # Textarea field
│   │   │   ├── label.tsx            # Label component
│   │   │   ├── badge.tsx            # Badge component
│   │   │   ├── checkbox.tsx         # Checkbox component
│   │   │   ├── select.tsx           # Select dropdown
│   │   │   ├── dialog.tsx           # Modal dialog
│   │   │   ├── tooltip.tsx          # Tooltip
│   │   │   ├── sonner.tsx           # Toast notifications
│   │   │   ├── toaster.tsx          # Toast container
│   │   │   └── ...                  # (50+ more UI primitives)
│   │   │
│   │   ├── site/                    # Site-specific reusable components
│   │   │   ├── navbar.tsx           # Sticky glassmorphism navbar
│   │   │   ├── footer.tsx           # Footer with links & social
│   │   │   ├── whatsapp-float.tsx   # Floating WhatsApp button
│   │   │   ├── section-heading.tsx  # Reusable section heading
│   │   │   ├── service-card.tsx     # Daraz-style service card
│   │   │   ├── social-icons.tsx     # TikTok/Instagram/Facebook/LinkedIn icons
│   │   │   ├── countdown-timer.tsx  # Smart monthly countdown timer
│   │   │   ├── country-select.tsx   # Searchable country dropdown
│   │   │   └── live-stats.tsx       # Animated statistics counters
│   │   │
│   │   ├── sections/                # Homepage sections
│   │   │   ├── hero.tsx             # Hero section with profile image
│   │   │   └── registration-batch.tsx # Training batch registration section
│   │   │
│   │   └── views/                   # Page views (SPA routing)
│   │       ├── home-view.tsx        # Homepage
│   │       ├── services-view.tsx    # Services marketplace
│   │       ├── service-details-view.tsx # Individual service page
│   │       ├── portfolio-view.tsx   # Portfolio with filters
│   │       ├── pricing-view.tsx     # Custom pricing plans
│   │       ├── about-view.tsx       # About Muhammad Abdulrehman Abid
│   │       ├── contact-view.tsx     # Contact form (WhatsApp redirect)
│   │       ├── register-details-view.tsx # Course details page
│   │       └── register-form-view.tsx    # Registration form (WhatsApp redirect)
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── use-mobile.ts            # Detect mobile viewport
│   │   └── use-toast.ts             # Toast hook
│   │
│   └── lib/                         # Library & utilities
│       ├── constants.ts             # Site config (WhatsApp, social, batch date)
│       ├── data.ts                  # All services, testimonials, pricing data
│       ├── store.ts                 # Zustand navigation store (SPA routing)
│       └── utils.ts                 # cn() utility (clsx + tailwind-merge)
│
├── .env.example                     # Environment variable template
├── .gitignore                       # Git ignore rules
├── components.json                  # shadcn/ui config
├── eslint.config.mjs                # ESLint configuration
├── netlify.toml                     # Netlify deployment config
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies & scripts
├── postcss.config.mjs               # PostCSS config (Tailwind)
├── README.md                        # This file
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
└── next-env.d.ts                    # Next.js type definitions
```

---

## Technologies Used

### Languages
- **TypeScript** — Primary language (type-safe JavaScript)
- **JavaScript (ES6+)** — Runtime
- **CSS3** — Styling (via Tailwind)
- **HTML5** — Markup (generated by Next.js)
- **JSON** — Configuration files
- **Markdown** — Documentation (README)

### Frameworks & Libraries
- **Next.js 16** — React framework (App Router, static export)
- **React 19** — UI library
- **Tailwind CSS 4** — Utility-first CSS framework
- **shadcn/ui** — Component library (New York style)
- **Framer Motion** — Animations & transitions
- **Zustand** — Client state management (SPA navigation)
- **Lucide React** — Icon library
- **React Hook Form** — Form handling
- **Zod** — Schema validation
- **clsx + tailwind-merge** — Class name utilities
- **Sonner** — Toast notifications
- **date-fns** — Date utilities

### Styling
- **Tailwind CSS 4** with CSS custom properties for theming
- shadcn/ui design system (New York style)
- Glassmorphism utilities
- Custom animations (blob, float, marquee)
- Blue (#0066FF) & White premium theme

---

## Installation Steps

### Prerequisites
- **Node.js 18+** (recommended: Node.js 20 LTS)
- **npm** (comes with Node.js) or **bun**

### Step 1: Install Dependencies

```bash
# Using npm (recommended for Netlify)
npm install

# Or using bun (faster)
bun install
```

### Step 2: Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

---

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run lint` | Run ESLint to check code quality |
| `npm run build` | Build production static site (outputs to `/out`) |
| `npm run start` | Start production server (for non-static use) |

---

## Build Commands

```bash
# Build the static site
npm run build
```

This runs `next build` with `output: "export"` configured in `next.config.ts`, generating a fully static site in the **`/out`** directory. No server is required — just static HTML, CSS, and JavaScript files.

---

## Deployment Steps

### Deploy on Netlify (Recommended)

This project is pre-configured for Netlify with `netlify.toml`.

#### Option A: Drag & Drop (Fastest)

1. Run `npm run build` locally
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the **`out`** folder onto the Netlify dashboard
4. Your site is live!

#### Option B: Git-based (Auto-deploy)

1. Push this project to a GitHub repository
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**
3. Connect your GitHub repository
4. Netlify will auto-detect the settings from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
5. Click **Deploy site**
6. Every push to `main` will auto-deploy

#### Netlify Configuration (already in `netlify.toml`)

```toml
[build]
  command = "npm run build"
  publish = "out"

[build.environment]
  NODE_VERSION = "20"
```

No environment variables are needed — this is a 100% frontend-only static site.

### Deploy on Vercel

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js — just click **Deploy**

### Deploy on Any Static Host

Run `npm run build`, then upload the contents of the `out/` folder to any static host (GitHub Pages, Cloudflare Pages, S3, etc.).

---

## Customization Guide

### Change WhatsApp Number

Edit `src/lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  whatsappNumber: "923141919520",  // ← Change this (international format, no +)
  phoneDisplay: "0314 1919520",    // ← Display format
  ...
};
```

### Change Social Media Links

Edit `src/lib/constants.ts` → `SITE_CONFIG.social`:

```typescript
social: {
  tiktok: "https://www.tiktok.com/@abdulrehmanabid_1...",
  instagram: "https://www.instagram.com/abdulrehmanabid_1...",
  facebook: "https://www.facebook.com/share/...",
  linkedin: "https://www.linkedin.com/in/...",
},
```

### Change Batch Date

Edit `src/lib/constants.ts` → `BATCH_CONFIG`:

```typescript
export const BATCH_CONFIG = {
  batchDateDisplay: "5th July",        // ← Change this
  batchDateShort: "5th July",          // ← Change this
  batchStartsLabel: "New Batch Starting on 5th July", // ← Change this
} as const;
```

### Change Email & Location

Edit `src/lib/constants.ts` → `SITE_CONFIG`:

```typescript
email: "hello@abdulrehmanabid.studio",
location: "Lahore, Pakistan",
```

### Add/Remove Services

Edit `src/lib/data.ts` → `SERVICES` array. Each service has:
- `slug`, `name`, `category`, `tagline`
- `shortDescription`, `detailedDescription`
- `icon`, `gradient`, `features`, `benefits`, `faqs`
- `featured` (shows on homepage), `thumbnail`, `galleryImages`

### Change Pricing Plans

Edit `src/lib/data.ts` → `PRICING_PLANS` array. Plans have **no prices** — only features and a "Get Custom Quote" CTA.

### Change Testimonials

Edit `src/lib/data.ts` → `TESTIMONIALS` array.

### Change Theme Colors

Edit `src/app/globals.css` → `:root` CSS variables:

```css
:root {
  --primary: oklch(0.546 0.239 264);   /* Blue #0066FF */
  --background: oklch(0.995 0.003 250); /* White */
  ...
}
```

### Change Countdown Timer Logic

Edit `src/components/site/countdown-timer.tsx` → `getRegistrationState()` function. Currently:
- Counts to the **5th** of every month
- Opens registration on the **5th & 6th** (2 days)
- Closes on the **7th**, repeats next month

---

## Image Replacement Guide

### Replace Profile Photos

Replace these files (keep the same names and paths):

| File | Used In | Recommended Size |
|------|---------|-----------------|
| `public/images/profile/profile-square.jpg` | Navbar, Footer | 800×800 px |
| `public/images/profile/hero-portrait.jpg` | Hero section | 900×1100 px |
| `public/images/profile/about.jpg` | About section | 1000×1000 px |
| `public/images/profile/watermark.jpg` | Portfolio watermark | 300×300 px |

### Replace Service Images

Service images are in `public/images/services/`, organized by category prefix:
- `web-dev-1.jpg` to `web-dev-4.jpg` — Web & Software Development
- `ecommerce-1.jpg` to `ecommerce-4.jpg` — E-Commerce Solutions
- `design-1.jpg` to `design-4.jpg` — Graphic Design & Branding
- `ai-1.jpg` to `ai-4.jpg` — AI Image & Creative
- `marketing-1.jpg` to `marketing-4.jpg` — Digital Marketing
- `video-1.jpg` to `video-4.jpg` — Video & Content
- `tech-1.jpg` to `tech-4.jpg` — Technical & Business
- `other-1.jpg` to `other-4.jpg` — Other Services

Replace these files with your own (keep the same names). Recommended size: **1024×1024 px**, JPEG format.

### Replace Favicon

Replace these files (generated from the profile image):
- `public/favicon-32.png` (32×32)
- `public/apple-touch-icon.png` (180×180)
- `public/icon-192.png` (192×192)
- `public/icon-512.png` (512×512)

---

## Logo Replacement Guide

### Logo Files

| File | Description |
|------|-------------|
| `public/logo.svg` | Default Z.ai logo (can be replaced) |
| `public/maa-logo.svg` | MAA brand logo with wordmark ("Abdulrehman Abid / DIGITAL STUDIO") |
| `public/maa-mark.svg` | MAA icon-only mark (gradient tile with "MAA") |

### Where Logos Are Used

- **Navbar**: Profile image + "Abdulrehman Abid / Digital Studio" text wordmark
- **Footer**: Profile image + "Abdulrehman Abid / DIGITAL STUDIO" text wordmark

To use the SVG logo instead of text, edit `src/components/site/navbar.tsx` and `src/components/site/footer.tsx`.

---

## Contact Information

| Field | Value |
|-------|-------|
| **Name** | Muhammad Abdulrehman Abid |
| **Role** | Professional Digital Creator |
| **WhatsApp** | 0314 1919520 |
| **WhatsApp Link** | [https://wa.me/923141919520](https://wa.me/923141919520) |
| **Email** | hello@abdulrehmanabid.studio |
| **Location** | Lahore, Pakistan |
| **TikTok** | [@abdulrehmanabid_1](https://www.tiktok.com/@abdulrehmanabid_1) |
| **Instagram** | [@abdulrehmanabid_1](https://www.instagram.com/abdulrehmanabid_1) |
| **Facebook** | [Abdulrehman Abid](https://www.facebook.com/share/1CiAvtadB1/) |
| **LinkedIn** | [hero-abdulrehman](https://www.linkedin.com/in/hero-abdulrehman-733921413) |

All contact details are centralized in `src/lib/constants.ts`.

---

## Troubleshooting

### `npm run build` fails

- Ensure Node.js 18+ is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for lint errors: `npm run lint`

### Images not showing

- Verify images are in the `public/images/` folder
- Image paths in code start with `/images/...` (relative to `public/`)
- Check file names match exactly (case-sensitive)

### WhatsApp links not working

- Verify `whatsappNumber` in `src/lib/constants.ts` is in international format (no `+`, no spaces)
- Example: `923141919520` (not `+92 314 1919520`)

### Countdown timer shows wrong status

- The timer counts to the **5th of every month**
- Registration is "open" only on the **5th and 6th**
- It's "closed" (counting down) on all other days
- This is automatic — no manual editing needed

### Netlify deploy fails

- Check `netlify.toml` exists with `publish = "out"`
- Ensure `npm run build` succeeds locally first
- Verify Node version is 20 in Netlify settings

### Mobile layout issues

- All pages are tested at 390px width (iPhone)
- If you see overflow, check for elements wider than viewport
- Use Chrome DevTools mobile view to debug

### Changes not appearing

- Hard refresh browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
- Delete `.next` folder: `rm -rf .next`
- Restart dev server: `npm run dev`

---

## License

This project is proprietary. All rights reserved by Muhammad Abdulrehman Abid.

---

## Final Notes

- ✅ 100% Frontend-only (no backend, no database)
- ✅ Static export ready for Netlify Free Hosting
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ SEO optimized (metadata, sitemap, robots.txt, semantic HTML)
- ✅ Accessible (ARIA labels, keyboard navigation, alt text)
- ✅ Fast loading (lazy images, optimized fonts, static generation)
- ✅ Premium Blue & White theme with glassmorphism
- ✅ Smooth animations with Framer Motion

**Built with passion & precision by Muhammad Abdulrehman Abid.**
