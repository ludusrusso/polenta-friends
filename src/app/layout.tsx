import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteLayout } from "@/components/layout/site-layout";

// Primary font for body text - clean and readable
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

// Display font for headings - elegant and distinctive
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Polenta & Friends - Food-themed tech conferences across Italy",
  description: "Una rete di conferenze tecnologiche che celebra la diversità culinaria italiana. Cacciucco & Deploy, Polenta Sardine & Deploy, Ciceri & Deploy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-inter antialiased">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
