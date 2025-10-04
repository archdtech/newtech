import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Platform - Next-Generation Development",
  description: "Advanced AI-powered platform for modern development with real-time analytics, intelligent automation, and cutting-edge features.",
  keywords: ["AI", "Machine Learning", "Analytics", "Automation", "Development", "React", "Next.js"],
  authors: [{ name: "AI Platform Team" }],
  openGraph: {
    title: "AI Platform",
    description: "Next-generation AI-powered development platform",
    url: "https://ai-platform.example.com",
    siteName: "AI Platform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Platform",
    description: "Next-generation AI-powered development platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Navigation />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
