import type { Metadata } from "next";
import { CurrentOpenings } from "@/components/careers/CurrentOpenings";
import { GlobalPresence } from "@/components/careers/GlobalPresence";
import { GrowCarousel } from "@/components/careers/GrowCarousel";
import { LifeGallery } from "@/components/careers/LifeGallery";
import { JoinCta, Overview, Values, WhyChoose } from "@/components/careers/CareersSections";
import { TeamSpeak } from "@/components/careers/TeamSpeak";
import { Reveal } from "@/components/ui/Reveal";
import { careersPage } from "@/content/careers";

export const metadata: Metadata = {
  title: careersPage.metaTitle,
  description: careersPage.metaDescription,
  alternates: { canonical: careersPage.path },
  openGraph: { title: careersPage.metaTitle, description: careersPage.metaDescription, url: careersPage.path },
};

export default function CareersPage() {
  return (
    // Dark and light sections alternate; the page opens on a dark hero (transparent header)
    // and the dark "Join us" band flows into the footer.
    <>
      <Overview />
      <CurrentOpenings />
      <WhyChoose />
      <Values />
      <TeamSpeak />
      <GrowCarousel />
      <GlobalPresence />
      <LifeGallery />
      <JoinCta />
      <Reveal />
    </>
  );
}
