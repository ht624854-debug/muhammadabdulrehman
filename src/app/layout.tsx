import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Abdulrehman Abid | Digital Solutions",
  description:
    "Muhammad Abdulrehman Abid — Premium digital studio & training platform. Website & software development, Shopify, UI/UX, AI tools, graphic design, branding, and professional freelancing training. Enroll in the Website & Software Development Master Batch.",
  keywords: [
    "Muhammad Abdulrehman Abid",
    "website development",
    "software development",
    "Shopify development",
    "UI/UX design",
    "AI tools",
    "freelancing training",
    "web development course Pakistan",
    "digital agency",
    "graphic design",
    "branding",
    "AI image generation",
  ],
  authors: [{ name: "Muhammad Abdulrehman Abid" }],
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/images/profile/profile-square.jpg", type: "image/jpeg", sizes: "180x180" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Muhammad Abdulrehman Abid | Digital Solutions",
    description:
      "Premium digital studio & training platform. Websites, Shopify, software, AI design, branding, and the Website & Software Development Master Batch training program.",
    siteName: "Muhammad Abdulrehman Abid | Digital Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Abdulrehman Abid | Digital Solutions",
    description:
      "Premium digital services & training. Websites, Shopify, software, AI design, branding & freelancing.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0066FF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
