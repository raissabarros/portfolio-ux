import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SmoothScroll } from "@/components/smooth-scroll";
import { TooltipProvider } from "@/components/ui/tooltip";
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
  title: "Career Timeline — Portfolio",
  description:
    "An interactive, scroll-driven timeline of professional experience and certifications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <SmoothScroll>
          <TooltipProvider delay={200}>{children}</TooltipProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
