import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Monisha V. — Creative Frontend Engineer & Full-Stack Developer",
  description:
    "Portfolio of Monisha V., a Bengaluru-based Creative Frontend Engineer, Full-Stack Developer, and AI-Integrated Application Developer crafting high-performance Next.js, React, and interactive 3D web experiences.",
  keywords: [
    "Monisha V",
    "Frontend Engineer",
    "Creative Developer",
    "Next.js",
    "React.js",
    "TypeScript",
    "Full-Stack Developer",
    "AI Applications",
    "Bengaluru",
  ],
  authors: [{ name: "Monisha V." }],
  openGraph: {
    title: "Monisha V. — Creative Frontend Engineer",
    description:
      "I build digital experiences that think beyond the screen. Next.js, React, TypeScript, AI-integrated EdTech, and interactive 3D web experiences.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monisha V. — Creative Frontend Engineer",
    description:
      "Interactive developer portfolio featuring production media platforms, AI EdTech case studies, and live engineering simulations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#050507] text-[#f4f4f0]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
