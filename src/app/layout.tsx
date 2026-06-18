import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteChrome } from "@/components/site/site-chrome";
import "./globals.css";

// Self-hosted via next/font and exposed as CSS variables consumed by the
// `--sans` / `--mono` design tokens in globals.css. Inter stands in for the
// reference's system sans; JetBrains Mono carries figures, code, and labels.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lumina — Financial infrastructure for software companies",
    template: "%s · Lumina",
  },
  description:
    "Accept payments, send payouts, convert currencies and hold balances — through one API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
