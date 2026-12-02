import Image from "next/image";
import { consultationCta } from "@/content/cta";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { CtaGate } from "./CtaGate";
import styles from "./SiteCta.module.css";

/**
 * Site-wide "Building something for healthcare?" call to action. Rendered once in the root
 * layout, directly above the footer and blended into it (same dark base, photo fading out
 * towards the bottom). Hidden on the paths in `consultationCta.hiddenOn`.
 *
 * Motion is CSS only — slow photo zoom, drifting glows, a light sweep, and a scroll-driven
 * entrance where supported — and is switched off for prefers-reduced-motion.
 */
export function SiteCta() {
  const { id, eyebrow, heading, body, buttons, trust, backgroundImage, hiddenOn } = consultationCta;
  return (
    <CtaGate hiddenOn={hiddenOn}>
      <section className={styles.section} id={id} aria-labelledby="cta-heading" data-surface="dark">
        <div className={styles.media} aria-hidden="true">
          <Image src={backgroundImage} alt="" fill sizes="100vw" className={styles.bg} />
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <div className={`${styles.glow} ${styles.glowA}`} aria-hidden="true" />
        <div className={`${styles.glow} ${styles.glowB}`} aria-hidden="true" />
        <div className={styles.beam} aria-hidden="true" />

        <div className={`section-wrap ${styles.inner}`}>
          <div className={styles.text}>
            <p className={styles.eyebrow}>
              <span className={styles.liveDot} aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 id="cta-heading">
              <RichText value={heading} accentClassName={styles.accent} />
            </h2>
            <p className={styles.body}>
              <RichText value={body} />
            </p>
          </div>
          <div className={styles.btns}>
            {buttons.map((b) => (
              <Button key={b.label} href={b.href} variant={b.variant}>
                {b.label}
              </Button>
            ))}
            {trust && (
              <p className={styles.trust}>
                <span className={styles.dot} aria-hidden="true" />
                {trust}
              </p>
            )}
          </div>
        </div>
      </section>
    </CtaGate>
  );
}
