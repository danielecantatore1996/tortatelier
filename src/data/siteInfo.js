// =====================================================================
//  DATI DELLA PASTICCERIA - modifica qui nome, contatti, orari, social
//  I valori segnati "DA INSERIRE" sono segnaposto: sostituiscili con
//  i dati reali. Nessun dato è stato inventato.
// =====================================================================

import { getLanguage, languages, normalizePath, pagePaths, translatedPath } from './i18n';

const BASE = import.meta.env.BASE_URL;
export const img = (path) => `${BASE}images/${path}`;

export const siteInfo = {
  name: "Tortatelier",
  legalName: "Gade s.n.c. di Carlo Demarco e Gambelli",
  vatAndFiscalCode: "12097890961",
  tagline: "Pasticceria artigianale",
  logoImage: img("logo-tortatelier.png"),
  shareImage: img("site/torta-gialla.png"),
  shareImageAlt: "Torta artigianale di Tortatelier con glassa gialla",
  description:
    "Prepariamo torte, pasticcini, croissant, coffee break e catering con materie prime selezionate e tanta passione.",
  url: "https://www.tortatelier.it/",

  address: {
    street: "Via Pietro Maroncelli, 9",
    city: "20154 Milano",
  },
  phone: "+39 02 62 08 76 69",
  phoneLink: "+390262087669", // solo cifre, con prefisso internazionale
  email: "info@tortatelier.it",
  delivery: {
    home: "€12,00",
    outsideMilan: "Prezzo su richiesta",
  },
  // Inserire solo dopo aver verificato il numero WhatsApp Business.
  whatsappNumber: "",
  whatsappMessage: "Buongiorno, vorrei avere informazioni sui vostri prodotti.",

  instagram: "https://www.instagram.com/tortatelier/?hl=it",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Tortatelier/@45.4829226,9.1832533,17z/data=!4m8!3m7!1s0x4786c1315b282185:0x74134d8bc0be2000!8m2!3d45.4829226!4d9.1832533!9m1!1b1!16s%2Fg%2F12hpgxhfl?hl=it",

  // Testo cercato su Google Maps: scrivi l'indirizzo reale della pasticceria
  mapsQuery: "Via Pietro Maroncelli 9, 20154 Milano",

  hours: [
    {
      day: "Lunedì - Venerdì",
      dayEn: "Monday - Friday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      time: "7:30 - 18:30",
    },
    { day: "Sabato", dayEn: "Saturday", days: ["Saturday"], time: "8:00 - 13:00" },
    { day: "Domenica", dayEn: "Sunday", days: ["Sunday"], time: "Chiuso" },
  ],
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteInfo.mapsQuery)}`;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/chi-siamo/", label: "Chi siamo" },
  { to: "/prodotti/", label: "Prodotti" },
  { to: "/torte/", label: "Torte" },
  { to: "/catering/", label: "Catering" },
  { to: "/natale/", label: "Natale" },
  { to: "/contatti/", label: "Contatti" },
];

export const seo = {
  "/": {
    title: "Tortatelier | Pasticceria artigianale a Milano",
    description:
      "Tortatelier, pasticceria artigianale vicino a Porta Garibaldi: torte, pasticcini, colazione e catering a Milano.",
  },
  "/chi-siamo": {
    title: "Chi siamo | Tortatelier",
    description:
      "La storia, la filosofia e i valori di Tortatelier: passione, qualità delle materie prime e lavorazione artigianale.",
  },
  "/prodotti": {
    title: "Pasticceria e colazione | Tortatelier",
    description:
      "Scopri pasticcini, biscotti, croissant e altre specialità artigianali di Tortatelier, dalla colazione alla pasticceria.",
  },
  "/torte": {
    title: "Torte personalizzate a Milano | Tortatelier",
    description:
      "Torte artigianali personalizzate su ordinazione a Milano, per compleanni e occasioni speciali. Scopri le creazioni di Tortatelier.",
  },
  "/catering": {
    title: "Catering per eventi a Milano | Tortatelier",
    description:
      "Catering per eventi a Milano con proposte artigianali dolci e salate, bevande e servizio di camerieri.",
  },
  "/natale": {
    title: "Panettoni artigianali e cioccolato a Milano | Tortatelier",
    description:
      "Panettoni artigianali, cioccolato e idee regalo di Natale a Milano. Scopri il catalogo Tortatelier e contattaci per ordinare.",
  },
  "/contatti": {
    title: "Contatti e orari | Tortatelier",
    description:
      "Trova Tortatelier in via Pietro Maroncelli a Milano: indirizzo, telefono, orari di apertura e contatti.",
  },
  "/privacy": {
    title: "Privacy Policy | Tortatelier",
    description:
      "Informativa sul trattamento dei dati personali di Tortatelier.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | Tortatelier",
    description:
      "Informativa sull\u2019uso dei cookie del sito di Tortatelier.",
  },
  "/en": {
    title: "Tortatelier | Artisan pastry shop in Milan",
    description: "Discover artisan cakes, pastries, breakfast and catering at Tortatelier, near Porta Garibaldi in Milan.",
  },
  "/en/about": {
    title: "Our story | Tortatelier Milan",
    description: "Meet the pastry chefs behind Tortatelier and discover our story, craftsmanship and carefully selected ingredients in Milan.",
  },
  "/en/products": {
    title: "Artisan pastries and breakfast in Milan | Tortatelier",
    description: "Discover artisan pastries, biscuits, croissants and breakfast treats at Tortatelier in Milan.",
  },
  "/en/cakes": {
    title: "Custom cakes in Milan | Tortatelier",
    description: "Discover handmade custom cakes made to order in Milan for birthdays and special occasions at Tortatelier.",
  },
  "/en/catering": {
    title: "Event catering in Milan | Tortatelier",
    description: "Catering for events in Milan with artisan sweet and savoury food, drinks and waiter service.",
  },
  "/en/christmas": {
    title: "Artisan panettone and Christmas chocolate in Milan | Tortatelier",
    description: "Discover handmade panettone, Christmas chocolates and festive gift ideas in Milan. Explore Tortatelier's catalogue and contact us to order.",
  },
  "/en/contact": {
    title: "Contact and opening hours | Tortatelier Milan",
    description: "Visit Tortatelier on Via Pietro Maroncelli in Milan. Find our address, phone number, opening hours and contact details.",
  },
  "/en/privacy": {
    title: "Privacy Policy | Tortatelier",
    description: "Information about how Tortatelier processes personal data.",
  },
  "/en/cookie-policy": {
    title: "Cookie Policy | Tortatelier",
    description: "Information about the use of cookies on the Tortatelier website.",
  },
};

Object.assign(seo, {
  '/fr': { title: 'Tortatelier | Pâtisserie artisanale à Milan', description: 'Découvrez les gâteaux, pâtisseries, petits-déjeuners et services traiteur artisanaux de Tortatelier, près de Porta Garibaldi à Milan.' },
  '/fr/notre-histoire': { title: 'Notre histoire | Tortatelier Milan', description: 'Rencontrez les pâtissiers de Tortatelier et découvrez leur histoire, leur savoir-faire et leurs ingrédients sélectionnés à Milan.' },
  '/fr/produits': { title: 'Pâtisseries et petit-déjeuner à Milan | Tortatelier', description: 'Découvrez les pâtisseries artisanales, biscuits, croissants et douceurs pour le petit-déjeuner de Tortatelier à Milan.' },
  '/fr/gateaux': { title: 'Gâteaux personnalisés à Milan | Tortatelier', description: 'Découvrez nos gâteaux artisanaux personnalisés sur commande à Milan pour anniversaires et occasions spéciales.' },
  '/fr/traiteur': { title: 'Traiteur pour événements à Milan | Tortatelier', description: 'Service traiteur à Milan avec créations artisanales sucrées et salées, boissons et service de serveurs.' },
  '/fr/noel': { title: 'Panettone artisanal et chocolat de Noël à Milan | Tortatelier', description: 'Découvrez nos panettones artisanaux, chocolats et cadeaux de Noël à Milan. Consultez le catalogue Tortatelier et contactez-nous.' },
  '/fr/contact': { title: 'Contact et horaires | Tortatelier Milan', description: 'Retrouvez Tortatelier via Pietro Maroncelli à Milan : adresse, téléphone, horaires et coordonnées.' },
  '/fr/confidentialite': { title: 'Politique de confidentialité | Tortatelier', description: 'Informations sur le traitement des données personnelles par Tortatelier.' },
  '/fr/cookies': { title: 'Politique des cookies | Tortatelier', description: 'Informations sur l’utilisation des cookies sur le site de Tortatelier.' },
  '/es': { title: 'Tortatelier | Pastelería artesanal en Milán', description: 'Descubre tartas, pasteles, desayunos y catering artesanal en Tortatelier, cerca de Porta Garibaldi en Milán.' },
  '/es/nosotros': { title: 'Nuestra historia | Tortatelier Milán', description: 'Conoce a los pasteleros de Tortatelier y descubre su historia, artesanía e ingredientes seleccionados en Milán.' },
  '/es/productos': { title: 'Pasteles y desayuno en Milán | Tortatelier', description: 'Descubre pasteles artesanales, galletas, cruasanes y dulces para el desayuno en Tortatelier, Milán.' },
  '/es/tartas': { title: 'Tartas personalizadas en Milán | Tortatelier', description: 'Descubre tartas artesanales personalizadas por encargo en Milán para cumpleaños y ocasiones especiales.' },
  '/es/catering': { title: 'Catering para eventos en Milán | Tortatelier', description: 'Catering para eventos en Milán con propuestas artesanales dulces y saladas, bebidas y servicio de camareros.' },
  '/es/navidad': { title: 'Panettone artesanal y chocolate navideño en Milán | Tortatelier', description: 'Descubre panettones artesanales, chocolate y regalos de Navidad en Milán. Consulta el catálogo Tortatelier y contáctanos.' },
  '/es/contacto': { title: 'Contacto y horarios | Tortatelier Milán', description: 'Visita Tortatelier en Via Pietro Maroncelli, Milán: dirección, teléfono, horarios y datos de contacto.' },
  '/es/privacidad': { title: 'Política de privacidad | Tortatelier', description: 'Información sobre el tratamiento de datos personales por parte de Tortatelier.' },
  '/es/cookies': { title: 'Política de cookies | Tortatelier', description: 'Información sobre el uso de cookies en el sitio web de Tortatelier.' },
});

export function getPageMetadata(pathname) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const data = seo[path];
  if (!data) return null;
  const url = new URL(path === "/" ? "/" : `${path}/`, siteInfo.url).href;
  const image = new URL(siteInfo.shareImage, siteInfo.url).href;
  const language = getLanguage(path);
  const italianPath = translatedPath(path, 'it');
  if (!pagePaths[italianPath] || translatedPath(italianPath, language) !== normalizePath(path)) {
    throw new Error(`Missing language mapping for ${path}`);
  }
  return {
    ...data,
    url,
    language,
    alternates: Object.fromEntries(languages.map((locale) => [locale, new URL(translatedPath(italianPath, locale), siteInfo.url).href])),
    openGraph: {
      "og:title": data.title,
      "og:description": data.description,
      "og:url": url,
      "og:image": image,
      "og:image:alt": { it: siteInfo.shareImageAlt, en: "Tortatelier artisan cake with yellow glaze", fr: "Gâteau artisanal Tortatelier au glaçage jaune", es: "Tarta artesanal de Tortatelier con glaseado amarillo" }[language],
      "og:type": "website",
      "og:site_name": siteInfo.name,
      "og:locale": { it: "it_IT", en: "en_GB", fr: "fr_FR", es: "es_ES" }[language],
    },
  };
}
