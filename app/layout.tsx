import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-barlow-condensed"
});

export const metadata: Metadata = {
  title: "KHAZANAY | Pakistan's Biggest Thrift Store",
  description:
    "100% Original Pre-Loved & Factory Leftover Shoes. Imported from USA & Europe."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${barlowCondensed.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
