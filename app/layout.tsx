import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matters of the Heart — Cardiovascular PBL Simulator",
  description: "A PBL simulator for Module 2.01: angina, cardiac arrest, heart failure and CHD epidemiology",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
