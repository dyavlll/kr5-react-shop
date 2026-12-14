import { Link } from 'react-router-dom';
import { useShop } from './Shop';
import { money } from '../utils/productUtils';
export function Photo({ product, large = false }) {
  const prefix = import.meta.env.BASE_URL + 'images/' + product.category + '-';
  return (
    <img
      className={large ? 'product-detail__image' : 'product-card__image'}
      src={prefix + '640.webp'}
      srcSet={[360, 640, product.width]
        .map((w) => prefix + w + '.webp ' + w + 'w')
        .join(', ')}
      sizes={
        large
          ? '(min-width:960px) 600px, 94vw'
          : '(min-width:960px) 390px, (min-width:640px) 50vw, 94vw'
      }
      alt={product.model}
      loading={large ? 'eager' : 'lazy'}
    />
  );
}
export function Actions({ product }) {
  const { change, lines, favorites, toggle } = useShop();
  const saved = favorites.includes(product.id);
  const quantity = lines.find((p) => p.id === product.id)?.quantity;
  return (
    <div className="actions">
      <button
        className="button button--small"
        disabled={!product.isAvailable}
        onClick={() => change(product.id, 'add')}
      >
        {quantity ? 'Добавить ещё · ' + quantity : 'В корзину'}
      </button>
      <button
        className="round-link"
        aria-label={'Избранное — ' + product.title}
        aria-pressed={saved}
        onClick={() => toggle(product.id)}
      >
        {saved ? '♥' : '♡'}
      </button>
    </div>
  );
}
export default function ProductCard({ product: p }) {
  const url = '/catalog/' + p.id;
  return (
    <article className="product-card">
      <Link className="product-card__image-area" to={url}>
        <Photo product={p} />
        <span className="product-card__badge">
          {p.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </span>
      </Link>
      <div className="product-card__content">
        <p className="product-card__category">
          {p.category === '17e' ? 'Серия 17' : 'Серия Pro'} · {p.screen} ·{' '}
          {p.chip}
        </p>
        <h2 className="product-card__title">
          <Link to={url}>{p.title.replace(/ (ГБ|ТБ)$/, '\u00a0$1')}</Link>
        </h2>
        <p className="product-card__description">{p.description}</p>
        <div className="product-card__bottom">
          <strong className="product-card__price">{money(p.price)}</strong>
          <Link className="text-link" to={url}>
            Подробнее ↗
          </Link>
        </div>
        <Actions product={p} />
      </div>
    </article>
  );
}
