"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { careersAnchors, lifeAtTerveys } from "@/content/careers";
import { Icon } from "@/components/ui/Icon";
import styles from "./LifeGallery.module.css";

/**
 * Photo grid: every photo is visible at once (two rows on desktop), with wide group shots
 * spanning two columns. Clicking a photo opens it in a native <dialog> viewer (focus trap,
 * Esc to close) with ←/→ navigation.
 */
export function LifeGallery() {
  const { photos, seeMore } = lifeAtTerveys;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  };
  const step = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length));
  const close = () => dialogRef.current?.close();

  // Keep state in sync when the dialog closes itself (Esc).
  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => setOpen(null);
    dialog?.addEventListener("close", onClose);
    return () => dialog?.removeEventListener("close", onClose);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const current = open === null ? null : photos[open];

  return (
    <section className={styles.section} id={careersAnchors.life} aria-labelledby="life-heading">
      <div className="section-wrap">
        <div className={styles.head} data-reveal="">
          <p className="section-eyebrow">{lifeAtTerveys.eyebrow}</p>
          <h2 id="life-heading" className="section-heading">
            {lifeAtTerveys.heading}
          </h2>
          <p className="section-sub">{lifeAtTerveys.sub}</p>
        </div>

        <ul className={styles.grid} aria-label={lifeAtTerveys.regionLabel} data-reveal="">
          {photos.map((photo, i) => (
            <li key={photo.src} className={`${styles.tile} ${photo.wide ? styles.wide : ""}`}>
              <button type="button" className={styles.tileBtn} onClick={() => show(i)}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={photo.wide ? "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 420px" : "(max-width: 640px) 50vw, (max-width: 1000px) 25vw, 210px"}
                  className={styles.img}
                />
                <span className={styles.caption}>
                  <span className="visually-hidden">{lifeAtTerveys.openLabel} </span>
                  {photo.caption}
                </span>
                <span className={styles.zoom} aria-hidden="true">
                  <Icon name="search" size={16} />
                </span>
              </button>
            </li>
          ))}
          <li className={`${styles.tile} ${styles.more}`}>
            <Image src={seeMore.image} alt="" fill sizes="(max-width: 640px) 50vw, 210px" className={styles.img} />
            <Link href={seeMore.href} className={styles.moreLink}>
              <span>{seeMore.label}</span>
              <span className={styles.moreArrow}>
                <Icon name="arrowRight" size={18} />
              </span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Photo viewer */}
      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label={current?.caption ?? lifeAtTerveys.regionLabel}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className={styles.viewerInner}>
            <figure className={styles.viewerFigure}>
              <div className={styles.viewerMedia}>
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="90vw" className={styles.viewerImg} />
              </div>
              <figcaption className={styles.viewerBar}>
                <span className={styles.viewerCaption}>{current.caption}</span>
                <span className={styles.viewerCount} aria-live="polite">
                  {open! + 1} / {photos.length}
                </span>
              </figcaption>
            </figure>
            <button type="button" className={`${styles.viewerBtn} ${styles.viewerPrev}`} aria-label={lifeAtTerveys.prevLabel} onClick={() => step(-1)}>
              <Icon name="prev" size={20} />
            </button>
            <button type="button" className={`${styles.viewerBtn} ${styles.viewerNext}`} aria-label={lifeAtTerveys.nextLabel} onClick={() => step(1)}>
              <Icon name="next" size={20} />
            </button>
            <button type="button" className={`${styles.viewerBtn} ${styles.viewerClose}`} aria-label={lifeAtTerveys.closeLabel} onClick={close}>
              <Icon name="close" size={20} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
