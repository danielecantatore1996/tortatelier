import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProductGallery from '../components/ProductGallery';
import { products } from '../data/products';
import { cakeCategories, getCakeSubcategories } from '../data/cakeCategories';

const cakes = products.filter((product) => product.category === 'torte');

export default function Torte() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('categoria');
  const active = cakeCategories.some(({ id }) => id === requestedCategory) || requestedCategory === 'classiche'
    ? requestedCategory
    : 'tutte';
  const filters = [{ id: 'tutte', label: 'Tutte' }, ...cakeCategories, { id: 'classiche', label: 'Torte classiche' }];
  const visibleCakes = active === 'tutte'
    ? cakes
    : cakes.filter((cake) => getCakeSubcategories(cake.id).includes(active));

  return (
    <>
      <PageHero eyebrow="Le nostre creazioni" title="Torte personalizzate a Milano" text="Realizziamo artigianalmente torte su ordinazione, dando forma alle vostre idee per compleanni e occasioni speciali." />
      <section className="section">
        <div className="container">
          <div className="center gallery-actions">
            <Link to="/contatti/" className="btn btn--dark">Contattaci per la tua torta <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="filters" role="group" aria-label="Filtra le torte per categoria">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filters__btn${active === filter.id ? ' is-active' : ''}`}
                aria-pressed={active === filter.id}
                onClick={() => setSearchParams(filter.id === 'tutte' ? {} : { categoria: filter.id })}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{visibleCakes.length} torte mostrate</p>
          <ProductGallery key={active} photos={visibleCakes} />
          {visibleCakes.length === 0 && <p className="center">Nessuna foto disponibile in questa categoria.</p>}
        </div>
      </section>
    </>
  );
}
