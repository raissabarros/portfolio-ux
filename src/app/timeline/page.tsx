import type { Metadata } from "next";

import { InteractiveTimeline } from "@/components/timeline/interactive-timeline";

export const metadata: Metadata = {
  title: "Timeline",
  description:
    "An interactive, scroll-driven timeline of professional experience and certifications.",
};

export default function TimelinePage() {
  return <InteractiveTimeline />;
}
