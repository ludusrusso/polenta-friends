import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteLayout } from "@/components/layout/site-layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Polenta & Deploy",
  description: "Food-themed tech conferences across Italy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
