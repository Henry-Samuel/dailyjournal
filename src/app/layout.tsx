import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daily Journal",
  description: "Clean, focused local-first journaling app built with Next.js, TypeScript, Tailwind, Prisma, and SQLite.",
  metadataBase: new URL("https://github.com/Henry-Samuel/dailyjournal"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Daily Journal",
    description: "Local-first journaling with Next.js, Prisma, and SQLite.",
    url: "https://github.com/Henry-Samuel/dailyjournal",
    siteName: "Daily Journal",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Daily Journal",
    description: "Local-first journaling with Next.js, Prisma, and SQLite.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
