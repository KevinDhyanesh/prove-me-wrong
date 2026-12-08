import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prove Me Wrong",
  description: "The strongest case against your feature idea, using only real user quotes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
