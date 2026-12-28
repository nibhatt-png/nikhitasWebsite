import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

// Variable weight is required to get the optical-size axis the design uses.
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Nikhita Bhatt",
  description: "Nikhita Bhatt — Computer Science & Economics at Harvey Mudd + Claremont McKenna",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${newsreader.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
