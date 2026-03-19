import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nasreen Ara — Kiran Bedi Awardee | University Gold Medalist",
  description:
    "Kiran Bedi Awardee & Gold Medalist Dietician. 10+ years, 1500+ clients. Online & in-person consultations at Noida.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="bg-bg text-txt font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
