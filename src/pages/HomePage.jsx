import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { useShop } from '../components/Shop';
export default function HomePage() {
  const { products } = useShop();
  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Коллекция 2026</p>
          <h1 className="hero__title">
            Твой <br />
            следующий
            <br />
            <span>iPhone.</span>
          </h1>
          <p className="hero__description">
            Сравни три модели по размеру экрана, памяти и цене.
          </p>
          <div className="hero__actions">
            <Link to="/catalog" className="button">
              Выбрать iPhone ↗
            </Link>
            <Link to="/order" className="text-link">
              Помощь с выбором
            </Link>
          </div>
        </div>
        <img
          className="hero__image"
          src="/images/pro-1200.webp"
          srcSet="/images/pro-360.webp 360w, /images/pro-640.webp 640w, /images/pro-1200.webp 1200w"
          sizes="(min-width:960px) 620px, 94vw"
          alt="iPhone 18 Pro в голубом, бордовом и чёрном цветах"
        />
      </section>
      <section className="section">
        <div className="section-heading section-heading--row">
          <h2>Популярные модели</h2>
          <Link className="text-link" to="/catalog">
            Весь каталог ↗
          </Link>
        </div>
        {products.length ? (
          <ProductList items={products.slice(0, 3)} />
        ) : (
          <p>Каталог пуст</p>
        )}
      </section>
    </>
  );
}
