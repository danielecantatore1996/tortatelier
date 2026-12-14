import { Link } from "react-router-dom";
import { Heart, Leaf, Award, Users } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import { img } from "../data/siteInfo";
import { useLanguage } from "../data/i18n";

const values = [
  {
    icon: Heart,
    title: "Passione",
    text: "Ogni dolce nasce dal piacere di creare qualcosa di buono per chi lo mangerà.",
  },
  {
    icon: Leaf,
    title: "Qualità",
    text: "Materie prime scelte con attenzione, senza scorciatoie.",
  },
  {
    icon: Award,
    title: "Artigianalità",
    text: "Lavorazioni manuali e tempi giusti, per un risultato autentico.",
  },
  {
    icon: Users,
    title: "Accoglienza",
    text: "Un luogo dove sentirsi a casa, tra consigli e sorrisi.",
  },
];

export default function ChiSiamo() {
  const { language, path, t } = useLanguage();
  const englishValues = [
    { title: 'Passion', text: 'Every dessert is born from the joy of creating something delicious for the people who will enjoy it.' },
    { title: 'Quality', text: 'Carefully selected ingredients, with no shortcuts.' },
    { title: 'Craftsmanship', text: 'Handmade with the time each recipe deserves, for an authentic result.' },
    { title: 'Hospitality', text: 'A place to feel at home, with friendly advice and smiles.' },
  ];
  return (
    <>
      <PageHero
        eyebrow={t('Chi siamo', 'About us')}
        title={t('Una pasticceria fatta di mani e passione', 'A pastry shop built on craftsmanship and passion')}
        text={t('Conosci Tortatelier: la nostra storia, il nostro modo di lavorare e ciò in cui crediamo.', 'Get to know Tortatelier: our story, the way we work and what we believe in.')}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src={img("site/benvenuti-tortatelier.webp")}
              alt={t('Un pasticcino Tortatelier con glassa rossa e cioccolato', 'A Tortatelier pastry with red glaze and chocolate')}
              loading="lazy"
              width="1171"
              height="768"
            />
          </Reveal>
          <Reveal className="split__text" delay={120}>
            <SectionTitle
              align="left"
              eyebrow={t('Presentazione', 'Welcome')}
              title={t('Benvenuti da Tortatelier', 'Welcome to Tortatelier')}
            />
            <p className="lead">
              {t('Nel cuore del quartiere Garibaldi, a Milano, il nostro laboratorio a vista è il cuore di Tortatelier.', 'In the heart of Milan’s Garibaldi neighbourhood, our open-view kitchen is the heart of Tortatelier.')}
            </p>
            <p>
              {t('Qui, tra creatività, ricerca e ingredienti selezionati, nascono dolci che raccontano la nostra passione.', 'Here, creativity, exploration and selected ingredients come together in desserts that express our passion.')}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container split split--reverse">
          <Reveal className="split__media">
            <img
              src={img("site/luca-e-carlo.jpg")}
              alt={t('Luca Gambelli e Carlo De Marco, i due pasticceri di Tortatelier', 'Luca Gambelli and Carlo De Marco, the pastry chefs at Tortatelier')}
              loading="lazy"
              width="768"
              height="1024"
            />
          </Reveal>
          <Reveal className="split__text" delay={120}>
            <SectionTitle
              align="left"
              eyebrow={t('La nostra storia', 'Our story')}
              title={t('Un incontro, un sogno condiviso', 'A meeting and a shared dream')}
            />
            <p>
              {t('Siamo Carlo Demarco e Luca Gambelli. Ci siamo incontrati a Milano come colleghi e abbiamo scoperto di condividere un sogno: dare vita a una pasticceria tutta nostra.', 'We are Carlo Demarco and Luca Gambelli. We met as colleagues in Milan and discovered that we shared a dream: to create a pastry shop of our own.')}
            </p>
            <p>
              {t('Dopo numerose esperienze tra pasticcerie e grandi cucine, abbiamo dato nuova vita a Tortatelier, a due passi da corso Como: il nostro piccolo mondo di colore, creatività e dolcezza.', 'After gaining experience in pastry shops and major kitchens, we breathed new life into Tortatelier, just steps from Corso Como: our little world of colour, creativity and sweetness.')}
            </p>
            <blockquote className="story-quote">
              {language === 'it' ? <>«Il nostro obiettivo è realizzare dolci che siano eleganti come un abito di <em>haute couture</em> e buoni come la torta della nonna.»</> : language === 'en' ? <>“Our aim is to create desserts as elegant as an <em>haute couture</em> dress and as delicious as grandma’s cake.”</> : t('Il nostro obiettivo è realizzare dolci che siano eleganti come un abito di haute couture e buoni come la torta della nonna.', 'Our aim is to create desserts as elegant as an haute couture dress and as delicious as grandma’s cake.')}
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src={img("site/materie-prime-lievitati.jpg")}
              alt={t('Assortimento di lievitati e prodotti da forno', 'Selection of leavened pastries and baked goods')}
              loading="lazy"
              width="1031"
              height="768"
            />
          </Reveal>
          <Reveal className="split__text" delay={120}>
            <SectionTitle
              align="left"
              eyebrow={t('Materie prime', 'Ingredients')}
              title={t('La qualità comincia dagli ingredienti', 'Quality begins with the ingredients')}
            />
            <p>
              {t('Burro, uova, farine, frutta e cioccolato: scegliamo ciò che entra nei nostri impasti con la massima attenzione, privilegiando la stagionalità.', 'Butter, eggs, flour, fruit and chocolate: we choose everything that goes into our recipes with great care, giving preference to seasonal ingredients.')}
            </p>
            <h3 className="subtitle">{t('Lavorazione artigianale', 'Artisan craftsmanship')}</h3>
            <p>
              {t('Impastiamo, farciamo e decoriamo a mano, rispettando i tempi di ogni ricetta. Per questo ogni dolce è leggermente unico.', 'We mix, fill and decorate by hand, respecting the time each recipe needs. That is why every dessert is a little different.')}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--beige section--values">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow={t('I nostri valori', 'Our values')}
              title={t('Ciò in cui crediamo', 'What we believe in')}
            />
          </Reveal>
          <div className="grid grid--4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="value-card">
                <span className="features__icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3>{t(title, englishValues[i].title)}</h3>
                <p>{t(text, englishValues[i].text)}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center mt">
            <Link to={path('/prodotti/')} className="btn btn--dark">
              {t('Scopri i nostri prodotti', 'Discover our products')}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
