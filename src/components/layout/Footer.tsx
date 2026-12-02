import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { contactPage, offices } from "@/content/contact";
import { awards, footerColumns, footerContact, footerMeta, isoBadges, type Award } from "@/content/footer";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { SegmentLink } from "@/components/ui/SegmentLink";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

/** Current year, cached so the footer stays in the static shell (refreshed daily). */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function AwardBadge({ award }: { award: Award }) {
  const content = award.image ? (
    <Image src={award.image.src} alt={award.label} width={award.image.width} height={award.image.height} className={styles.awardImg} />
  ) : (
    <span className={styles.award} role="img" aria-label={award.label}>
      <span className={styles.awardKicker}>{award.fallback.kicker}</span>
      <span className={styles.awardTitle}>
        {award.fallback.title}
        {award.fallback.stars && (
          <span className={styles.awardStars} aria-hidden="true">
            {"★".repeat(award.fallback.stars)}
          </span>
        )}
      </span>
      <span className={styles.awardDetail}>{award.fallback.detail}</span>
    </span>
  );
  return award.href ? (
    <a href={award.href} target="_blank" rel="noopener noreferrer" className={styles.awardLink}>
      {content}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  ) : (
    content
  );
}

export async function Footer() {
  const year = await getCurrentYear();
  const phones = footerContact.order.map((id) => offices.find((o) => o.id === id)!);

  return (
    <footer className={styles.footer} data-surface="dark">
      <div className={styles.main}>
        <div className={styles.inner}>
          {/* Column 1 — brand */}
          <div className={styles.brand}>
            <Logo variant="footer" />
            <ul className={styles.social}>
              {site.social.map((s) => (
                <li key={s.network}>
                  <a href={s.href} aria-label={s.label}>
                    <Icon name={s.network} size={s.network === "youtube" ? 22 : 20} />
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.contact}>
              <h2 className={styles.colTitle}>{footerContact.title}</h2>
              <dl className={styles.contactList}>
                {phones.map((o) => (
                  <div key={o.id}>
                    <dt>{o.country.split(" — ")[0]}</dt>
                    <dd>
                      <a href={`tel:${o.phone.tel}`}>{o.phone.display}</a>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>{footerContact.emailLabel}</dt>
                  <dd>
                    <a href={`mailto:${contactPage.connect.email}`}>{contactPage.connect.email}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Column 2 — menus, then certifications */}
          <div className={styles.nav}>
            <div className={styles.cols}>
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <h2 className={styles.colTitle}>{col.title}</h2>
                  <ul className={styles.links}>
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <SegmentLink href={link.href} segment={link.segment}>
                          {link.label}
                        </SegmentLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <ul className={styles.badges}>
              {isoBadges.map((badge) => (
                <li key={badge.standard}>
                  {badge.image ? (
                    <Image src={badge.image} alt={badge.label} width={72} height={72} className={styles.badgeImg} />
                  ) : (
                    <div className={styles.badge} role="img" aria-label={badge.label}>
                      <small>CERTIFIED</small>
                      <strong>ISO</strong>
                      <em>{badge.standard}</em>
                    </div>
                  )}
                </li>
              ))}
              {awards.map((award, i) => (
                <li key={award.id} className={i === 0 ? styles.awardsStart : undefined}>
                  <AwardBadge award={award} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Last row — same dark background, separated by a line */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <Link href={footerMeta.privacy.href}>{footerMeta.privacy.label}</Link>
          <p className={styles.copy}>{footerMeta.copyright.replace("{year}", String(year))}</p>
          <a href="#top" className={styles.backToTop} aria-label={footerMeta.backToTop}>
            <Icon name="arrowUp" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
