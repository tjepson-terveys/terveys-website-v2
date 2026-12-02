"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { openPositionsLink, teamSpeak } from "@/content/careers";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import styles from "./TeamSpeak.module.css";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Team quotes: heading + controls on the left, a swipeable row of compact quote cards on the
 * right (native scroll-snap, so touch/trackpad/keyboard scrolling all work). The arrows step one
 * card at a time and the counter follows the scroll position.
 */
export function TeamSpeak() {
  const { speakers } = teamSpeak;
  const count = speakers.length;
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // Keep the counter in sync with whichever card is snapped to the start of the track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      setIndex(atEnd ? count - 1 : Math.round(track.scrollLeft / step));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (n: number) => {
    const track = trackRef.current;
    const target = track?.children[(n + count) % count] as HTMLElement | undefined;
    if (!track || !target) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section className={styles.section} id="team" aria-labelledby="team-heading" data-surface="dark">
      <div className={`section-wrap ${styles.inner}`}>
        <div className={styles.intro} data-reveal="">
          <p className={styles.eyebrow}>{teamSpeak.eyebrow}</p>
          <h2 id="team-heading" className={styles.heading}>
            {teamSpeak.heading}
          </h2>
          <p className={styles.sub}>{teamSpeak.sub}</p>

          <div className={styles.nav}>
            <button type="button" className={styles.navBtn} aria-label={teamSpeak.prevLabel} onClick={() => go(index - 1)}>
              <Icon name="arrowLeft" size={18} />
            </button>
            <span className={styles.counter} aria-live="polite">
              <span className="visually-hidden">{teamSpeak.counterLabel} </span>
              {pad(index + 1)}
              <span className={styles.counterTotal}>
                <span aria-hidden="true"> / </span>
                <span className="visually-hidden"> of </span>
                {pad(count)}
              </span>
            </span>
            <button type="button" className={styles.navBtn} aria-label={teamSpeak.nextLabel} onClick={() => go(index + 1)}>
              <Icon name="arrowRight" size={18} />
            </button>
          </div>

          <Button href={openPositionsLink.href} variant="white" className={styles.cta}>
            {teamSpeak.cta}
            <Icon name="arrowRight" size={16} />
          </Button>
        </div>

        <ul ref={trackRef} className={styles.track} aria-label={teamSpeak.heading} tabIndex={0} data-reveal="">
          {speakers.map((s, i) => (
            <li key={s.name} className={`${styles.card} ${i === index ? styles.cardActive : ""}`}>
              <figure className={styles.figure}>
                <svg className={styles.mark} viewBox="0 0 49 36" aria-hidden="true" focusable="false">
                  <path d="M0 36V22.6C0 9.7 6.3 2.1 18.8 0l1.9 4.6C14 6.6 10.6 10.8 10.2 17H19v19H0zm28.3 0V22.6C28.3 9.7 34.6 2.1 47.1 0L49 4.6c-6.7 2-10.1 6.2-10.5 12.4h8.8v19H28.3z" />
                </svg>
                <blockquote className={styles.quote}>
                  <p>{s.quote}</p>
                </blockquote>
                <figcaption className={styles.person}>
                  {/* Same size as the About page "Regional Leadership & Advisory" photos */}
                  <span className={`${styles.photo} ${styles[`av${(i % 5) + 1}`]}`}>
                    {s.photo ? (
                      <Image src={s.photo.src} alt={s.photo.alt} fill sizes="96px" />
                    ) : (
                      <span aria-hidden="true">{initials(s.name)}</span>
                    )}
                  </span>
                  <span className={styles.who}>
                    <span className={styles.name}>{s.name}</span>
                    <span className={styles.role}>{s.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
