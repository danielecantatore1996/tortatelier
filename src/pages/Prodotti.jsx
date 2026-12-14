import { Navigate, useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProductGallery from '../components/ProductGallery';
import { categories, products } from '../data/products';
import { useLanguage } from '../data/i18n';

const productCategories = categories.filter((category) => category.id !== 'torte');
const catalogProducts = products.filter((product) => product.category !== 'torte');

export default function Prodotti() {
  const { path, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('categoria');
  const active = productCategories.some((category) => category.id === requestedCategory) ? requestedCategory : 'tutti';
  const list = active === 'tutti' ? catalogProducts : catalogProducts.filter((p) => p.category === active);
  const englishLabels = { tutti: 'All', biscotteria: 'Biscuits', colazione: 'Breakfast', pasticceria: 'Pastries' };
  const filters = [{ id: 'tutti', label: 'Tutti' }, ...productCategories];

  if (requestedCategory === 'torte') return <Navigate to={path('/torte/')} replace />;

  return (
    <>
      <PageHero eyebrow={t('Il nostro catalogo', 'Our selection')} title={t('I nostri prodotti', 'Our products')} text={t('Croissant per la colazione, pasticcini, biscotti e altre golosità artigianali. Per ordini e informazioni contattaci.', 'Breakfast croissants, pastries, biscuits and other artisan treats. Contact us for orders and information.')} />
      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label={t('Filtra i prodotti per categoria', 'Filter products by category')}>
            {filters.map((f) => (
              <button key={f.id} type="button" className={`filters__btn${active === f.id ? ' is-active' : ''}`} aria-pressed={active === f.id} onClick={() => setSearchParams(f.id === 'tutti' ? {} : { categoria: f.id })}>
                {t(f.label, englishLabels[f.id])}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{list.length} {t('prodotti mostrati', 'products shown')}</p>
          <ProductGallery key={active} photos={list} />
          {list.length === 0 && <p className="center">{t('Nessun prodotto in questa categoria.', 'No products in this category.')}</p>}
        </div>
      </section>
    </>
  );
}
