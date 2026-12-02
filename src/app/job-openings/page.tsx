import type { Metadata } from "next";
import { Overview, WhyChoose } from "@/components/careers/CareersSections";
import { CurrentOpenings } from "@/components/careers/CurrentOpenings";
import { GlobalPresence } from "@/components/careers/GlobalPresence";
import { GrowCarousel } from "@/components/careers/GrowCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { jobOpeningsPage } from "@/content/careers";

export const metadata: Metadata = {
  title: jobOpeningsPage.metaTitle,
  description: jobOpeningsPage.metaDescription,
  alternates: { canonical: jobOpeningsPage.path },
  openGraph: { title: jobOpeningsPage.metaTitle, description: jobOpeningsPage.metaDescription, url: jobOpeningsPage.path },
};

/** Careers › Job Openings. Dark and light sections alternate, opening on a dark hero. */
export default function JobOpeningsPage() {
  return (
    <>
      <Overview />
      <CurrentOpenings />
      <WhyChoose />
      <GrowCarousel />
      <GlobalPresence />
      <Reveal />
    </>
  );
}
