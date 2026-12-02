import { mainNav, type NavLink } from "./navigation";
import { site } from "./site";

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export type IsoBadge = {
  /** Accessible label, e.g. "ISO 27001 certified". */
  label: string;
  standard: string;
  /**
   * TODO: official ISO certification badge artwork. Put files in public/images/badges/ and set
   * e.g. image: "/images/badges/iso-27001.png". Until then a CSS badge is rendered.
   */
  image?: string;
};

/** Title of the column that collects the header's plain links (About Us, Careers) and Contact. */
const companyTitle = "Company";

/**
 * Footer menu columns, derived from the header menu so the two never drift apart:
 * one column per mega menu (same title and links), then a "Company" column with the
 * plain top-level links and the header's Contact button.
 */
export const footerColumns: FooterColumn[] = [
  ...mainNav.flatMap((item) => (item.kind === "mega" ? [{ title: item.title, links: item.links }] : [])),
  {
    title: companyTitle,
    links: [
      ...mainNav.flatMap((item) => (item.kind === "link" ? [{ label: item.label, href: item.href }] : [])),
      site.contact,
    ],
  },
];

export const isoBadges: IsoBadge[] = [
  { label: "ISO 27001 certified", standard: "27001", image: "/images/badges/iso-27001.png" },
  { label: "ISO 9001 certified", standard: "9001", image: "/images/badges/iso-9001.png" },
  { label: "ISO 13485:2016 certified", standard: "13485:2016", image: "/images/badges/iso-13485.png" },
];

/** Third-party recognition shown after the ISO badges. */
export type Award = {
  id: string;
  /** Accessible name, e.g. "Rated 5.0 out of 5 on Clutch". */
  label: string;
  /**
   * Official badge artwork (from the awarding body's badge kit). Put files in public/images/badges/
   * and set image + its intrinsic size. Until then a text badge in the site's style is rendered —
   * never draw an imitation of the official logo.
   */
  image?: { src: string; width: number; height: number };
  /** Optional verification/profile link (opens in a new tab). */
  href?: string;
  /** Text badge used until the artwork is added. */
  fallback: { kicker: string; title: string; stars?: number; detail: string };
};

export const awards: Award[] = [
  {
    id: "clutch",
    label: "Rated 5.0 out of 5 on Clutch",
    // TODO: add the official Clutch badge (clutch.co → your profile → Badges) and the profile URL.
    fallback: { kicker: "Clutch", title: "5.0", stars: 5, detail: "Client reviews" },
  },
  {
    id: "gptw",
    label: "Great Place To Work Certified",
    // TODO: add the official Great Place To Work® Certified badge (it shows the certification period and country).
    fallback: { kicker: "Great Place To Work®", title: "Certified", detail: "Workplace culture" },
  },
];

/** "Connect With Us" block under the logo. Numbers come from the offices in contact.ts. */
export const footerContact = {
  title: "Connect With Us",
  emailLabel: "Email",
  /** Order of the phone numbers. */
  order: ["india", "japan", "usa"] as const,
};

export const footerMeta = {
  privacy: { label: "Privacy Policy", href: "/privacy-policy" },
  /** `{year}` is replaced with the current year. */
  copyright: "© {year} Terveys Technology Solutions. All Rights Reserved.",
  backToTop: "Back to top",
};
