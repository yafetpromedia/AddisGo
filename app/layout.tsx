import type { Metadata } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MouseGlow } from "@/components/effects/MouseGlow";
import "./globals.css";
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Addis Go — Navigate Addis Ababa Without Asking Anyone",
  description:
    "Your smart public transport companion for Addis Ababa. Find the right taxi, transfer with confidence, know where to get off, and reach your destination.",
  keywords: [
    "Addis Ababa",
    "public transport",
    "taxi",
    "navigation",
    "Ethiopia",
    "Addis Go",
  ],
  openGraph: {
    title: "Addis Go — Navigate Addis Ababa With Confidence",
    description:
      "Your smart public transport companion. Find taxis, transfer with confidence, and never miss your stop.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${manrope.variable}`}
    >
      <body className="bg-near-black text-white grain-overlay">
        <SmoothScrollProvider>
          <MouseGlow />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
