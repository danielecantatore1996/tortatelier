import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProductGallery from '../components/ProductGallery';
import { products } from '../data/products';
import { cakeCategories, getCakeSubcategories } from '../data/cakeCategories';
import { useLanguage } from '../data/i18n';

const cakes = products.filter((product) => product.category === 'torte');

export default function Torte() {
  const { path, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('categoria');
  const active = cakeCategories.some(({ id }) => id === requestedCategory) ? requestedCategory : 'tutte';
  const filters = [{ id: 'tutte', label: 'Tutte' }, ...cakeCategories];
  const englishLabels = { tutte: 'All', compleanno: 'Birthdays', crostate: 'Tarts', 'cake-design': 'Cake design', ricorrenze: 'Special occasions', 'frutta-fiori': 'Fruit and flowers' };
  const visibleCakes = active === 'tutte'
    ? cakes
    : cakes.filter((cake) => getCakeSubcategories(cake.id).includes(active));

  return (
    <>
      <PageHero eyebrow={t('Le nostre creazioni', 'Our creations')} title={t('Torte personalizzate a Milano', 'Custom cakes in Milan')} text={t('Realizziamo artigianalmente torte su ordinazione, dando forma alle vostre idee per compleanni e occasioni speciali.', 'We handcraft cakes to order, bringing your ideas to life for birthdays and special occasions.')} />
      <section className="section">
        <div className="container">
          <div className="center gallery-actions">
            <Link to={path('/contatti/')} className="btn btn--dark">{t('Contattaci per la tua torta', 'Contact us about your cake')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="filters" role="group" aria-label={t('Filtra le torte per categoria', 'Filter cakes by category')}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filters__btn${active === filter.id ? ' is-active' : ''}`}
                aria-pressed={active === filter.id}
                onClick={() => setSearchParams(filter.id === 'tutte' ? {} : { categoria: filter.id })}
              >
                {t(filter.label, englishLabels[filter.id])}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{visibleCakes.length} {t('torte mostrate', 'cakes shown')}</p>
          <ProductGallery key={active} photos={visibleCakes} />
          {visibleCakes.length === 0 && <p className="center">{t('Nessuna foto disponibile in questa categoria.', 'No photos available in this category.')}</p>}
        </div>
      </section>
    </>
  );
}
