import { useLocation } from 'react-router-dom';
import { translations } from './translations';

export const languages = ['it', 'en', 'fr', 'es'];

export const pagePaths = {
  '/': '/en/',
  '/chi-siamo/': '/en/about/',
  '/prodotti/': '/en/products/',
  '/torte/': '/en/cakes/',
  '/catering/': '/en/catering/',
  '/natale/': '/en/christmas/',
  '/contatti/': '/en/contact/',
  '/privacy/': '/en/privacy/',
  '/cookie-policy/': '/en/cookie-policy/',
};

export const extraPaths = {
  fr: {
    '/': '/fr/', '/chi-siamo/': '/fr/notre-histoire/', '/prodotti/': '/fr/produits/',
    '/torte/': '/fr/gateaux/', '/catering/': '/fr/traiteur/', '/natale/': '/fr/noel/',
    '/contatti/': '/fr/contact/', '/privacy/': '/fr/confidentialite/', '/cookie-policy/': '/fr/cookies/',
  },
  es: {
    '/': '/es/', '/chi-siamo/': '/es/nosotros/', '/prodotti/': '/es/productos/',
    '/torte/': '/es/tartas/', '/catering/': '/es/catering/', '/natale/': '/es/navidad/',
    '/contatti/': '/es/contacto/', '/privacy/': '/es/privacidad/', '/cookie-policy/': '/es/cookies/',
  },
};

export function normalizePath(path) {
  return path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
}

export function getLanguage(path) {
  return path.match(/^\/(en|fr|es)(?:\/|$)/)?.[1] || 'it';
}

export function translatedPath(path, language) {
  const normalized = normalizePath(path);
  const italian = Object.keys(pagePaths).find((key) =>
    key === normalized || pagePaths[key] === normalized || Object.values(extraPaths).some((paths) => paths[key] === normalized));
  if (!italian) return language === 'it' ? '/' : `/${language}/`;
  if (language === 'it') return italian;
  return language === 'en' ? pagePaths[italian] : extraPaths[language][italian];
}

export function useLanguage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  return {
    language,
    en: language === 'en',
    path: (italianPath) => translatedPath(italianPath, language),
    t: (italian, english) => {
      if (language === 'it') return italian;
      if (language === 'en') return english;
      const translated = translations[language][english];
      if (translated === undefined) throw new Error(`Missing ${language} translation: ${english}`);
      return translated;
    },
  };
}
