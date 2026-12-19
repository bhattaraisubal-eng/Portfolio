import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.subalbhattarai.com"),
  title: "Subal Bhattarai | AI Products & Engineering",
  description:
    "Portfolio of Subal Bhattarai: grounded, safe, useful AI products at the intersection of math, finance, and AI.",
  authors: [{ name: "Subal Bhattarai" }],
  openGraph: {
    title: "Subal Bhattarai | AI Products & Engineering",
    description:
      "Grounded, safe, useful AI products at the intersection of math, finance, and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FFF8EE] text-[#111]`}
      >
        {children}
      </body>
    </html>
  );
}
