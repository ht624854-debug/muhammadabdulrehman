import {
  Code2, AppWindow, Server, Smartphone, Plug, Wrench,
  ShoppingBag, Store, ShoppingCart, ListChecks, Gauge, PackageCheck,
  PenTool, Fingerprint, Share2, Megaphone, FileImage, CreditCard, Package, Tag, LayoutDashboard,
  Sparkles, UserCircle, Lightbulb, Megaphone as Mega, Image as ImageIcon, Wand2, Palette, Layers, Eraser,
  TrendingUp, BarChart3, Search, Rocket, LineChart,
  Film, Clapperboard, Youtube, Clapperboard as Shorts, Video, Youtube as Yt,
  Globe, ServerCog, ShieldCheck, DatabaseBackup, AtSign, Bot, Headphones,
  Presentation, Building2, BookOpen, FileText, Image as Img, Wand,
  type LucideIcon,
} from "lucide-react";

// ---------- Types ----------
export type ServiceCategory =
  | "Web & Software Development"
  | "E-Commerce Solutions"
  | "Graphic Design & Branding"
  | "AI Image & Creative Solutions"
  | "Digital Marketing & Growth"
  | "Video & Content Services"
  | "Technical & Business Solutions"
  | "Other Services";

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  icon: LucideIcon;
  gradient: string;
  features: string[];
  benefits: string[];
  faqs: Faq[];
  featured: boolean;
  thumbnail: string;
  galleryImages: string[];
}

export interface CategoryMeta {
  name: ServiceCategory;
  shortLabel: string;
  icon: LucideIcon;
  gradient: string;
  description: string;
}

// ---------- Category metadata ----------
export const CATEGORIES: CategoryMeta[] = [
  {
    name: "Web & Software Development",
    shortLabel: "Web & Software",
    icon: Code2,
    gradient: "from-blue-600 to-cyan-400",
    description: "Custom websites, web apps, software & mobile solutions built to scale your business.",
  },
  {
    name: "E-Commerce Solutions",
    shortLabel: "E-Commerce",
    icon: ShoppingBag,
    gradient: "from-emerald-500 to-teal-400",
    description: "Shopify, Daraz & full online stores that turn visitors into paying customers.",
  },
  {
    name: "Graphic Design & Branding",
    shortLabel: "Design & Branding",
    icon: PenTool,
    gradient: "from-pink-500 to-rose-400",
    description: "Logos, brand identity, packaging & print designs that make your brand unforgettable.",
  },
  {
    name: "AI Image & Creative Solutions",
    shortLabel: "AI Creative",
    icon: Sparkles,
    gradient: "from-fuchsia-500 to-purple-400",
    description: "AI-generated images, portraits, concepts & creative visuals for modern marketing.",
  },
  {
    name: "Digital Marketing & Growth",
    shortLabel: "Marketing & Growth",
    icon: TrendingUp,
    gradient: "from-amber-500 to-orange-400",
    description: "SEO, social media marketing & growth strategies that bring real customers.",
  },
  {
    name: "Video & Content Services",
    shortLabel: "Video & Content",
    icon: Film,
    gradient: "from-red-500 to-pink-400",
    description: "Video editing, reels, motion graphics & YouTube content that captures attention.",
  },
  {
    name: "Technical & Business Solutions",
    shortLabel: "Tech & Business",
    icon: Globe,
    gradient: "from-slate-600 to-blue-400",
    description: "Domain, hosting, security, automation & technical support for peace of mind.",
  },
  {
    name: "Other Services",
    shortLabel: "More Services",
    icon: Presentation,
    gradient: "from-violet-500 to-indigo-400",
    description: "Presentations, company profiles, brochures & custom design services.",
  },
];

// ---------- Image pools per category (4 unique images per category) ----------
const CAT = (prefix: string) =>
  [1, 2, 3, 4].map((i) => `/images/services/${prefix}-${i}.jpg`);

const CATEGORY_GALLERY: Record<ServiceCategory, string[]> = {
  "Web & Software Development": CAT("web-dev"),
  "E-Commerce Solutions": CAT("ecommerce"),
  "Graphic Design & Branding": CAT("design"),
  "AI Image & Creative Solutions": CAT("ai"),
  "Digital Marketing & Growth": CAT("marketing"),
  "Video & Content Services": CAT("video"),
  "Technical & Business Solutions": CAT("tech"),
  "Other Services": CAT("other"),
};

// Primary thumbnail per category (first gallery image)
const CATEGORY_THUMB: Record<ServiceCategory, string> = Object.fromEntries(
  (Object.keys(CATEGORY_GALLERY) as ServiceCategory[]).map((k) => [k, CATEGORY_GALLERY[k][0]])
) as Record<ServiceCategory, string>;

// ---------- FAQ + Benefit generators per category ----------
type FaqGen = (name: string) => Faq[];
type BenefitGen = (name: string) => string[];

const CATEGORY_FAQS: Record<ServiceCategory, FaqGen> = {
  "Web & Software Development": (n) => [
    { q: `How long does ${n.toLowerCase()} take?`, a: "Most projects are delivered within 5–15 days depending on complexity. I share a clear timeline before we start and keep you updated at every stage." },
    { q: "Will my website be mobile responsive?", a: "Yes. Every project I build is fully responsive and tested across mobile, tablet, and desktop devices — essential for the Pakistani market where most users browse on phones." },
    { q: "Do you provide support after delivery?", a: "Absolutely. I offer free support after handover and affordable maintenance packages so your product stays fast, secure, and up to date." },
  ],
  "E-Commerce Solutions": (n) => [
    { q: `Can you set up ${n.toLowerCase()} for my shop in Pakistan?`, a: "Yes. I work with Pakistani shops, brands and sellers across Shopify, Daraz and custom stores — including local payment and COD setup." },
    { q: "Will my store be ready to accept orders?", a: "Yes. Your store will be fully configured with products, payment methods, COD, shipping and a checkout that converts — ready to launch." },
    { q: "Do you help with product listings?", a: "Definitely. I handle product upload, optimization, images and descriptions so your catalogue looks professional and ranks well." },
  ],
  "Graphic Design & Branding": (n) => [
    { q: `How many concepts do I get for ${n.toLowerCase()}?`, a: "You receive multiple initial concepts and unlimited revisions until you are 100% happy with the final result." },
    { q: "Will I get the source files?", a: "Yes. All final designs come with editable source files and print/digital-ready formats so you can use them anywhere." },
    { q: "Do you understand Pakistani brand styles?", a: "Yes. I design for local and international brands, blending modern aesthetics with cultural relevance that resonates with Pakistani audiences." },
  ],
  "AI Image & Creative Solutions": (n) => [
    { q: `What can I use ${n.toLowerCase()} for?`, a: "AI visuals are perfect for marketing campaigns, social media, ads, branding concepts and creative content — commercial usage rights included." },
    { q: "Are the results unique?", a: "Yes. Every output is custom-generated for you with refined prompts and post-processing — never reused stock imagery." },
    { q: "How fast is delivery?", a: "Most AI creative projects are delivered within 24–72 hours, depending on the number of images and complexity." },
  ],
  "Digital Marketing & Growth": (n) => [
    { q: `Can ${n.toLowerCase()} help my local business in Pakistan?`, a: "Yes. My strategies are built for Pakistani businesses — targeting local audiences on Facebook, Instagram, Google and beyond to bring real enquiries." },
    { q: "How soon will I see results?", a: "Paid campaigns can show results in days, while SEO and organic growth typically build over 1–3 months. I share transparent reports throughout." },
    { q: "Do you manage everything for me?", a: "Yes. From strategy to content, posting, ads and reporting — I handle the full process so you can focus on running your business." },
  ],
  "Video & Content Services": (n) => [
    { q: `What types of ${n.toLowerCase()} do you edit?`, a: "Reels, Shorts, YouTube videos, promos, ads and motion graphics — optimised for each platform's format and audience." },
    { q: "Do you add captions and music?", a: "Yes. I include captions, sound design, transitions and branding to make your content scroll-stopping and professional." },
    { q: "How fast can you deliver?", a: "Short-form content is usually delivered within 24–48 hours. Larger projects carry a clear timeline agreed upfront." },
  ],
  "Technical & Business Solutions": (n) => [
    { q: `Do you offer ${n.toLowerCase()} for existing websites?`, a: "Yes. I work with both new and existing websites — setting up, securing and maintaining what you already have." },
    { q: "Are these services suitable for small businesses?", a: "Absolutely. My technical packages are designed for Pakistani startups, shops and SMEs — affordable and reliable." },
    { q: "Do you provide ongoing support?", a: "Yes. I offer monthly maintenance and support plans so your systems stay secure, backed up and running smoothly." },
  ],
  "Other Services": (n) => [
    { q: `Can you customise ${n.toLowerCase()} for my brand?`, a: "Yes. Every deliverable is tailored to your brand, audience and goals — no templates, fully custom work." },
    { q: "Will I get editable files?", a: "Yes. You receive editable source files plus ready-to-use exports for print and digital." },
    { q: "How many revisions are included?", a: "Unlimited revisions until you are fully satisfied with the final design." },
  ],
};

const CATEGORY_BENEFITS: Record<ServiceCategory, BenefitGen> = {
  "Web & Software Development": (n) => [
    `${n} built to load fast and rank well on Google`,
    "Fully responsive across all devices",
    "Scalable architecture that grows with your business",
    "Secure, maintainable & well-documented code",
  ],
  "E-Commerce Solutions": (n) => [
    `${n} designed to convert visitors into buyers`,
    "Local payment & COD support for Pakistan",
    "Mobile-first shopping experience",
    "Easy to manage products, orders & inventory",
  ],
  "Graphic Design & Branding": (n) => [
    `${n} that builds instant trust & recognition`,
    "Premium, modern & memorable visuals",
    "Consistent brand identity across every touchpoint",
    "Print & digital ready source files included",
  ],
  "AI Image & Creative Solutions": (n) => [
    `${n} that makes your brand stand out`,
    "Unique, custom-generated creative assets",
    "Commercial usage rights included",
    "Fast turnaround for campaigns & content",
  ],
  "Digital Marketing & Growth": (n) => [
    `${n} that brings real, targeted customers`,
    "Data-driven strategy with transparent reporting",
    "Optimised for Pakistani audiences & platforms",
    "More enquiries, calls and sales for your business",
  ],
  "Video & Content Services": (n) => [
    `${n} engineered to stop the scroll`,
    "Platform-optimised formats (Reels, Shorts, YouTube)",
    "Professional captions, sound & branding",
    "Fast delivery for consistent content",
  ],
  "Technical & Business Solutions": (n) => [
    `${n} that keeps your business online & secure`,
    "Affordable packages for SMEs & startups",
    "Reliable setup with best-practice security",
    "Ongoing support & maintenance available",
  ],
  "Other Services": (n) => [
    `${n} tailored to your brand & goals`,
    "Premium, professional & fully custom",
    "Unlimited revisions until you're satisfied",
    "Editable source files included",
  ],
};

// Helper to build a service entry concisely
function svc(
  slug: string,
  name: string,
  category: ServiceCategory,
  icon: LucideIcon,
  gradient: string,
  tagline: string,
  shortDescription: string,
  detailedDescription: string,
  features: string[],
  featured = false
): Service {
  return {
    slug, name, category, icon, gradient, tagline, shortDescription, detailedDescription,
    features,
    benefits: CATEGORY_BENEFITS[category](name),
    faqs: CATEGORY_FAQS[category](name),
    featured,
    thumbnail: CATEGORY_THUMB[category],
    galleryImages: CATEGORY_GALLERY[category],
  };
}

// ---------- All Services (53) ----------
export const SERVICES: Service[] = [
  // ===== Web & Software Development (6) =====
  svc("website-development", "Website Development", "Web & Software Development", Code2, "from-blue-600 to-cyan-400",
    "Custom, fast & SEO-ready websites",
    "Blazing-fast, SEO-friendly custom websites that give your business a premium online presence.",
    "I design and develop fully custom, responsive websites using modern frameworks like Next.js and React. Every site is optimized for speed, SEO and conversions — giving Pakistani businesses a professional online presence that loads instantly and looks stunning on every device. From landing pages to multi-page corporate sites, I handle everything from concept to launch.",
    ["Custom Design", "Mobile Responsive", "Fast Loading", "SEO Friendly", "Unlimited Revisions", "Modern UI/UX"], true),
  svc("web-applications", "Web Applications", "Web & Software Development", AppWindow, "from-violet-500 to-purple-400",
    "Scalable web apps & dashboards",
    "Scalable, secure web apps and dashboards with real-time features and clean architecture.",
    "From SaaS platforms to custom dashboards and portals, I build robust web applications with secure authentication, scalable databases and real-time features. Built on modern stacks like Next.js, Prisma and TypeScript, my web apps are maintainable, performant and ready to grow with your business.",
    ["Scalable Architecture", "Secure Authentication", "Real-time Features", "API Integration", "Database Design", "Modern UI/UX"]),
  svc("custom-software", "Custom Software", "Web & Software Development", Server, "from-slate-600 to-blue-400",
    "Tailored software solutions",
    "Custom software, automation tools and integrations built to match your exact workflow.",
    "Need a solution off-the-shelf software can't provide? I build tailored software, automation scripts and system integrations that streamline operations for Pakistani businesses. From booking systems to inventory management, I deliver reliable software built to your exact specifications.",
    ["Custom Logic", "Automation Ready", "Scalable Code", "API Integration", "Documentation", "Ongoing Support"]),
  svc("mobile-app-development", "Mobile App Development", "Web & Software Development", Smartphone, "from-cyan-500 to-blue-400",
    "iOS & Android mobile apps",
    "Modern, high-performance mobile apps with professional UI/UX for iOS and Android.",
    "I design and develop modern mobile applications with smooth UX, clean code and offline-ready features. Whether you need a customer app, service booking platform or internal tool, I deliver apps that feel premium and perform flawlessly across iOS and Android devices.",
    ["iOS & Android", "Professional UI/UX", "Offline Support", "Push Notifications", "API Integration", "App Store Ready"]),
  svc("api-development", "API Development", "Web & Software Development", Plug, "from-indigo-500 to-blue-400",
    "Secure & documented APIs",
    "Secure, well-documented REST & GraphQL APIs to power your apps and integrations.",
    "I build secure, scalable APIs (REST & GraphQL) with authentication, rate limiting and clear documentation. Perfect for connecting mobile apps, websites and third-party services — built to handle real-world traffic with best-practice security.",
    ["REST & GraphQL", "Secure Auth", "Rate Limiting", "Clear Docs", "Versioned", "High Performance"]),
  svc("maintenance-support", "Maintenance & Support", "Web & Software Development", Wrench, "from-blue-500 to-cyan-400",
    "Keep your site fast & secure",
    "Ongoing maintenance, updates and technical support to keep your digital products healthy.",
    "Keep your website or app fast, secure and up to date with my maintenance and support plans. I handle updates, backups, security patches, bug fixes and performance tuning — so you can focus on your business while I keep everything running smoothly.",
    ["Regular Updates", "Security Patches", "Daily Backups", "Bug Fixes", "Performance Tuning", "Priority Support"]),

  // ===== E-Commerce Solutions (6) =====
  svc("shopify-store-creation", "Shopify Store Creation", "E-Commerce Solutions", ShoppingBag, "from-emerald-500 to-teal-400",
    "High-converting Shopify stores",
    "Complete Shopify stores with custom themes, apps and conversion-focused design.",
    "Launch a profitable Shopify store that converts visitors into customers. I build custom Shopify themes, optimize product pages, set up payments (including local options), configure apps and craft a seamless shopping experience. Perfect for Pakistani brands ready to sell online locally and internationally.",
    ["Custom Theme", "Mobile Responsive", "Conversion Optimized", "App Integration", "Payment Setup", "Modern UI/UX"], true),
  svc("daraz-store-setup", "Daraz Store Setup", "E-Commerce Solutions", Store, "from-orange-500 to-amber-400",
    "Optimized Daraz storefronts",
    "Complete Daraz store setup, listings & optimization to boost your sales on Pakistan's #1 marketplace.",
    "Start selling on Pakistan's biggest marketplace with a fully optimized Daraz store. I handle store registration, product listings, keyword-optimized titles, attractive descriptions, images and pricing strategy — so your products rank higher and sell more on Daraz.",
    ["Store Registration", "Product Listings", "Keyword Optimization", "Image Editing", "Pricing Strategy", "Daraz Ads"]),
  svc("ecommerce-websites", "E-Commerce Websites", "E-Commerce Solutions", ShoppingCart, "from-emerald-600 to-cyan-400",
    "Custom online stores",
    "Custom e-commerce websites with full shopping cart, payments and inventory management.",
    "Beyond Shopify, I build fully custom e-commerce websites with cart, checkout, payments, COD, shipping, inventory and order management — tailored to your business model. Ideal for Pakistani businesses that need more flexibility than a hosted platform offers.",
    ["Custom Cart", "Local Payments + COD", "Inventory Management", "Order Tracking", "Shipping Setup", "Admin Dashboard"]),
  svc("product-listing-management", "Product Listing Management", "E-Commerce Solutions", ListChecks, "from-teal-500 to-emerald-400",
    "Professional product catalogs",
    "Professional product upload, optimization and catalog management for your online store.",
    "I manage your entire product catalog — uploads, SEO-friendly titles, descriptions, images, variants and pricing — across Shopify, Daraz, WooCommerce and more. Keep your store organized, professional and conversion-ready without the hassle.",
    ["Bulk Upload", "SEO Titles", "Image Editing", "Variant Setup", "Pricing Updates", "Catalog Cleanup"]),
  svc("store-optimization", "Store Optimization", "E-Commerce Solutions", Gauge, "from-green-500 to-teal-400",
    "More sales from your store",
    "Speed, conversion and SEO optimization to maximize sales from your existing store.",
    "Already have a store but not enough sales? I audit and optimize your store for speed, conversions and SEO — fixing checkout friction, improving product pages, boosting load times and lifting your search rankings to turn more visitors into buyers.",
    ["Speed Boost", "CRO Audit", "SEO Fix", "Checkout Flow", "Mobile Fix", "Analytics Setup"]),
  svc("complete-online-solutions", "Complete Online Solutions", "E-Commerce Solutions", PackageCheck, "from-emerald-500 to-blue-400",
    "End-to-end e-commerce",
    "End-to-end online business setup — store, marketing, payments, logistics & support.",
    "A complete done-for-you online business package: website/store setup, branding, product listings, marketing, payments, shipping integrations and ongoing support. One partner to launch and grow your entire online business in Pakistan — stress free.",
    ["Store + Branding", "Marketing Setup", "Payments + COD", "Logistics", "Support", "Growth Strategy"]),

  // ===== Graphic Design & Branding (9) =====
  svc("logo-design", "Logo Design", "Graphic Design & Branding", PenTool, "from-amber-500 to-orange-400",
    "Memorable brand logos",
    "Unique, timeless logos that capture your brand's essence and stand out.",
    "A great logo is the foundation of your brand. I design unique, memorable logos that reflect your brand's personality and resonate with your audience. You'll receive multiple concepts, unlimited revisions and all source files — ready for web, print and social media.",
    ["Multiple Concepts", "Vector Source Files", "Unlimited Revisions", "Brand Guidelines", "All Formats", "Modern Design"], true),
  svc("brand-identity", "Brand Identity", "Graphic Design & Branding", Fingerprint, "from-pink-500 to-rose-400",
    "Complete brand identity kits",
    "Complete brand identity systems — logo, colors, typography, guidelines & assets.",
    "Build a cohesive, memorable brand from the ground up. My brand identity packages include logo, color palettes, typography systems, brand guidelines and complete visual identity kits — so every touchpoint looks consistent, professional and trustworthy.",
    ["Logo & Variations", "Color Palette", "Typography System", "Brand Guidelines", "Visual Assets", "Consistent Identity"]),
  svc("social-media-designs", "Social Media Designs", "Graphic Design & Branding", Share2, "from-blue-500 to-indigo-400",
    "Scroll-stopping social posts",
    "Scroll-stopping social media posts, stories & ad creatives that grow engagement.",
    "Stand out in the feed with professionally designed social media content. I create post templates, story sets, ad creatives and cover designs for Instagram, Facebook, LinkedIn and more — aligned with your brand and optimized for engagement.",
    ["Platform Optimized", "Brand Consistent", "Post Templates", "Story Sets", "Ad Creatives", "Editable Files"]),
  svc("posters", "Posters", "Graphic Design & Branding", Megaphone, "from-red-500 to-pink-400",
    "Bold, striking posters",
    "Bold, striking posters for events, promotions & campaigns that demand attention.",
    "Make a statement with custom poster designs for events, movies, promotions and campaigns. I craft visually striking posters that combine compelling imagery, bold typography and smart layout to deliver your message with impact. Print and digital formats included.",
    ["Bold Visuals", "Print & Digital", "Custom Typography", "Event Promos", "Source Files", "Fast Delivery"]),
  svc("flyers", "Flyers", "Graphic Design & Branding", FileImage, "from-rose-500 to-orange-400",
    "High-impact flyers",
    "Eye-catching flyers for promotions, events & business marketing.",
    "Professional flyer designs that grab attention and drive action. Perfect for shop promotions, restaurant menus, event announcements and business marketing in Pakistan. Print-ready files with proper bleeds, color profiles and resolution.",
    ["Print-Ready", "CMYK Color", "Multiple Sizes", "Eye-Catching", "Source Files", "Fast Delivery"]),
  svc("business-cards", "Business Cards", "Graphic Design & Branding", CreditCard, "from-slate-500 to-blue-400",
    "Premium business cards",
    "Premium business card designs that leave a lasting professional impression.",
    "Make a memorable first impression with premium business card designs. From minimalist to luxurious finishes, I create cards that reflect your brand's professionalism — print-ready with proper bleeds and available in single or double-sided layouts.",
    ["Premium Design", "Print-Ready", "Single/Double Sided", "Bleed & Margins", "Multiple Concepts", "Source Files"]),
  svc("packaging-design", "Packaging Design", "Graphic Design & Branding", Package, "from-teal-500 to-emerald-400",
    "Shelf-ready packaging",
    "Shelf-ready packaging — boxes, labels & pouches with print-ready files.",
    "Packaging that grabs attention on the shelf and builds brand trust. I design product packaging, boxes, labels and pouches with print-ready files, dielines and 3D mockups — perfect for Pakistani FMCG, cosmetics, food and retail brands.",
    ["Print-Ready Files", "3D Mockups", "Dielines Included", "Multiple Variations", "Label Design", "Shelf-Ready"], true),
  svc("label-design", "Label Design", "Graphic Design & Branding", Tag, "from-emerald-500 to-cyan-400",
    "Professional product labels",
    "Professional product labels for cosmetics, food, beverages & retail products.",
    "Eye-catching, compliant product labels for cosmetics, food, beverages and retail. I deliver print-ready label designs with barcode-ready layouts, ingredient panels and premium visuals that help your product stand out on shelves and online.",
    ["Print-Ready", "Barcode Ready", "Ingredient Panel", "Multiple Sizes", "Premium Visuals", "Fast Delivery"]),
  svc("ui-ux-design", "UI/UX Design", "Graphic Design & Branding", LayoutDashboard, "from-violet-500 to-purple-400",
    "User-centric UI/UX",
    "User-centric UI/UX design for apps, websites & digital products.",
    "I design intuitive, beautiful interfaces for apps, websites and software — focused on user experience, accessibility and conversions. From wireframes to high-fidelity prototypes, I help Pakistani startups and businesses launch products users love.",
    ["Wireframes", "Hi-Fi Mockups", "Interactive Prototype", "Design System", "User Flows", "Handoff Ready"]),

  // ===== AI Image & Creative Solutions (8) =====
  svc("ai-image-creation", "AI Image Creation", "AI Image & Creative Solutions", Sparkles, "from-fuchsia-500 to-purple-400",
    "Stunning AI-generated images",
    "Stunning, unique AI-generated images for marketing, content & creative projects.",
    "Harness AI to create stunning, one-of-a-kind images for your marketing, social media and creative projects. I craft detailed prompts and refine outputs to deliver high-resolution, commercially usable visuals that match your vision — far beyond what stock photos can offer.",
    ["High Resolution", "Commercial License", "Multiple Variations", "Custom Prompts", "Fast Delivery", "Unique Visuals"], true),
  svc("ai-portraits", "AI Portraits", "AI Image & Creative Solutions", UserCircle, "from-purple-500 to-fuchsia-400",
    "Creative AI portraits",
    "Creative AI portraits — cinematic, stylized & conceptual portrait compositions.",
    "Create eye-catching, conceptual portraits using advanced AI techniques. Perfect for personal branding, creative campaigns, profile art and gift projects. I ensure original, ethical compositions delivered in high resolution with professional retouching.",
    ["Cinematic Style", "High Resolution", "Professional Retouching", "Multiple Concepts", "Commercial Use", "Fast Delivery"]),
  svc("ai-concepts", "AI Concepts", "AI Image & Creative Solutions", Lightbulb, "from-amber-500 to-purple-400",
    "AI concept art & visuals",
    "AI concept art & visuals for products, campaigns & creative ideas.",
    "Visualize your ideas before you build them. I create AI concept art for products, campaigns, events and creative concepts — giving you striking visuals to pitch, plan and promote with confidence.",
    ["Concept Art", "Product Visuals", "Campaign Concepts", "High Resolution", "Commercial Use", "Fast Delivery"]),
  svc("ai-campaign-designs", "AI Campaign Designs", "AI Image & Creative Solutions", Mega, "from-fuchsia-600 to-pink-400",
    "AI-powered ad campaigns",
    "Full AI-powered creative campaigns — visuals, ads & content for marketing.",
    "Stand out with AI-powered creative campaigns. I design complete visual campaigns using AI — ad creatives, social sets, banners and concepts — giving your marketing a fresh, modern and attention-grabbing edge.",
    ["Full Campaign", "Ad Creatives", "Social Set", "Banners", "Brand Aligned", "Commercial Use"]),
  svc("ai-photo-editing", "AI Photo Editing", "AI Image & Creative Solutions", ImageIcon, "from-cyan-500 to-blue-400",
    "AI-powered photo editing",
    "AI-powered photo editing, retouching & creative transformations.",
    "Transform ordinary photos into extraordinary visuals with AI-powered editing. From retouching and restoration to creative edits and style transfers, I blend AI precision with artistic direction to deliver images that stand out.",
    ["Pro Retouching", "Creative Edits", "Style Transfer", "High Resolution", "Fast Delivery", "Commercial Use"]),
  svc("ai-artwork", "AI Artwork", "AI Image & Creative Solutions", Palette, "from-violet-500 to-fuchsia-400",
    "Custom AI artwork",
    "Custom AI artwork for interiors, prints, branding & creative projects.",
    "Commission unique AI-generated artwork for your home, office, brand or print-on-demand products. I create custom pieces in your preferred style — abstract, surreal, photorealistic and more — delivered in print-ready resolution.",
    ["Custom Style", "Print-Ready", "High Resolution", "Commercial Rights", "Unique Pieces", "Fast Delivery"]),
  svc("creative-ai-visuals", "Creative AI Visuals", "AI Image & Creative Solutions", Layers, "from-fuchsia-500 to-indigo-400",
    "Custom creative visuals",
    "Custom creative AI visuals for brands, content & marketing.",
    "Need something truly unique? I create custom creative AI visuals for brands, content creators and marketers — blending multiple AI techniques to deliver visuals no one else has.",
    ["Fully Custom", "Brand Aligned", "Multi-Technique", "High Resolution", "Commercial Use", "Fast Delivery"]),
  svc("background-replacement", "Background Replacement", "AI Image & Creative Solutions", Eraser, "from-blue-500 to-cyan-400",
    "Clean cutouts & backgrounds",
    "Pixel-perfect background removal & replacement for product & portrait photos.",
    "Pixel-perfect background removal and replacement for e-commerce products, portraits and marketing images. I deliver clean cutouts with realistic shadows and edges — ready for Amazon, Daraz, Shopify and social media. Bulk discounts available.",
    ["Pixel-Perfect Cutouts", "Realistic Shadows", "Bulk Discounts", "E-commerce Ready", "Multiple Backgrounds", "Fast Delivery"]),

  // ===== Digital Marketing & Growth (5) =====
  svc("social-media-marketing", "Social Media Marketing", "Digital Marketing & Growth", TrendingUp, "from-amber-500 to-orange-400",
    "Grow on social media",
    "Social media marketing that brings real followers, engagement & customers.",
    "Grow your brand on Facebook, Instagram, TikTok and LinkedIn with a data-driven social media marketing strategy. I handle content, posting, engagement and paid ads — built for Pakistani audiences to bring real followers, enquiries and sales.",
    ["Content Strategy", "Paid Ads", "Community Management", "Monthly Reports", "Local Targeting", "Growth Focused"], true),
  svc("marketing-designs", "Marketing Designs", "Digital Marketing & Growth", BarChart3, "from-orange-500 to-rose-400",
    "Conversion-focused designs",
    "Marketing designs — ad creatives, banners & visuals that convert.",
    "Conversion-focused marketing designs for your ads, banners, email campaigns and promos. I create scroll-stopping visuals aligned with your brand and optimized to drive clicks, leads and sales across every platform.",
    ["Ad Creatives", "Banners", "Email Designs", "Promo Graphics", "Brand Aligned", "Conversion Focused"]),
  svc("seo-optimization", "SEO Optimization", "Digital Marketing & Growth", Search, "from-blue-600 to-cyan-400",
    "Rank higher on Google",
    "SEO optimization to rank higher on Google & bring organic traffic.",
    "Get found by customers searching for your services. I provide technical SEO, keyword research, on-page optimization, content strategy and link building — helping Pakistani businesses rank higher on Google and bring consistent organic traffic.",
    ["Keyword Research", "Technical SEO", "On-Page Optimization", "Content Strategy", "Monthly Reports", "Local SEO"]),
  svc("business-promotion", "Business Promotion", "Digital Marketing & Growth", Rocket, "from-rose-500 to-orange-400",
    "Promote your business online",
    "Strategic business promotion campaigns across social, search & display.",
    "Promote your business with strategic campaigns across Facebook, Instagram, Google and YouTube. I plan, design and run promotion campaigns that put your brand in front of the right Pakistani audience — driving enquiries, calls and sales.",
    ["Campaign Strategy", "Multi-Platform", "Targeted Audience", "Creative Ads", "Lead Generation", "ROI Focused"]),
  svc("online-presence-growth", "Online Presence Growth", "Digital Marketing & Growth", LineChart, "from-amber-600 to-yellow-400",
    "Build your online presence",
    "Complete online presence growth — website, social, SEO & reputation.",
    "A complete growth package to build your online presence from the ground up. I combine a fast website, active social media, SEO and reputation management to establish your brand online and attract customers consistently.",
    ["Website + Social", "SEO Foundation", "Content Plan", "Reputation Mgmt", "Monthly Reports", "Long-Term Growth"]),

  // ===== Video & Content Services (6) =====
  svc("video-editing", "Video Editing", "Video & Content Services", Film, "from-red-500 to-pink-400",
    "Professional video editing",
    "Professional video editing for ads, YouTube, promos & business content.",
    "Professional video editing that turns raw footage into polished, engaging content. I handle cutting, color grading, sound design, captions, transitions and branding — delivering videos ready for YouTube, ads, websites and social media.",
    ["Color Grading", "Sound Design", "Captions", "Transitions", "Branding", "Multi-Format"], true),
  svc("reels-editing", "Reels Editing", "Video & Content Services", Clapperboard, "from-pink-500 to-rose-400",
    "Viral-ready Instagram reels",
    "Engaging Instagram Reels editing with trends, captions & hooks.",
    "Stop the scroll with professionally edited Instagram Reels. I add trending hooks, captions, transitions, sound design and pacing optimized for the Reels algorithm — helping Pakistani creators and brands grow reach and engagement.",
    ["Trending Hooks", "Captions", "Transitions", "Sound Design", "Fast Pacing", "Algorithm Optimized"]),
  svc("shorts-editing", "Shorts Editing", "Video & Content Services", Shorts, "from-red-500 to-orange-400",
    "YouTube Shorts that pop",
    "YouTube Shorts editing with fast pacing & high retention.",
    "YouTube Shorts edited for maximum retention and watch time. I craft fast-paced, engaging Shorts with captions, sound effects and hooks designed to grow your channel and reach the Shorts feed effectively.",
    ["Fast Pacing", "High Retention", "Captions", "Sound Effects", "Hook Design", "Channel Growth"]),
  svc("motion-graphics", "Motion Graphics", "Video & Content Services", Video, "from-purple-500 to-fuchsia-400",
    "Animated motion graphics",
    "Motion graphics & animated visuals for ads, intros & explainers.",
    "Bring your brand to life with motion graphics and animation. I create animated logos, intros, explainers, kinetic typography and ad animations that look premium and communicate your message with style.",
    ["Logo Animation", "Intros & Outros", "Explainers", "Kinetic Typography", "Ad Animation", "Premium Quality"]),
  svc("promotional-videos", "Promotional Videos", "Video & Content Services", Megaphone, "from-rose-500 to-red-400",
    "Promo videos that sell",
    "Promotional videos for products, services, events & ads.",
    "Drive sales with high-impact promotional videos. I script, edit and produce promo videos for products, services, events and ads — combining footage, motion graphics, voiceover and music to create videos that convert.",
    ["Script + Edit", "Motion Graphics", "Voiceover Sync", "Music & SFX", "Multi-Format", "Sales Focused"]),
  svc("youtube-content", "YouTube Content", "Video & Content Services", Yt, "from-red-600 to-rose-400",
    "YouTube content editing",
    "Full YouTube content editing — long-form, thumbnails & channel branding.",
    "Complete YouTube content production — long-form video editing, eye-catching thumbnails, intros, channel branding and optimization. I help Pakistani YouTubers and brands grow subscribers and watch time with consistent, professional content.",
    ["Long-form Editing", "Custom Thumbnails", "Channel Branding", "SEO Optimization", "Intros & Outros", "Consistent Delivery"]),

  // ===== Technical & Business Solutions (7) =====
  svc("domain-setup", "Domain Setup", "Technical & Business Solutions", Globe, "from-blue-500 to-cyan-400",
    "Professional domain setup",
    "Domain registration, setup & management for your business.",
    "Get your business online with the right domain name. I help you choose, register and configure a professional domain — with DNS setup, email forwarding and security best practices to build trust from day one.",
    ["Domain Selection", "DNS Setup", "Email Forwarding", "Security Config", "Renewal Mgmt", "Professional Setup"]),
  svc("hosting-setup", "Hosting Setup", "Technical & Business Solutions", ServerCog, "from-slate-500 to-blue-400",
    "Fast & reliable hosting",
    "Fast, secure hosting setup & migration for websites & apps.",
    "Reliable hosting setup tailored to your website or app. I configure fast, secure hosting with SSL, backups, CDN and performance tuning — and handle migrations from any provider with zero downtime.",
    ["Fast Servers", "SSL Setup", "Daily Backups", "CDN Config", "Free Migration", "Performance Tuning"]),
  svc("website-security", "Website Security", "Technical & Business Solutions", ShieldCheck, "from-emerald-500 to-teal-400",
    "Secure your website",
    "Website security hardening, malware removal & SSL setup.",
    "Protect your website from hackers, malware and downtime. I provide security audits, hardening, malware removal, SSL setup, firewall configuration and ongoing monitoring — so your business stays safe online.",
    ["Security Audit", "Malware Removal", "SSL Setup", "Firewall", "Daily Scans", "Threat Monitoring"]),
  svc("website-backup", "Website Backup", "Technical & Business Solutions", DatabaseBackup, "from-cyan-500 to-blue-400",
    "Never lose your data",
    "Automated website backups & disaster recovery solutions.",
    "Never lose your website to a crash, hack or mistake. I set up automated daily/weekly backups to secure cloud storage with one-click restore — giving you complete peace of mind and fast disaster recovery.",
    ["Automated Backups", "Cloud Storage", "One-Click Restore", "Daily/Weekly", "Disaster Recovery", "Monitoring"]),
  svc("business-email-setup", "Business Email Setup", "Technical & Business Solutions", AtSign, "from-blue-600 to-indigo-400",
    "Professional business email",
    "Professional business email setup (you@yourbrand.com) with Gmail/Outlook.",
    "Look professional with branded business email (you@yourbrand.com). I set up Google Workspace or Microsoft 365 with custom email, calendar, storage and security — configured on all your devices with full support.",
    ["Branded Email", "Google/Microsoft", "Calendar + Drive", "Device Setup", "Security Config", "Full Support"]),
  svc("automation-solutions", "Automation Solutions", "Technical & Business Solutions", Bot, "from-violet-500 to-blue-400",
    "Automate your workflows",
    "Business automation — save time with smart workflow automation.",
    "Save hours every week with smart automation. I build automations for invoices, follow-ups, lead capture, social posting, WhatsApp replies, inventory alerts and more — connecting your tools so your business runs on autopilot.",
    ["Workflow Automation", "WhatsApp Bot", "Lead Automation", "Social Auto-Post", "Integration", "Time Saving"]),
  svc("technical-support", "Technical Support", "Technical & Business Solutions", Headphones, "from-blue-500 to-cyan-400",
    "Reliable tech support",
    "Ongoing technical support for your website, store & business tools.",
    "Get reliable technical support whenever you need it. I help with website issues, store updates, email problems, hosting, domains and general tech — available per-ticket or on affordable monthly plans for Pakistani businesses.",
    ["Website Support", "Store Fixes", "Email Help", "Hosting Help", "Monthly Plans", "Fast Response"]),

  // ===== Other Services (6) =====
  svc("presentation-design", "Presentation Design", "Other Services", Presentation, "from-violet-500 to-indigo-400",
    "Premium presentations",
    "Premium presentation designs for pitches, meetings & investors.",
    "Impress your audience with professionally designed presentations. I create pitch decks, business presentations, investor decks and training slides — modern, on-brand and engineered to communicate your message with impact.",
    ["Pitch Decks", "Investor Decks", "On-Brand", "Modern Slides", "Editable Files", "Fast Delivery"]),
  svc("company-profile-design", "Company Profile Design", "Other Services", Building2, "from-blue-500 to-violet-400",
    "Professional company profiles",
    "Professional company profile design for businesses & corporate use.",
    "Present your business professionally with a beautifully designed company profile. I write and design company profiles for Pakistani businesses — perfect for tenders, proposals, partnerships and corporate communications.",
    ["Professional Layout", "Content Writing", "Branded Design", "Print + PDF", "Editable Files", "Corporate Ready"]),
  svc("brochure-design", "Brochure Design", "Other Services", BookOpen, "from-indigo-500 to-blue-400",
    "Elegant brochures",
    "Elegant bi-fold, tri-fold & multi-page brochure designs.",
    "Elegant brochure designs that showcase your products and services. From bi-fold to tri-fold and multi-page catalogs, I deliver print-ready brochures with professional layout, photography and copy — ready to impress.",
    ["Bi/Tri-Fold", "Multi-Page", "Print-Ready", "Professional Layout", "Source Files", "Fast Delivery"]),
  svc("flyer-design", "Flyer Design", "Other Services", FileText, "from-rose-500 to-violet-400",
    "Marketing flyers",
    "Marketing flyer designs for promotions, events & business campaigns.",
    "Eye-catching marketing flyers for your promotions, events and business campaigns. I deliver print-ready designs that grab attention and drive action — perfect for shop openings, sales, events and local marketing.",
    ["Print-Ready", "Eye-Catching", "Promo Focused", "Multiple Sizes", "Source Files", "Fast Delivery"]),
  svc("photo-editing", "Photo Editing", "Other Services", Img, "from-amber-500 to-rose-400",
    "Professional photo editing",
    "Professional photo editing, retouching & enhancement services.",
    "Professional photo editing and retouching for products, portraits, weddings and events. I deliver high-resolution, naturally enhanced images with color correction, background cleanup and detail work — ready for print or web.",
    ["Retouching", "Color Correction", "Background Cleanup", "High Resolution", "Bulk Available", "Fast Delivery"]),
  svc("custom-design-services", "Custom Design Services", "Other Services", Wand, "from-fuchsia-500 to-violet-400",
    "Custom design solutions",
    "Custom design services for any unique project or requirement.",
    "Have a unique design need? I offer custom design services tailored to your exact project — from digital art and merch to bespoke brand assets. Tell me your idea and I'll bring it to life with premium quality.",
    ["Fully Custom", "Any Format", "Brand Aligned", "Unlimited Revisions", "Source Files", "Premium Quality"]),
];

// ---------- Helpers ----------
export function getServiceBySlug(slug: string | null): Service | undefined {
  if (!slug) return undefined;
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getRelatedServices(slug: string, limit = 4): Service[] {
  const current = getServiceBySlug(slug);
  if (!current) return SERVICES.slice(0, limit);
  const sameCategory = SERVICES.filter((s) => s.slug !== slug && s.category === current.category);
  const others = SERVICES.filter((s) => s.slug !== slug && s.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCategoryMeta(name: ServiceCategory): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.name === name);
}

// ---------- Why Choose Me ----------
export interface WhyChooseFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
}

export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  { title: "Fast Delivery", description: "Most projects delivered in 2–5 days with priority options for urgent work.", icon: Sparkles, gradient: "from-blue-500 to-cyan-400" },
  { title: "Premium Quality", description: "Pixel-perfect, agency-grade work crafted to international standards.", icon: ShieldCheck, gradient: "from-emerald-500 to-teal-400" },
  { title: "Mobile Friendly", description: "Every design and website is fully responsive across all devices.", icon: Smartphone, gradient: "from-violet-500 to-purple-400" },
  { title: "Pakistan Focused", description: "Built for Pakistani businesses — local payments, COD, Daraz & local audience.", icon: TrendingUp, gradient: "from-amber-500 to-orange-400" },
  { title: "Dedicated Support", description: "Responsive communication and support throughout your project and after.", icon: Headphones, gradient: "from-pink-500 to-rose-400" },
  { title: "Unlimited Revisions", description: "I refine until you are 100% satisfied with the final result.", icon: Wand2, gradient: "from-fuchsia-500 to-indigo-400" },
];

// ---------- Industries We Serve ----------
export interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
}

export const INDUSTRIES: Industry[] = [
  { name: "E-Commerce & Retail", description: "Online stores, Daraz shops & retail brands that sell more.", icon: ShoppingBag, gradient: "from-emerald-500 to-teal-400" },
  { name: "Restaurants & Cafes", description: "Menus, branding, websites & social media for food businesses.", icon: Megaphone, gradient: "from-amber-500 to-orange-400" },
  { name: "Startups & Tech", description: "MVPs, web apps & pitch decks for Pakistani startups.", icon: Rocket, gradient: "from-blue-600 to-cyan-400" },
  { name: "Real Estate", description: "Premium websites, listings & marketing for real estate businesses.", icon: Building2, gradient: "from-violet-500 to-purple-400" },
  { name: "Clinics & Salons", description: "Booking systems, branding & social media for service businesses.", icon: UserCircle, gradient: "from-pink-500 to-rose-400" },
  { name: "Education & Coaching", description: "Websites, LMS & content for academies and trainers.", icon: BookOpen, gradient: "from-cyan-500 to-blue-400" },
  { name: "Agencies & Freelancers", description: "White-label web, design & video services for agencies.", icon: Presentation, gradient: "from-fuchsia-500 to-indigo-400" },
  { name: "Manufacturing & B2B", description: "Company profiles, catalogs & websites for B2B brands.", icon: Server, gradient: "from-slate-600 to-blue-400" },
];

// ---------- Testimonials ----------
export interface Testimonial {
  name: string; role: string; location: string; rating: number; text: string; initials: string; color: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { name: "Bilal Ahmed", role: "Shopify Store Owner", location: "Karachi, Pakistan", rating: 5, text: "Abdulrehman built my Shopify store from scratch and the results exceeded my expectations. Sales doubled within the first month. Highly professional and great communication throughout. The best investment I made for my online business.", initials: "BA", color: "from-blue-500 to-cyan-400" },
  { name: "Ayesha Khan", role: "Boutique Brand Owner", location: "Lahore, Pakistan", rating: 5, text: "From logo to packaging design, he captured my brand perfectly. The packaging looks premium and my customers constantly compliment it. Excellent service for Pakistani businesses — truly understands the local market.", initials: "AK", color: "from-pink-500 to-rose-400" },
  { name: "Hamza Tariq", role: "Startup Founder", location: "Islamabad, Pakistan", rating: 5, text: "Professional, fast, and incredibly talented. The web app he developed for us is fast, secure, and beautiful. Highly recommend for any serious tech project in Pakistan. Delivered ahead of schedule.", initials: "HT", color: "from-emerald-500 to-teal-400" },
  { name: "Sana Malik", role: "Marketing Manager", location: "Faisalabad, Pakistan", rating: 5, text: "The AI-generated images for our campaign were breathtaking. Truly next-level creative work that made our brand stand out on social media. Will definitely work with him again for all future campaigns.", initials: "SM", color: "from-fuchsia-500 to-purple-400" },
  { name: "Usman Raza", role: "Restaurant Owner", location: "Multan, Pakistan", rating: 5, text: "My social media designs and reels have never looked better. Engagement went up significantly after switching to his designs. Fast delivery and unlimited revisions — amazing value for money.", initials: "UR", color: "from-amber-500 to-orange-400" },
  { name: "Maria Iqbal", role: "Influencer & Content Creator", location: "Rawalpindi, Pakistan", rating: 5, text: "Abdulrehman manages my entire online presence now — website, social, SEO. Consistently high quality, on-time delivery, and fair pricing. A true professional who actually cares about results.", initials: "MI", color: "from-violet-500 to-indigo-400" },
  { name: "Daniyal Sheikh", role: "E-Commerce Entrepreneur", location: "Karachi, Pakistan", rating: 5, text: "My Daraz store was set up and optimized in record time. Orders increased by 40% in two months. His understanding of the Pakistani e-commerce market is unmatched. Highly recommended.", initials: "DS", color: "from-cyan-500 to-blue-400" },
  { name: "Fatima Noor", role: "Salon Owner", location: "Lahore, Pakistan", rating: 5, text: "The branding and logo design gave my salon a complete premium makeover. Customers love the new look. Abdulrehman is creative, patient, and delivers exactly what you envision.", initials: "FN", color: "from-rose-500 to-pink-400" },
  { name: "Kamran Ali", role: "Real Estate Agency Owner", location: "Islamabad, Pakistan", rating: 5, text: "Our real estate website now looks like a top international agency. Lead generation improved dramatically. The booking system and property listings work flawlessly. Excellent work.", initials: "KA", color: "from-blue-600 to-indigo-400" },
  { name: "Hira Javed", role: "Online Course Creator", location: "Gujranwala, Pakistan", rating: 5, text: "I joined the training batch and it transformed my career. I now earn as a freelancer and have my own clients. Abdulrehman's teaching style is clear, practical, and inspiring. Thank you!", initials: "HJ", color: "from-purple-500 to-fuchsia-400" },
];

// ---------- Portfolio ----------
export type PortfolioCategory =
  | "Websites" | "Shopify Stores" | "Logos" | "Posters" | "Packaging Designs" | "AI Generated Images";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Websites", "Shopify Stores", "Logos", "Posters", "Packaging Designs", "AI Generated Images",
];

export interface PortfolioItem {
  id: string; title: string; category: PortfolioCategory; description: string; gradient: string; tags: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: "p1", title: "FinTech Corporate Website", category: "Websites", description: "Modern corporate site for a financial technology company with animated hero and CMS.", gradient: "from-blue-600 via-blue-500 to-cyan-400", tags: ["Next.js", "Tailwind", "Animation"] },
  { id: "p2", title: "Luxury Fashion Shopify Store", category: "Shopify Stores", description: "High-converting Shopify store for a premium fashion brand with custom checkout.", gradient: "from-emerald-600 via-teal-500 to-cyan-400", tags: ["Shopify", "Custom Theme", "CRO"] },
  { id: "p3", title: "Coffee Brand Identity", category: "Logos", description: "Minimalist logo and brand mark for an artisan coffee roastery.", gradient: "from-amber-600 via-orange-500 to-rose-400", tags: ["Logo", "Branding", "Minimal"] },
  { id: "p4", title: "Music Festival Poster", category: "Posters", description: "Vibrant event poster with bold typography and dynamic composition.", gradient: "from-fuchsia-600 via-purple-500 to-indigo-400", tags: ["Poster", "Event", "Bold"] },
  { id: "p5", title: "Skincare Product Packaging", category: "Packaging Designs", description: "Premium packaging design for a natural skincare line with 3D mockups.", gradient: "from-teal-600 via-emerald-500 to-green-400", tags: ["Packaging", "3D Mockup", "Print"] },
  { id: "p6", title: "Surreal AI Dreamscape", category: "AI Generated Images", description: "Conceptual AI artwork blending surrealism with photorealistic detail.", gradient: "from-purple-600 via-fuchsia-500 to-pink-400", tags: ["AI Art", "Conceptual", "HD"] },
  { id: "p7", title: "SaaS Analytics Dashboard", category: "Websites", description: "Data-rich analytics dashboard with real-time charts and dark mode.", gradient: "from-slate-700 via-blue-600 to-cyan-400", tags: ["Dashboard", "SaaS", "Charts"] },
  { id: "p8", title: "Electronics Shopify Store", category: "Shopify Stores", description: "Conversion-optimized electronics store with quick-view and upsells.", gradient: "from-indigo-600 via-blue-500 to-sky-400", tags: ["Shopify", "Electronics", "Upsell"] },
  { id: "p9", title: "Fitness App Logo", category: "Logos", description: "Energetic logo mark for a fitness and wellness mobile application.", gradient: "from-red-600 via-orange-500 to-amber-400", tags: ["Logo", "Fitness", "App"] },
  { id: "p10", title: "Movie Release Poster", category: "Posters", description: "Cinematic poster design for an independent film release.", gradient: "from-zinc-800 via-red-700 to-orange-500", tags: ["Poster", "Cinematic", "Film"] },
  { id: "p11", title: "Beverage Can Packaging", category: "Packaging Designs", description: "Eye-catching beverage can design with vibrant color blocking.", gradient: "from-cyan-600 via-blue-500 to-indigo-400", tags: ["Packaging", "Beverage", "Print"] },
  { id: "p12", title: "AI Portrait Series", category: "AI Generated Images", description: "Stylized AI portrait series with cinematic lighting and mood.", gradient: "from-violet-600 via-purple-500 to-fuchsia-400", tags: ["AI Art", "Portrait", "Cinematic"] },
];

// ---------- Pricing (Custom) ----------
export interface PricingPlan {
  name: string;
  tagline: string;
  description: string;
  includes: string[];
  popular: boolean;
  cta: string;
  gradient: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    tagline: "For small shops & startups",
    description: "Perfect for Pakistani startups, small shops and freelancers needing a professional online presence.",
    includes: ["Single-page website or 1 design set", "Mobile responsive design", "Basic SEO setup", "Social media kit (5 posts)", "2 rounds of revisions", "5-day delivery"],
    popular: false,
    cta: "Get Custom Quote",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    name: "Business",
    tagline: "Most popular for growing brands",
    description: "Our most popular package — a complete solution for growing Pakistani businesses and brands.",
    includes: ["Multi-page website or store setup", "Premium responsive design", "Advanced SEO optimization", "Brand identity + social kit (15 posts)", "AI image generation set", "Unlimited revisions", "Priority 3-day delivery", "1 month free support"],
    popular: true,
    cta: "Get Custom Quote",
    gradient: "from-blue-600 to-indigo-500",
  },
  {
    name: "Enterprise",
    tagline: "Complete business solution",
    description: "Everything you need to dominate your market with a full digital presence and automation.",
    includes: ["Unlimited pages / custom web app", "Custom software or automation", "Full SEO + analytics setup", "Complete brand identity kit", "Social media kit (30 posts)", "AI creative suite + video editing", "Unlimited revisions", "Express delivery", "3 months premium support"],
    popular: false,
    cta: "Get Custom Quote",
    gradient: "from-violet-600 to-fuchsia-500",
  },
];

export const PRICING_FACTORS = [
  { title: "Design & Complexity", description: "Custom designs and complex functionality take more time and expertise.", icon: PenTool, gradient: "from-blue-500 to-cyan-400" },
  { title: "Features & Functionality", description: "More features — payments, bookings, automation — increase the scope.", icon: Plug, gradient: "from-emerald-500 to-teal-400" },
  { title: "Number of Pages/Products", description: "Larger catalogues and multi-page sites require more development work.", icon: LayoutDashboard, gradient: "from-violet-500 to-purple-400" },
  { title: "Timeline & Priority", description: "Express delivery and urgent timelines may affect the final quote.", icon: Rocket, gradient: "from-amber-500 to-orange-400" },
];

// ---------- General FAQs (Home + Pricing) ----------
export const GENERAL_FAQS: Faq[] = [
  { q: "How much does a project cost?", a: "Our pricing depends on your business requirements, project complexity, features and goals. Website prices vary depending on design and functionality, Shopify prices vary depending on store requirements, software prices vary depending on features, and graphic design prices vary depending on project scope. Share your requirements on WhatsApp for a free custom quote." },
  { q: "Do you work with Pakistani businesses?", a: "Yes! I specialise in serving Pakistani startups, shops, brands, freelancers and companies. I understand the local market, support local payments and COD, and design for Pakistani audiences." },
  { q: "How long does a project take?", a: "Most projects are delivered within 2–5 days. Larger projects like web apps, software or full branding may take 1–3 weeks. You'll always get a clear timeline before we start." },
  { q: "Do you provide revisions?", a: "Yes — unlimited revisions on design work until you are 100% satisfied. For development projects, I include rounds of feedback in every package." },
  { q: "What do you need from me to start?", a: "Just your requirements, brand details (if any) and content. I'll guide you through everything else. A quick WhatsApp chat is usually all it takes to begin." },
  { q: "Do you offer support after delivery?", a: "Absolutely. I provide free support after handover and affordable monthly maintenance packages so your website, store or design stays fresh and secure." },
  { q: "Which payment methods do you accept?", a: "I accept bank transfer, JazzCash, EasyPaisa and international payments via WhatsApp. Payment terms are shared with your custom quote." },
  { q: "Can you manage my online presence ongoing?", a: "Yes. I offer monthly retainer packages covering website, social media, SEO, content and technical support — so your business keeps growing while I handle the digital side." },
];

// ---------- Running Marquee Items ----------
export const MARQUEE_ITEMS = [
  "Website Development", "Web Applications", "Software Development", "Mobile App Development",
  "Shopify Development", "Daraz Store Setup", "E-Commerce Solutions", "Graphic Design",
  "Brand Identity", "Logo Design", "Packaging Design", "Label Design",
  "Poster Design", "Flyer Design", "Social Media Design", "Video Editing",
  "Motion Graphics", "AI Image Creation", "AI Photo Editing", "Background Replacement",
  "Business Automation", "SEO Optimization", "Digital Marketing", "Technical Support",
  "UI/UX Design", "Custom Software", "Hosting Solutions", "Domain Setup",
  "Business Email", "Freelancing Training", "Website Security", "Creative Solutions",
];

// ---------- Training Batch / Registration Data ----------
export interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  description: string;
  topics: string[];
  gradient: string;
}

export const COURSE_ROADMAP: RoadmapPhase[] = [
  {
    phase: "Phase 1", title: "Foundations & Web Basics", duration: "Week 1–2",
    description: "Start from zero. Learn how the web works, HTML5, CSS3, responsive design, and modern tooling.",
    topics: ["HTML5 & semantic markup", "CSS3 & Flexbox/Grid", "Responsive design", "Git & GitHub basics"],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    phase: "Phase 2", title: "Modern Frontend Development", duration: "Week 3–5",
    description: "Master JavaScript and modern frontend frameworks used by professional agencies.",
    topics: ["JavaScript ES6+", "React & Next.js", "Tailwind CSS", "UI component libraries"],
    gradient: "from-violet-500 to-purple-400",
  },
  {
    phase: "Phase 3", title: "Backend & Databases", duration: "Week 6–8",
    description: "Build full-stack web applications with APIs, authentication, and databases.",
    topics: ["Node.js & APIs", "Database design", "Authentication", "Deployment"],
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    phase: "Phase 4", title: "Shopify & E-Commerce", duration: "Week 9–10",
    description: "Learn Shopify theme development, store setup, and e-commerce best practices.",
    topics: ["Shopify store setup", "Theme customization", "Product & order management", "Daraz store setup"],
    gradient: "from-amber-500 to-orange-400",
  },
  {
    phase: "Phase 5", title: "UI/UX & Graphic Design", duration: "Week 11–12",
    description: "Design professional interfaces, logos, and brand identity using modern tools.",
    topics: ["UI/UX principles", "Figma & design tools", "Logo & branding", "Social media design"],
    gradient: "from-pink-500 to-rose-400",
  },
  {
    phase: "Phase 6", title: "AI Tools & Automation", duration: "Week 13–14",
    description: "Leverage AI tools for image creation, content, automation, and productivity.",
    topics: ["AI image generation", "AI photo editing", "ChatGPT for work", "Business automation"],
    gradient: "from-fuchsia-500 to-purple-400",
  },
  {
    phase: "Phase 7", title: "Professional Freelancing", duration: "Week 15–16",
    description: "Start earning. Learn freelancing platforms, client communication, and pricing.",
    topics: ["Fiverr & Upwork", "Profile & gig setup", "Client communication", "Pricing & proposals"],
    gradient: "from-blue-600 to-indigo-400",
  },
];

export const COURSE_LEARNING = [
  "Website Development (HTML, CSS, JavaScript, React, Next.js)",
  "Web Applications & Backend Development",
  "Software Development fundamentals",
  "Shopify Store Development & Customization",
  "Daraz Store Setup & Optimization",
  "UI/UX Design principles & tools (Figma)",
  "Graphic Design, Logo & Brand Identity",
  "AI Tools (Image generation, photo editing, ChatGPT)",
  "Business Automation solutions",
  "Professional Freelancing (Fiverr, Upwork, clients)",
  "Domain, Hosting & Website Deployment",
  "SEO & Digital Marketing essentials",
];

export const COURSE_BENEFITS = [
  { title: "Hands-on Real Projects", description: "Build real websites, stores, and apps for your portfolio — not just theory.", icon: "rocket" },
  { title: "Live Classes & Recordings", description: "Attend live sessions and get recordings to revise anytime.", icon: "video" },
  { title: "Personal Mentorship", description: "Direct guidance from Muhammad Abdulrehman Abid throughout your journey.", icon: "users" },
  { title: "Professional Certificate", description: "Earn a verified certificate after course completion.", icon: "award" },
  { title: "Freelancing Career Support", description: "Learn to earn online with Fiverr, Upwork, and direct clients.", icon: "trending" },
  { title: "Lifetime Community Access", description: "Join a private community of learners and professionals for support.", icon: "message" },
];

export const WHO_CAN_JOIN = [
  { title: "Students", description: "College & university students wanting high-income digital skills.", icon: "graduation" },
  { title: "Freelancers", description: "Existing freelancers looking to upgrade their skills and income.", icon: "laptop" },
  { title: "Business Owners", description: "Shop owners & entrepreneurs who want to grow online.", icon: "store" },
  { title: "Job Seekers", description: "Anyone seeking a career in tech & digital fields.", icon: "briefcase" },
  { title: "Beginners", description: "Complete beginners with no prior coding experience welcome.", icon: "sparkles" },
  { title: "Career Switchers", description: "Professionals switching to the digital industry.", icon: "refresh" },
];

export const SUCCESS_STORIES = [
  { name: "Hira Javed", role: "Now a Freelance Web Developer", text: "I joined the batch with zero coding experience. Within 4 months I landed my first international client on Fiverr. Now I earn in dollars from home.", color: "from-purple-500 to-fuchsia-400" },
  { name: "Ahmed Raza", role: "Started his own agency", text: "The training gave me the confidence and skills to start my own small digital agency in Lahore. I now have 3 team members and regular clients.", color: "from-blue-500 to-cyan-400" },
  { name: "Sana Khan", role: "Shopify Store Owner", text: "I learned Shopify development and now run my own successful online store. The freelancing module helped me get my first 5 clients.", color: "from-emerald-500 to-teal-400" },
];

export const COURSE_FAQS: Faq[] = [
  { q: "Do I need any prior experience to join?", a: "No. The batch starts from absolute basics. Whether you're a complete beginner or have some experience, the curriculum is structured to take you from zero to professional." },
  { q: "What is the class schedule?", a: "Classes are held live online with flexible timings to suit students and working professionals. All sessions are recorded so you never miss anything." },
  { q: "Will I get a certificate?", a: "Yes. You'll receive a verified professional certificate after successfully completing the course and final project." },
  { q: "What is the course fee?", a: "The course fee is shared personally after registration. It depends on the package you choose. Register now and get all details on WhatsApp." },
  { q: "Can I really start earning after the course?", a: "Yes. The final phase is dedicated to professional freelancing — setting up Fiverr/Upwork profiles, writing proposals, and landing clients. Many students earn during the course itself." },
  { q: "What tools and software do I need?", a: "Just a laptop/computer and a stable internet connection. All software used (VS Code, Figma, etc.) is free. Installation guidance is provided." },
  { q: "Is support available after the course?", a: "Absolutely. You get lifetime access to the private community and ongoing mentorship even after course completion." },
  { q: "How do I register?", a: "Click 'Register Now', fill the registration form, and you'll be redirected to WhatsApp where all course details and next steps are shared personally." },
];

export const COURSE_SCHEDULE = [
  { label: "New Batch Starts", value: "5th July" },
  { label: "Registration", value: "Open for Limited Seats" },
  { label: "Duration", value: "3 Months" },
  { label: "Classes", value: "3–4 Classes Every Week" },
  { label: "Weekly Test", value: "Every Sunday" },
  { label: "Language", value: "Urdu + English" },
  { label: "Class Mode", value: "Live Online + Recordings" },
  { label: "Support", value: "24/7 WhatsApp Support" },
  { label: "Assignments", value: "Weekly Practical Projects" },
  { label: "Certificate", value: "Professional Completion Certificate" },
];

