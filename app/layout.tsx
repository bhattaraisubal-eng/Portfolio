import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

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
        className={`${manrope.variable} antialiased bg-[#080B10] text-[#E2EDF4]`}
        style={{ fontFamily: "var(--font-manrope), Arial, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
