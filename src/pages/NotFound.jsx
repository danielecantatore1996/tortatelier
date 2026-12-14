import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useLanguage } from '../data/i18n';

export default function NotFound() {
  const { path, t } = useLanguage();
  return (
    <>
      <PageHero eyebrow={t('Errore 404', 'Error 404')} title={t('Pagina non trovata', 'Page not found')} text={t('La pagina che cerchi non esiste o è stata spostata.', 'The page you are looking for does not exist or has moved.')} />
      <section className="section center"><Link to={path('/')} className="btn btn--dark">{t('Torna alla home', 'Back to home')}</Link></section>
    </>
  );
}
