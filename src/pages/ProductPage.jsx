import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useShop } from '../components/Shop';
import { Photo, Actions } from '../components/ProductCard';
import { getProductById } from '../api/productsApi';
import { money } from '../utils/productUtils';
import NotFoundPage from './NotFoundPage';
export default function ProductPage() {
  const { productId } = useParams();
  const { products } = useShop();
  const [p, setProduct] = useState();
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    setProduct(undefined);
    getProductById(productId, products).then((item) => {
      if (active) setProduct(item);
    });
    return () => {
      active = false;
    };
  }, [productId, products]);
  if (p === undefined) return <p role="status">Загрузка товара…</p>;
  if (!p) return <NotFoundPage product />;
  return (
    <>
      <Link className="text-link" to="/catalog">
        ← В каталог
      </Link>
      <section className="product-detail section">
        <div className="product-detail__image-area">
          <Photo product={p} large />
        </div>
        <div>
          <p className="eyebrow">
            {p.category === '17e' ? 'Серия 17' : 'Серия Pro'} ·{' '}
            {p.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>
          <h1 className="product-detail__title">{p.model}</h1>
          <p className="product-detail__description">{p.description}</p>
          <label htmlFor="memory">Объём памяти</label>
          <select
            id="memory"
            value={p.id}
            onChange={(e) =>
              navigate('/catalog/' + e.target.value, { replace: true })
            }
          >
            {products
              .filter((v) => v.category === p.category)
              .map((v) => (
                <option key={v.id} value={v.id}>
                  {v.memory}
                </option>
              ))}
          </select>
          <p className="product-detail__price">{money(p.price)}</p>
          <ul className="product-facts">
            <li>
              Экран <strong>{p.screen} OLED</strong>
            </li>
            <li>
              Процессор <strong>{p.chip}</strong>
            </li>
            <li>
              Камера <strong>48 Мп</strong>
            </li>
          </ul>
          <Actions product={p} />
          <Link className="text-link" to={'/order?product=' + p.id}>
            Задать вопрос о модели ↗
          </Link>
        </div>
      </section>
    </>
  );
}
