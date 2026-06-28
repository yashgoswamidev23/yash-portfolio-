import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Yash Goswami | Flutter Developer Portfolio",
  description:
    "Flutter Developer specializing in scalable mobile applications, Firebase integration, REST APIs, and modern cross-platform app development.",
  openGraph: {
    title: "Yash Goswami | Flutter Developer Portfolio",
    description:
      "Flutter Developer specializing in scalable mobile applications, Firebase integration, REST APIs, and modern cross-platform app development.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
