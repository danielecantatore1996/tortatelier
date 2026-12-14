import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake } from 'lucide-react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import GoogleReviews from '../components/GoogleReviews';
import { products } from '../data/products';
import christmasImage from '../assets/natale/006-panettone-su-una-confezione-natalizia-davanti-a-un-albero.jpeg';
import cateringImage from '../assets/catering/004-tavolo-catering-con-bicchieri-e-personale.jpeg';
import '../styles/home.css';
import { useLanguage } from '../data/i18n';
import { englishPhotoAlt } from '../data/englishPhotoAlt';
import { extraPhotoAlt } from '../data/extraPhotoAlt';

const cakePhotos = products.filter((product) => product.category === 'torte').slice(0, 6);

export default function Home() {
  const { language, path, t } = useLanguage();
  return (
    <>
      <Hero />

      <div className="home-content">
      <section className="section home-christmas">
        <div className="container home-christmas__inner">
          <Reveal className="home-christmas__text">
            <span className="eyebrow"><Snowflake size={16} aria-hidden="true" /> {t('La magia delle feste', 'The magic of the festive season')}</span>
            <h2>{t('Il Natale di Tortatelier', 'Christmas at Tortatelier')}</h2>
            <p>{t('Scopri i panettoni artigianali, le creazioni di cioccolato e le idee regalo di Natale della nostra pasticceria a Milano.', 'Discover artisan panettone, chocolate creations and Christmas gift ideas from our pastry shop in Milan.')}</p>
            <Link to={path('/natale/')} className="btn home-christmas__button">{t('Scopri panettoni e regali di Natale', 'Discover panettone and Christmas gifts')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="home-christmas__media" delay={120}>
            <img src={christmasImage} alt={t("Panettone su una confezione natalizia davanti all'albero di Natale", 'Panettone on a Christmas box in front of a Christmas tree')} loading="lazy" decoding="async" width="1024" height="1024" />
          </Reveal>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t('Torte personalizzate', 'Custom cakes')} title={t('Un assaggio con gli occhi', 'A feast for the eyes')} />
          </Reveal>
          <div className="mosaic">
            {cakePhotos.map((g, i) => (
              <Reveal key={g.id} delay={i * 60} className="mosaic__item">
                <Link to={path('/torte/')} aria-label={`${language === 'it' ? g.alt : language === 'en' ? englishPhotoAlt(g, i) : extraPhotoAlt(g, i, language)} - ${t('vai alle torte', 'view cakes')}`}>
                  <img src={g.image} alt={language === 'it' ? g.alt : language === 'en' ? englishPhotoAlt(g, i) : extraPhotoAlt(g, i, language)} loading="lazy" width="800" height="600" />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="center mt">
            <Link to={path('/torte/')} className="btn btn--dark">{t('Scopri le nostre torte', 'Discover our cakes')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section home-catering">
        <div className="container home-catering__inner">
          <Reveal className="home-catering__text">
            <SectionTitle align="left" eyebrow={t('I vostri eventi', 'Your events')} title="Catering" />
            <p>{t('Per i vostri eventi organizziamo catering con proposte artigianali dolci e salate, bevande e servizio di camerieri.', 'For your events, we provide catering with artisan sweet and savoury food, drinks and waiter service.')}</p>
            <Link to={path('/catering/')} className="btn btn--dark">{t('Scopri il catering', 'Discover our catering')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="home-catering__media" delay={120}>
            <img src={cateringImage} alt={t('Tavolo catering con bicchieri e personale', 'Catering table with glasses and staff')} loading="lazy" decoding="async" width="1024" height="1024" />
          </Reveal>
        </div>
      </section>

      <GoogleReviews />
      </div>
    </>
  );
}
