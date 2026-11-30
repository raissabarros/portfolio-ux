import type { Metadata } from "next";

import { InteractiveTimeline } from "@/components/timeline/interactive-timeline";

export const metadata: Metadata = {
  title: "Timeline",
  description:
    "Timeline interativa de experiências profissionais e certificações, ligada ao scroll.",
};

export default function TimelinePage() {
  return <InteractiveTimeline />;
}
