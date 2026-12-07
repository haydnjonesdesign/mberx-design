import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Variable font, so every weight (100–900) is available from one file.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MberX",
  description: "Tipping, comps and mini games for your crew.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
      data-theme={`dark`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
