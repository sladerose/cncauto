import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CNC's Auto Restorations | Panel Beating & Body Repairs",
  description:
    "Professional panel beating, dent repair, and vehicle refinishing in South Africa. Family-run workshop. Honest pricing, quality guaranteed.",
  openGraph: {
    title: "CNC's Auto Restorations | Panel Beating & Body Repairs",
    description:
      "Professional panel beating, dent repair, and vehicle refinishing in South Africa. Family-run workshop. Honest pricing, quality guaranteed.",
    url: "https://cncauto.vercel.app",
    siteName: "CNC's Auto Restorations",
    images: [
      {
        url: "/before-after-1.webp",
        width: 1200,
        height: 630,
        alt: "CNC's Auto Restorations - Before and After Panel Beating",
      },
    ],
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CNC's Auto Restorations | Panel Beating & Body Repairs",
    description:
      "Professional panel beating, dent repair, and vehicle refinishing in South Africa.",
    images: ["/before-after-1.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
