import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Every Second Counts — ED PBL Simulator",
  description: "A PBL emergency-department simulator with six patients, inspired by a Casualty 24-7 documentary clip",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
