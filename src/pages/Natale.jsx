import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, Snowflake, Sparkles, TreePine } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProductGallery from '../components/ProductGallery';
import { christmasPhotos } from '../data/natale';
import '../styles/natale.css';
import { useLanguage } from '../data/i18n';

export default function Natale() {
  const { path, t } = useLanguage();
  return (
    <div className="christmas">
      <div className="christmas__hero">
        <PageHero eyebrow={t('Il Natale di Tortatelier', 'Christmas at Tortatelier')} title={t('Panettoni artigianali, cioccolato e magia di Natale', 'Artisan panettone, chocolate and Christmas magic')} text={t('Scopri a Milano le nostre specialità natalizie artigianali: panettoni, creazioni di cioccolato e idee regalo da condividere durante le feste.', 'Discover our artisan Christmas specialities in Milan: panettone, chocolate creations and gifts to share during the festive season.')} />
        <div className="christmas__decor" aria-hidden="true">
          <Snowflake className="christmas__snowflake" />
          <TreePine className="christmas__tree" />
          <Sparkles className="christmas__sparkles" />
        </div>
      </div>
      <section className="section christmas__gallery">
        <div className="container">
          <div className="christmas__intro">
            <Sparkles size={24} aria-hidden="true" />
            <h2>{t('Panettoni e regali di Natale', 'Panettone and Christmas gifts')}</h2>
            <p>{t('Da Tortatelier trovi panettoni artigianali e dolci natalizi da condividere o regalare. Scopri anche le nostre creazioni di cioccolato per rendere speciali le feste.', 'At Tortatelier, discover handmade panettone and Christmas treats to share or give as gifts. Enjoy traditional Italian panettone and chocolate creations for a special festive season.')}</p>
            <p>{t('Ti aspettiamo nella nostra pasticceria in via Pietro Maroncelli 9 a Milano, vicino a Porta Garibaldi. Contattaci per conoscere disponibilità e modalità di ordinazione.', 'Visit our pastry shop at Via Pietro Maroncelli 9 in Milan, near Porta Garibaldi. Contact us for availability and ordering information.')}</p>
            <Link to={path('/contatti/')} className="btn christmas__button">{t('Contattaci per ordinare', 'Contact us to order')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="christmas__catalog">
            <div>
              <h2>{t('Catalogo Natale 2026', 'Christmas catalogue 2026')}</h2>
              <p>{t('Scarica il catalogo in formato PDF e scopri le nostre proposte per le feste. Per informazioni e ordinazioni, contattaci.', 'Download our PDF catalogue (in Italian) to discover our festive selection. Contact us for information and orders.')}</p>
            </div>
            <a href={`${import.meta.env.BASE_URL}catalogo-natale-2026.pdf`} download="Catalogo_Natale_2026_TortAtelier.pdf" className="btn christmas__catalog-button">
              <FileDown size={18} aria-hidden="true" /> {t('Scarica il catalogo PDF', 'Download the PDF catalogue')}
            </a>
          </div>
          <ProductGallery photos={christmasPhotos} />
          {christmasPhotos.length === 0 && <p className="center">{t('Nessuna foto disponibile.', 'No photos available.')}</p>}
        </div>
      </section>
    </div>
  );
}
