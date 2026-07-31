import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800", "900"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.role}`,
  description: SITE.heroStatement,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-overlay bg-grid opacity-30" />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
