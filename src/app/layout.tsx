import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Ambience } from "@/components/ambience";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { site } from "@/data/site";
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
    default: `${site.name} — Portfolio`,
    template: `%s — ${site.name}`,
  },
  description: site.about,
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
      lang="pt-BR"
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
