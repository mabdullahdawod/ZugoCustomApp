import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "./Website/Footer/Footer";
import Header from "./Website/Header/Header";
import AOSInitializer from "./AOSInitializer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zuggo",
  description: "Custom apps, UI/UX, and more",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} bg-[#0b0c10] text-white antialiased`}>
        <Header />
        {/* push content below the fixed header (h-16/20) */}
        <main className="pt-20">{children}</main>
        <Footer />
        <Script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js" strategy="beforeInteractive" />
        <AOSInitializer />
      </body>
    </html>
  );
}
