import { useShop } from '../components/Shop';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { selectProducts } from '../utils/productUtils';
import { useSearchParams } from 'react-router-dom';
export default function CatalogPage() {
  const { products } = useShop();
  const [params, setParams] = useSearchParams();
  const filters = {
    query: params.get('query') || '',
    category: params.get('category') || '',
    sort: params.get('sort') || '',
    available: params.get('available') === 'true',
  };
  const result = selectProducts(products, filters);
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const reset = () => setParams({}, { replace: true });
  return (
    <>
      <h1>Каталог</h1>
      <div className="catalog-layout section">
        <CatalogControls
          products={products}
          filters={filters}
          onChange={update}
          onReset={reset}
        />
        <section className="catalog-results" aria-label="Результаты">
          <p className="catalog-results__heading" role="status">
            Найдено товаров — {result.length}
          </p>
          {result.length ? (
            <ProductList items={result} catalog />
          ) : (
            <div className="contact-card">
              <h2>{products.length ? 'Ничего не найдено' : 'Каталог пуст'}</h2>
              {products.length > 0 && (
                <button className="button" onClick={reset}>
                  Сбросить фильтры
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
