import { worldMap } from "@/components/careers/worldMapData";
import { Icon } from "@/components/ui/Icon";
import { contactPage, directionsHref, offices } from "@/content/contact";
import { LocalTime } from "./LocalTime";
import styles from "./OfficeMap.module.css";

type Point = { x: number; y: number };

/** Curved connection between two offices, bowing upwards. */
const arc = (a: Point, b: Point, lift: number) => `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - lift} ${b.x} ${b.y}`;

/**
 * Dark dotted world map with the three offices highlighted, and an office card for each underneath.
 * Hovering/focusing a card highlights its pin (CSS :has — no JS). Addresses and phones live in the
 * location cards beside the form, so the cards here only add local time and directions.
 */
export function OfficeMap() {
  const { maps } = contactPage;
  const { cities, width, height, dotSize } = worldMap;
  const pct = (c: Point) => ({ left: `${(c.x / width) * 100}%`, top: `${(c.y / height) * 100}%` });

  return (
    <section className={styles.section} aria-labelledby="offices-heading" data-surface="dark">
      <div className={`section-wrap ${styles.inner}`}>
        <div className={styles.head} data-reveal="">
          <div>
            <p className={styles.eyebrow}>{maps.eyebrow}</p>
            <h2 id="offices-heading" className={styles.heading}>
              {maps.heading}
            </h2>
          </div>
          <p className={styles.sub}>{maps.sub}</p>
        </div>

        <div className={styles.stage} data-reveal="">
          <div className={styles.mapWrap}>
            <svg className={styles.map} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={maps.mapLabel}>
              <defs>
                <radialGradient id="office-glow">
                  <stop offset="0%" stopColor="#00d6b8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00d6b8" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path d={worldMap.land} className={styles.land} strokeWidth={dotSize} />
              <path d={worldMap.highlight} className={styles.highlight} strokeWidth={dotSize} />
              <path d={arc(cities.usa, cities.india, 150)} className={styles.arc} />
              <path d={arc(cities.india, cities.japan, 70)} className={styles.arc} />
              {offices.map((o, i) => {
                const c = cities[o.id];
                return (
                  <g key={o.id} className={styles.office} data-office={o.id}>
                    <circle cx={c.x} cy={c.y} r="38" fill="url(#office-glow)" className={styles.glow} />
                    <circle cx={c.x} cy={c.y} r="9" className={styles.pulse} style={{ animationDelay: `${i * 0.9}s` }} />
                    <circle cx={c.x} cy={c.y} r="5.5" className={styles.pin} />
                  </g>
                );
              })}
            </svg>
            {offices.map((o) => (
              <span key={o.id} className={styles.label} data-office={o.id} style={pct(cities[o.id])} aria-hidden="true">
                {o.map.city}
              </span>
            ))}
          </div>

          <ul className={styles.cards}>
            {offices.map((o, i) => (
              <li key={o.id} className={styles.card} data-office={o.id}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.role}>{o.map.role}</span>
                </div>
                <h3 className={styles.city}>
                  {o.map.city}
                  <span className={styles.country}>{o.country.split(" — ")[0]}</span>
                </h3>
                <p className={styles.time}>
                  <Icon name="clock" size={15} strokeWidth={2.2} />
                  <span className="visually-hidden">{maps.localTimeLabel}: </span>
                  <LocalTime timeZone={o.map.timeZone} />
                  <span className={styles.zone}>{o.map.zoneLabel}</span>
                </p>
                <a className={styles.directions} href={directionsHref(o)} target="_blank" rel="noopener noreferrer">
                  {maps.directionsLabel}
                  <span className="visually-hidden">
                    {" "}
                    to our {o.map.city} office (opens Google Maps in a new tab)
                  </span>
                  <Icon name="arrowRight" size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
