import type { LinkItem } from "./types";

export type SocialNetwork = "linkedin" | "instagram" | "facebook" | "youtube";

export const site = {
  name: "Terveys Technology Solutions",
  shortName: "Terveys",
  /** Primary domain — matches the live site (the bare domain redirects to www). */
  url: "https://www.terveystech.com",
  title: "Terveys — Healthcare & MedTech Software Engineering",
  // TODO: confirm meta description wording with marketing.
  description:
    "Terveys Technology Solutions is an ISO 13485, ISO 27001 and ISO 9001 certified software engineering partner for healthcare and medtech — medical devices, medical imaging, hospital systems and digital health.",
  locale: "en",

  /**
   * Logo. The header, mobile menu and footer are all dark, so they use the white logo.
   * The text wordmark is only a fallback if `image` is ever set to null.
   */
  logo: {
    header: { text: "TERVEYSTECH", accent: "." },
    footer: { before: "t", accent: "·", after: "erveys" },
    image: { src: "/images/brand/terveys-logo-white.svg", width: 634, height: 138 } as null | {
      src: string;
      width: number;
      height: number;
    },
    /** Used by JSON-LD (search engines show it on light backgrounds, so the dark version). */
    jsonLdUrl: "/images/brand/terveys-logo-black.svg",
  },

  /** TODO: replace /og.png (1200×630 placeholder) with the approved social sharing image. */
  ogImage: "/og.png",

  address: {
    streetAddress: "Module No 410, Thejaswini Building, Technopark",
    addressLocality: "Trivandrum",
    addressRegion: "Kerala",
    postalCode: "695581",
    addressCountry: "IN",
  },

  /** Social profiles (as linked from the current terveystech.com). Entries left as "#" are excluded from JSON-LD. */
  social: [
    { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/terveystech/" },
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/terveys_official/" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/terveystech" },
    { network: "youtube", label: "YouTube", href: "https://www.youtube.com/@terveystech" },
  ] satisfies Array<{ network: SocialNetwork; label: string; href: string }>,

  skipLink: "Skip to content",
  contact: { label: "Contact Us", href: "/contact" } satisfies LinkItem,
  language: { label: "日本語", href: "/ja", lang: "ja" },
};
