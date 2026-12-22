import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Findra — Potential, Put in Motion",
  description:
    "Discover internships, build experience, and put your potential in motion.",
  applicationName: "Findra"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}