import { Link } from "react-router-dom";
import { siteInfo, img } from "../data/siteInfo";
import { useLanguage } from "../data/i18n";

export default function Hero() {
  const { path, t } = useLanguage();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__bg"
        src={img("site/torta-gialla.png")}
        alt=""
        fetchpriority="high"
      />
      <div className="hero__overlay" />
      <div className="container hero__content">
        <span className="eyebrow eyebrow--light">
          {siteInfo.name} · {t(siteInfo.tagline, 'Artisan pastry shop')} · Bakery lab
        </span>
        <h1 id="hero-title">{t("L' arte di creare momenti indimenticabili.", "The art of creating unforgettable moments.")}</h1>
        <p>
          {t(siteInfo.description, 'We make cakes, pastries, croissants, coffee breaks and catering with carefully selected ingredients and plenty of passion.')}
          <br />
          {t('Ci troviamo nel cuore di Porta Garibaldi a Milano, vienici a trovare!', 'Find us in the heart of Porta Garibaldi in Milan. Come and visit us!')}
        </p>
        <Link to={path('/prodotti/')} className="btn btn--dark">
          {t('Scopri i nostri prodotti', 'Discover our products')}
        </Link>
      </div>
    </section>
  );
}
