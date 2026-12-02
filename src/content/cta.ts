import type { CtaLink, Rich } from "./types";

/**
 * Site-wide call to action, shown above the footer on every page except those in `hiddenOn`
 * (the careers pages have their own "join us" call to action).
 */
export const consultationCta: {
  id: string;
  /** Path prefixes where the band is not shown. */
  hiddenOn: string[];
  eyebrow: string;
  heading: Rich;
  body: Rich;
  buttons: CtaLink[];
  trust: string;
  /** TODO: Unsplash placeholder background photo. */
  backgroundImage: string;
} = {
  id: "contact",
  hiddenOn: ["/job-openings", "/life-at-terveys"],
  eyebrow: "Let's Talk",
  heading: [{ text: "Building something" }, { text: "for healthcare?", br: true, accent: true }],
  body: [
    {
      text: "Talk to our healthcare engineering team about your device, imaging or digital health product — ",
    },
    { text: "ISO 13485 certified", strong: true },
    { text: " and ready to start." },
  ],
  buttons: [
    { label: "Book a Consultation →", href: "/contact", variant: "white" },
    { label: "Talk to Sales", href: "/contact", variant: "ghost" },
  ],
  trust: "No commitment · 30-min session",
  backgroundImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80",
};
