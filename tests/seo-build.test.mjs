import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { photoAlt } from '../src/data/photoAlt.js';
import { extraPhotoAlt } from '../src/data/extraPhotoAlt.js';

const pages = [
  ['', 'L&#x27; arte di creare momenti indimenticabili.'],
  ['chi-siamo/', 'Una pasticceria fatta di mani e passione'],
  ['prodotti/', 'I nostri prodotti'],
  ['torte/', 'Torte personalizzate a Milano'],
  ['catering/', 'Catering per eventi a Milano'],
  ['natale/', 'Panettoni artigianali, cioccolato e magia di Natale'],
  ['contatti/', 'Vieni a trovarci'],
  ['privacy/', 'Privacy Policy'],
  ['cookie-policy/', 'Cookie Policy'],
];

const englishPages = [
  ['en/', 'The art of creating unforgettable moments.'],
  ['en/about/', 'A pastry shop built on craftsmanship and passion'],
  ['en/products/', 'Our products'],
  ['en/cakes/', 'Custom cakes in Milan'],
  ['en/catering/', 'Event catering in Milan'],
  ['en/christmas/', 'Artisan panettone, chocolate and Christmas magic'],
  ['en/contact/', 'Come and visit us'],
  ['en/privacy/', 'Privacy Policy'],
  ['en/cookie-policy/', 'Cookie Policy'],
];

const frenchPages = [
  ['fr/', 'L’art de créer des moments inoubliables.'],
  ['fr/notre-histoire/', 'Une pâtisserie façonnée par le savoir-faire et la passion'],
  ['fr/produits/', 'Nos produits'],
  ['fr/gateaux/', 'Gâteaux personnalisés à Milan'],
  ['fr/traiteur/', 'Service traiteur pour événements à Milan'],
  ['fr/noel/', 'Panettones artisanaux, chocolat et magie de Noël'],
  ['fr/contact/', 'Venez nous rendre visite'],
  ['fr/confidentialite/', 'Politique de confidentialité'],
  ['fr/cookies/', 'Politique des cookies'],
];

const spanishPages = [
  ['es/', 'El arte de crear momentos inolvidables.'],
  ['es/nosotros/', 'Una pastelería hecha de manos y pasión'],
  ['es/productos/', 'Nuestros productos'],
  ['es/tartas/', 'Tartas personalizadas en Milán'],
  ['es/catering/', 'Catering para eventos en Milán'],
  ['es/navidad/', 'Panettones artesanales, chocolate y magia navideña'],
  ['es/contacto/', 'Ven a visitarnos'],
  ['es/privacidad/', 'Política de privacidad'],
  ['es/cookies/', 'Política de cookies'],
];

test('le pagine pubblicate contengono contenuti, metadati e risorse indicizzabili', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [path, heading] of pages) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title);
    assert.ok(description);
    assert.ok(!titles.has(title));
    assert.ok(!descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
    assert.ok(html.includes(heading));
    const url = `https://www.tortatelier.it/${path}`;
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`));
    for (const [property, value] of Object.entries({
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': 'https://www.tortatelier.it/images/site/torta-gialla.png',
      'og:image:alt': 'Torta artigianale di Tortatelier con glassa gialla',
      'og:type': 'website',
    })) {
      assert.ok(html.includes(`<meta property="${property}" content="${value}"`), `${path}: ${property}`);
      assert.equal((html.match(new RegExp(`property="${property}"`, 'g')) || []).length, 1);
    }
    const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    assert.ok(json);
    const business = JSON.parse(json);
    assert.equal(business['@type'], 'Bakery');
    assert.equal(business.url, 'https://www.tortatelier.it/');
    assert.equal(business.image, 'https://www.tortatelier.it/images/site/torta-gialla.png');
    assert.equal(business.logo, 'https://www.tortatelier.it/images/logo-tortatelier.png');
    assert.deepEqual(business.openingHoursSpecification.map(({ dayOfWeek, opens, closes }) => ({ dayOfWeek, opens, closes })), [
      { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:30' },
      { dayOfWeek: ['Saturday'], opens: '08:00', closes: '13:00' },
      { dayOfWeek: ['Sunday'], opens: '00:00', closes: '00:00' },
    ]);
    assert.ok(html.includes('7:30 - 18:30') && html.includes('8:00 - 13:00') && html.includes('Chiuso'));
    for (const [, url] of html.matchAll(/(?:src|href)="(\/(?:assets|images)\/[^"]+)"/g)) {
      await access(join('dist', decodeURIComponent(url.replace(/&amp;/g, '&')).slice(1)));
    }
  }
});

test('le quattro versioni hanno pagine e collegamenti hreflang reciproci', async () => {
  const sets = { it: pages, en: englishPages, fr: frenchPages, es: spanishPages };
  for (let i = 0; i < pages.length; i++) {
    for (const [language, entries] of Object.entries(sets)) {
      const [path, heading] = entries[i];
      const html = await readFile(join('dist', path, 'index.html'), 'utf8');
      assert.ok(html.includes(`<html lang="${language}">`), path);
      assert.ok(html.includes(heading), path);
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
      assert.ok(html.includes(`<link rel="canonical" href="https://www.tortatelier.it/${path}"`), path);
      const switcher = html.match(/<nav class="language-switch"[^>]*>(.*?)<\/nav>/)?.[1];
      for (const [alternateLanguage, alternateEntries] of Object.entries(sets)) {
        const [alternatePath] = alternateEntries[i];
        assert.ok(html.includes(`<link rel="alternate" hreflang="${alternateLanguage}" href="https://www.tortatelier.it/${alternatePath}"`), path);
        assert.ok(switcher?.includes(`lang="${alternateLanguage}"`) && switcher.includes(`href="/${alternatePath}"`), path);
      }
    }
  }
  for (const [path, alt, label, disclaimer] of [
    ['fr/noel/', 'Panettone artisanal à la pistache tenu dans les mains', 'Contactez-nous pour commander', 'en italien'],
    ['es/navidad/', 'Panettone artesanal de pistacho sostenido con las manos', 'Contáctanos para hacer un pedido', 'en italiano'],
  ]) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert.ok(html.includes(`alt="${alt}"`) && html.includes(label) && html.includes(disclaimer), path);
  }
  for (const [path, expected] of [['fr/confidentialite/', 'Texte provisoire.'], ['fr/cookies/', 'Texte provisoire.'], ['es/privacidad/', 'Texto provisional.'], ['es/cookies/', 'Texto provisional.']]) {
    assert.ok((await readFile(join('dist', path, 'index.html'), 'utf8')).includes(expected), path);
  }
});

test('le foto esistenti hanno descrizioni francesi e spagnole specifiche', async () => {
  for (const [directory, category] of [
    ['natale', null], ['catering', null], ['product-gallery/biscotteria', 'biscotteria'],
    ['product-gallery/colazione', 'colazione'], ['product-gallery/pasticceria', 'pasticceria'],
    ['product-gallery/torte', 'torte'],
  ]) {
    const files = await readdir(join('src', 'assets', directory));
    for (const file of files.filter((name) => /\.(jpeg|jpg|webp)$/i.test(name))) {
      for (const language of ['fr', 'es']) {
        const alt = extraPhotoAlt({ id: `/${directory}/${file}`, category }, 0, language);
        assert.doesNotMatch(alt, /Tortatelier, (?:photo|foto) \d+$/, `${language}: ${file}`);
      }
    }
  }
});

test('ogni pagina inglese è indicizzabile e collegata alla corrispondente pagina italiana', async () => {
  for (let i = 0; i < pages.length; i++) {
    const [italianPath] = pages[i];
    const [englishPath, heading] = englishPages[i];
    const italianUrl = `https://www.tortatelier.it/${italianPath}`;
    const englishUrl = `https://www.tortatelier.it/${englishPath}`;
    const italian = await readFile(join('dist', italianPath, 'index.html'), 'utf8');
    const english = await readFile(join('dist', englishPath, 'index.html'), 'utf8');
    assert.match(italian, /<html lang="it">/);
    assert.match(english, /<html lang="en">/);
    assert.ok(english.includes(heading), englishPath);
    assert.equal((english.match(/<h1(?:\s|>)/g) || []).length, 1, englishPath);
    assert.match(english, /<title>[^<]+<\/title>/);
    assert.match(english, /<meta name="description" content="[^"]+"/);
    assert.ok(english.includes(`<link rel="canonical" href="${englishUrl}"`));
    assert.ok(english.includes('<meta property="og:locale" content="en_GB"'));
    for (const html of [italian, english]) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="it" href="${italianUrl}"`));
      assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${englishUrl}"`));
      const languageSwitch = html.match(/<nav class="language-switch"[^>]*>(.*?)<\/nav>/)?.[1];
      assert.ok(languageSwitch?.includes(`lang="it"`) && languageSwitch.includes(`href="/${italianPath}"`));
      assert.ok(languageSwitch?.includes(`lang="en"`) && languageSwitch.includes(`href="/${englishPath}"`));
    }
  }
  const christmas = await readFile(join('dist', 'en', 'christmas', 'index.html'), 'utf8');
  assert.match(christmas, /handmade panettone/);
  assert.match(christmas, /traditional Italian panettone/);
  assert.ok(christmas.includes('alt="Artisan pistachio panettone held in both hands"'));
  assert.ok(christmas.includes('href="/en/contact/"'));
  assert.ok(christmas.includes('PDF catalogue (in Italian)'));
  const cakes = await readFile(join('dist', 'en', 'cakes', 'index.html'), 'utf8');
  assert.ok(cakes.includes('alt="Panettone in red Christmas packaging"'));
  assert.ok(cakes.includes('alt="White cake with blue decorations and red berries"'));
  const contact = await readFile(join('dist', 'en', 'contact', 'index.html'), 'utf8');
  assert.ok(contact.includes('Full name *') && contact.includes('Delivery information'));
  assert.ok(contact.includes('href="/en/privacy/"'));
  for (const path of ['privacy', 'cookie-policy']) {
    const policy = await readFile(join('dist', 'en', path, 'index.html'), 'utf8');
    assert.ok(policy.includes('Draft text.'), path);
  }
});

test('la pagina Natale presenta prodotti, località e collegamenti utili nei contenuti indicizzabili', async () => {
  const html = await readFile(join('dist', 'natale', 'index.html'), 'utf8');
  assert.match(html, /<title>Panettoni artigianali e cioccolato a Milano \| Tortatelier<\/title>/);
  assert.match(html, /<meta name="description" content="Panettoni artigianali, cioccolato e idee regalo di Natale a Milano\./);
  assert.match(html, /<h1>Panettoni artigianali, cioccolato e magia di Natale<\/h1>/);
  assert.match(html, /<h2>Panettoni e regali di Natale<\/h2>/);
  assert.match(html, /via Pietro Maroncelli 9 a Milano/);
  assert.match(html, /href="\/contatti\/"[^>]*>Contattaci per ordinare/);
  assert.match(html, /href="\/catalogo-natale-2026\.pdf"/);
  const home = await readFile(join('dist', 'index.html'), 'utf8');
  assert.match(home, /href="\/natale\/"[^>]*>Scopri panettoni e regali di Natale/);
});

test('la sitemap elenca gli indirizzi reali e il dominio resta configurato', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const allPages = [...pages, ...englishPages, ...frenchPages, ...spanishPages];
  assert.deepEqual(new Set(urls), new Set(allPages.map(([path]) => `https://www.tortatelier.it/${path}`)));
  assert.equal(urls.length, allPages.length);
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.match(robots, /Sitemap: https:\/\/www\.tortatelier\.it\/sitemap\.xml/);
  assert.doesNotMatch(robots, /^Disallow:\s*\/$/m);
  assert.equal((await readFile('dist/CNAME', 'utf8')).trim(), 'www.tortatelier.it');
});

test('i vecchi indirizzi Shopify rimandano alle pagine equivalenti', async () => {
  for (const [path, destination] of [
    ['pages/galleria', 'torte/'],
    ['pages/chi-siamo', 'chi-siamo/'],
    ['collections/torte-moderne', 'torte/'],
    ['collections/crostate-e-cream-tart', 'torte/'],
    ['collections/torte', 'torte/'],
    ['collections/all/torta', 'torte/'],
    ['collections/all', 'prodotti/'],
    ['collections/frontpage', ''],
  ]) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    const url = `https://www.tortatelier.it/${destination}`;
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${url}" />`), path);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`), path);
    assert.ok(html.includes(`<a href="${url}">`), path);
    await access(join('dist', destination, 'index.html'));
  }
});

test('l’indirizzo nel footer apre Google Maps', async () => {
  const html = await readFile(join('dist', 'index.html'), 'utf8');
  assert.match(html, /<a href="https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Via%20Pietro%20Maroncelli%209%2C%2020154%20Milano"[^>]*>Via Pietro Maroncelli, 9<br\/>20154 Milano<\/a>/);
});

test('la pagina contatti collega indirizzo e email', async () => {
  const html = await readFile(join('dist', 'contatti', 'index.html'), 'utf8');
  assert.match(html, /<h3>Indirizzo<\/h3><p><a href="https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Via%20Pietro%20Maroncelli%209%2C%2020154%20Milano"[^>]*>Via Pietro Maroncelli, 9<br\/>20154 Milano<\/a><\/p>/);
  assert.match(html, /<a href="mailto:info@tortatelier\.it">via email<\/a>/);
  assert.match(html, /<a href="mailto:info@tortatelier\.it">info@tortatelier\.it<\/a>/);
});

test('il pulsante Instagram precede le informazioni sulle consegne', async () => {
  const html = await readFile(join('dist', 'contatti', 'index.html'), 'utf8');
  const button = html.indexOf('Seguici su Instagram');
  const delivery = html.indexOf('Informazioni sulle consegne');
  assert.ok(button !== -1 && delivery !== -1 && button < delivery);
});

test('nella home il testo del catering precede la foto', async () => {
  const html = await readFile(join('dist', 'index.html'), 'utf8');
  const description = html.indexOf('Per i vostri eventi organizziamo catering');
  const image = html.indexOf('alt="Tavolo catering con bicchieri e personale"');
  assert.ok(description !== -1 && image !== -1 && description < image);
});

test('i nomi descrittivi diventano ALT e le nuove foto senza descrizione hanno un fallback', () => {
  assert.equal(photoAlt('../assets/catering/004-tavolo-con-bicchieri.jpeg', 'Foto catering 4'), 'Tavolo con bicchieri');
  assert.equal(photoAlt('../assets/catering/nuova-foto.webp', 'Foto catering 5'), 'Foto catering 5');
});

test('le nuove foto compaiono nelle gallerie pertinenti in tutte le lingue', async () => {
  for (const [path, alt] of [
    ['catering/', 'Stuzzichini salati con crema e fiori commestibili su un vassoio a specchio'],
    ['en/catering/', 'Savoury bites with cream and edible flowers on a mirrored tray'],
    ['prodotti/', 'Pasticciotto dorato su un piatto bianco'],
    ['fr/produits/', 'Pasticciotto doré sur une assiette blanche'],
    ['prodotti/', 'Crostatine con cubetti bianchi e menta su fondo verde lime'],
    ['es/productos/', 'Tartaletas con cubos blancos y menta sobre fondo verde lima'],
    ['torte/', 'Torta bianca con scritta e decorazioni di fiori rossi'],
    ['en/cakes/', 'White cake with a message and red flower decorations'],
  ]) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert.ok(html.includes(`alt="${alt}"`), `${path}: ${alt}`);
  }
});

test('le gallerie prerenderizzate mostrano ALT descrittivi per le foto', async () => {
  for (const [path, alt] of [
    ['', 'Torta arcobaleno con confetti colorati'],
    ['prodotti/', 'Croissant farcito su un piattino'],
    ['torte/', 'Torta a forma di abito verde con personaggio'],
    ['catering/', 'Tavolo catering con bicchieri e personale'],
    ['natale/', 'Panettone su una confezione natalizia davanti a un albero'],
    ['natale/', 'Panettone artigianale al pistacchio tenuto in mano'],
    ['natale/', 'Panettone personalizzato con decorazioni natalizie e candele'],
    ['natale/', 'Panettone e creazioni natalizie di cioccolato'],
    ['natale/', 'Croissant natalizio verde con fiocco di neve'],
    ['natale/', 'Panettoni artigianali e confezioni regalo di natale'],
    ['natale/', 'Panettone mela e cannella su confezione tortatelier'],
    ['natale/', 'Renna di cioccolato con sciarpa rossa'],
    ['natale/', 'Panettone artigianale tagliato con uvetta e canditi'],
  ]) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert.ok(html.includes(`alt="${alt}"`), `${path}: ${alt}`);
  }
});
