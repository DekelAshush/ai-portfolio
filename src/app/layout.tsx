import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./_styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dekel Ashush | Full-Stack and AI Engineer",
  description: "Computer Science graduate and AI engineer building end-to-end apps with React, Next.js, FastAPI, and generative AI (LLMs, RAG).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
