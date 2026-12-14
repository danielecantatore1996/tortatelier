import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import { siteInfo } from "../data/siteInfo";
import { useLanguage } from "../data/i18n";

const revysOrigin = "https://revys.io";
const widgetUrl = `${revysOrigin}/w/3TceVpE77TBL`;

export default function GoogleReviews() {
  const [height, setHeight] = useState(null);
  const frameRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const onMessage = (event) => {
      if (
        event.origin !== revysOrigin ||
        event.source !== frameRef.current?.contentWindow ||
        event.data?.type !== "revys:resize"
      )
        return;
      const newHeight = Number(event.data.height);
      if (Number.isFinite(newHeight) && newHeight > 0) setHeight(newHeight);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section className="section reviews-section" aria-label={t('Recensioni dei clienti', 'Customer reviews')}>
      <div className="container">
        <SectionTitle
          eyebrow={t('Le vostre parole', 'In your words')}
          title={t('Non lo diciamo noi, lo dice il vostro palato!', 'Don’t just take our word for it!')}
          as="h2"
        />
        <iframe
          ref={frameRef}
          className="reviews-widget"
          src={widgetUrl}
          title={t('Recensioni Google dei clienti di Tortatelier', 'Tortatelier customer reviews on Google')}
          loading="lazy"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
          style={height === null ? undefined : { height: `${height}px` }}
        />
        <p className="center reviews-link">
          <a
            className="btn btn--dark"
            href={siteInfo.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('Leggi tutte le recensioni (si apre in una nuova scheda)', 'Read all reviews (opens in a new tab)')}
          >
            {t('Leggi tutte le recensioni', 'Read all reviews')}
          </a>
        </p>
      </div>
    </section>
  );
}
