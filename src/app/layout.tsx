import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Ambience } from "@/components/ambience";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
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
  title: {
    default: "Raissa Barros — Portfolio",
    template: "%s — Raissa Barros",
  },
  description:
    "Portfolio: the work, the proof, and exactly when each one landed.",
};

/*
 * Everything shared by every page lives here, and deliberately so: one Lenis
 * instance, one set of fonts, one backdrop, one nav. Two Lenis roots on the same
 * window fight over the scroll, which is the first thing that breaks when pages
 * are built as separate apps and merged later.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <SmoothScroll>
          <TooltipProvider delay={200}>
            <SiteNav />
            <main className="relative isolate overflow-x-clip">
              <Ambience />
              {children}
            </main>
            <SiteFooter />
          </TooltipProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
