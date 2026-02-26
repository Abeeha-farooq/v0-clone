import type { Metadata } from "next";
import { Inter } from "next/font/google"; // replace Geist fonts
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";

const _geist = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "v0 - AI Website Builder",
  description: "Generate beautiful landing pages with AI. Built with Next.js, Clerk, and AI SDK.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en" className="dark">
        <body className="font-sans antialiased min-h-screen bg-background text-foreground">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
