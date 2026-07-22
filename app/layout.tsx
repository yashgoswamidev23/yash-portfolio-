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
  title: "Yash Goswami | Software Developer Portfolio | Flutter Developer",
  description:
    "Yash Goswami Software Developer Portfolio. Flutter Developer specializing in building scalable, high-performance cross-platform mobile applications, Firebase integration, and REST APIs.",
  keywords: [
    "Yash Goswami",
    "yash-goswami-software-developer-portfolio",
    "Yash Goswami Software Developer Portfolio",
    "Yash Goswami Portfolio",
    "yashgoswamidev23",
    "Flutter Developer Portfolio",
    "Mobile App Developer Portfolio",
    "Software Engineer Portfolio",
    "Flutter Developer India"
  ],
  authors: [{ name: "Yash Goswami" }],
  creator: "Yash Goswami",
  publisher: "Yash Goswami",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Yash Goswami | Software Developer Portfolio",
    description:
      "Yash Goswami Software Developer Portfolio. Flutter Developer specializing in building scalable, high-performance cross-platform mobile applications, Firebase integration, and REST APIs.",
    type: "website",
    url: "https://portfolio-3zac5h17m-yashgoswamidev23-6094s-projects.vercel.app"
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
