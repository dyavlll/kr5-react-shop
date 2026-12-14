import { Link } from 'react-router-dom';
export default function NotFoundPage({ product = false }) {
  return (
    <section className="page-intro">
      <div>
        <p className="eyebrow">Ошибка 404</p>
        <h1>{product ? 'Товар не найден' : 'Страница не найдена'}</h1>
      </div>
      <Link className="button" to="/catalog">
        Вернуться в каталог
      </Link>
    </section>
  );
}
