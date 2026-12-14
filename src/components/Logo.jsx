import { Link } from 'react-router-dom';
import { siteInfo } from '../data/siteInfo';
import { useLanguage } from '../data/i18n';

export default function Logo({ light = false, showName = false }) {
  const { path, t } = useLanguage();
  return (
    <Link to={path('/')} className={`logo${light ? ' logo--light' : ''}`} aria-label={`${siteInfo.name} - ${t('Home', 'Home')}`}>
      {siteInfo.logoImage ? (
        <>
          <img className="logo__image" src={siteInfo.logoImage} alt={siteInfo.name} />
          {showName && <span className="logo__wordmark">{siteInfo.name}</span>}
        </>
      ) : (
        <>
          <span className="logo__mark" aria-hidden="true">T</span>
          <span className="logo__text">
            <span className="logo__name">{siteInfo.name}</span>
            <span className="logo__tag">{t(siteInfo.tagline, 'Artisan pastry shop')}</span>
          </span>
        </>
      )}
    </Link>
  );
}
