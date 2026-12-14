import { Fragment, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, TreePine, X } from 'lucide-react';
import Logo from './Logo';
import { navLinks } from '../data/siteInfo';
import { languages, translatedPath, useLanguage } from '../data/i18n';
import '../styles/header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, search } = useLocation();
  const { language, path, t } = useLanguage();
  const labels = ['Home', 'About us', 'Products', 'Cakes', 'Catering', 'Christmas', 'Contact'];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="container header__inner">
        <Logo showName />
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? t('Chiudi il menu', 'Close menu') : t('Apri il menu', 'Open menu')}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <nav id="main-nav" className="nav" aria-label={t('Navigazione principale', 'Main navigation')}>
          <ul>
            {navLinks.map((l, index) => (
              <li key={l.to}>
                <NavLink to={path(l.to)} end={l.to === '/'} className={({ isActive }) => `nav__link${l.to === '/natale/' ? ' nav__link--christmas' : ''}${isActive ? ' is-active' : ''}`}>
                  {l.to === '/natale/' && <TreePine className="nav__christmas-icon" size={17} aria-hidden="true" />}
                  {t(l.label, labels[index])}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="language-switch" aria-label={t('Lingua', 'Language')}>
          {languages.map((locale, index) => (
            <Fragment key={locale}>
              {index > 0 && <span aria-hidden="true">|</span>}
              <Link to={`${translatedPath(pathname, locale)}${search}`} lang={locale} aria-current={language === locale ? 'page' : undefined}>{locale.toUpperCase()}</Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  );
}
