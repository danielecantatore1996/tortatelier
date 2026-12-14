import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import { siteInfo, navLinks, mapsUrl } from '../data/siteInfo';
import { useLanguage } from '../data/i18n';
import '../styles/footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const { path, t } = useLanguage();
  const labels = ['Home', 'About us', 'Products', 'Cakes', 'Catering', 'Christmas', 'Contact'];
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{t(siteInfo.description, 'We make cakes, pastries, croissants, coffee breaks and catering with carefully selected ingredients and plenty of passion.')}</p>
          <div className="footer__social">
            <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label={t('Instagram (si apre in una nuova scheda)', 'Instagram (opens in a new tab)')}>
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <nav aria-label={t('Collegamenti del sito', 'Site links')}>
          <h2 className="footer__title">{t('Esplora', 'Explore')}</h2>
          <ul>
            {navLinks.map((l, index) => (
              <li key={l.to}><Link to={path(l.to)}>{t(l.label, labels[index])}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">{t('Contatti', 'Contact')}</h2>
          <ul className="footer__contacts">
            <li><MapPin size={16} aria-hidden="true" /><a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${siteInfo.address.street}, ${siteInfo.address.city} ${t('su Google Maps (si apre in una nuova scheda)', 'on Google Maps (opens in a new tab)')}`}>{siteInfo.address.street}<br />{siteInfo.address.city}</a></li>
            <li><Phone size={16} aria-hidden="true" /><a href={`tel:${siteInfo.phoneLink}`}>{siteInfo.phone}</a></li>
            <li><Mail size={16} aria-hidden="true" />{siteInfo.email ? <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a> : <span>{t('Email da inserire', 'Email address not yet provided')}</span>}</li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{t('Orari', 'Opening hours')}</h2>
          <ul className="footer__hours">
            {siteInfo.hours.map((h) => (
              <li key={h.day}><span>{t(h.day, h.dayEn)}</span><span>{h.time === 'Chiuso' ? t('Chiuso', 'Closed') : h.time}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__company">{t('Dati societari', 'Company details')}: {siteInfo.legalName} · {t('P.IVA e CF', 'VAT and tax code')} {siteInfo.vatAndFiscalCode}</p>
          <p>© {year} {siteInfo.name}. {t('Tutti i diritti riservati.', 'All rights reserved.')}</p>
          <p className="footer__legal">
            <Link to={path('/privacy/')}>{t('Privacy Policy', 'Privacy Policy')}</Link>
            <Link to={path('/cookie-policy/')}>{t('Cookie Policy', 'Cookie Policy')}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
