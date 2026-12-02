import type { Metadata } from "next";
import { JoinCta, LifeHero, Values } from "@/components/careers/CareersSections";
import { LifeGallery } from "@/components/careers/LifeGallery";
import { TeamSpeak } from "@/components/careers/TeamSpeak";
import { Reveal } from "@/components/ui/Reveal";
import { lifePage } from "@/content/careers";

export const metadata: Metadata = {
  title: lifePage.metaTitle,
  description: lifePage.metaDescription,
  alternates: { canonical: lifePage.path },
  openGraph: { title: lifePage.metaTitle, description: lifePage.metaDescription, url: lifePage.path },
};

/** Careers › Life at Terveys. Ends on the dark "join us" band, which flows into the footer. */
export default function LifeAtTerveysPage() {
  return (
    <>
      <LifeHero />
      <LifeGallery />
      <TeamSpeak />
      <Values />
      <JoinCta />
      <Reveal />
    </>
  );
}
