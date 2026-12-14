import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProductGallery from '../components/ProductGallery';
import { cateringPhotos } from '../data/catering';
import { useLanguage } from '../data/i18n';

export default function Catering() {
  const { path, t } = useLanguage();
  return (
    <>
      <PageHero eyebrow={t('I vostri eventi', 'Your events')} title={t('Catering per eventi a Milano', 'Event catering in Milan')} text={t('Organizziamo catering professionali per i vostri eventi, con proposte dolci e salate artigianali, bevande alcoliche e analcoliche e servizio di camerieri. Ogni dettaglio è pensato per rendere speciale la vostra occasione.', 'We provide professional catering for your events, with artisan sweet and savoury food, alcoholic and non-alcoholic drinks, and waiter service. Every detail is designed to make your occasion special.')} />
      <section className="section">
        <div className="container">
          <div className="center gallery-actions">
            <Link to={path('/contatti/')} className="btn btn--dark">{t('Parlaci del tuo evento', 'Tell us about your event')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ProductGallery photos={cateringPhotos} />
          {cateringPhotos.length === 0 && <p className="center">{t('Nessuna foto disponibile.', 'No photos available.')}</p>}
        </div>
      </section>
    </>
  );
}
