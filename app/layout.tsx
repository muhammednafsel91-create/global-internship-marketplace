import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Internly — Discover Your Next Opportunity",
  description:
    "Explore internships, build experience, and take the next step in your career.",
  applicationName: "Global Internship Marketplace"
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