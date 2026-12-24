import type { Metadata, Viewport } from "next";
import { Kalam, Smooch, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";

// Chalk is for words written straight on the board, never on paper.
const chalk = Smooch({ weight: "400", subsets: ["latin"], variable: "--font-chalk" });
const hand = Kalam({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-hand" });
const sans = Sofia_Sans({ subsets: ["latin"], variable: "--font-sans" });
const stamp = Sofia_Sans_Extra_Condensed({ weight: "800", subsets: ["latin"], variable: "--font-stamp" });

export const metadata: Metadata = {
  title: "Prove Me Wrong",
  description: "The strongest case against your feature idea, using only real user quotes.",
};

export const viewport: Viewport = { themeColor: "#17392F" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${chalk.variable} ${hand.variable} ${sans.variable} ${stamp.variable}`}>
      <body>{children}</body>
    </html>
  );
}
