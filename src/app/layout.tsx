import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
