import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";
import "./globals.css";

const playfair = Playfair_Display({ 
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({ 
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JHL Solitaire | Exclusive Luxury Hotel",
  description: "Experience unparalleled luxury and elegance at Jakarta's finest hotel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} antialiased sharp-edge min-h-screen flex flex-col`}>
        {/* Suspense is required when using useSearchParams in Client Components */}
        <Suspense fallback={<div className="h-20 bg-obsidian border-b border-zinc-900 w-full fixed top-0 z-50"></div>}>
          <Navbar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
