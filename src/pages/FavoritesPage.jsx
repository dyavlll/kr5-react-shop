import { Link } from 'react-router-dom';
import { useShop } from '../components/Shop';
import ProductList from '../components/ProductList';
export default function FavoritesPage() {
  const { products, favorites } = useShop();
  const selected = products.filter((p) => favorites.includes(p.id));
  return (
    <>
      <h1>Избранное</h1>
      <div className="section">
        {selected.length ? (
          <ProductList items={selected} />
        ) : (
          <>
            <p>Здесь появятся модели, отмеченные сердцем.</p>
            <Link className="text-link" to="/catalog">
              Перейти в каталог ↗
            </Link>
          </>
        )}
      </div>
    </>
  );
}
