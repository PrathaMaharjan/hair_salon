import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", style: "italic" },
  ],
  variable: "--display",
  adjustFontFallback: "Times New Roman",
});

const sans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--sans",
});

export const metadata: Metadata = {
  title: "Hairplay-Zone | Unisex Hair Salon in Nakhipot, Lalitpur",
  description: "Explore cuts, colour and styling at Hairplay-Zone in Nakhipot, Lalitpur. Find salon hours, get directions and book your appointment online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
