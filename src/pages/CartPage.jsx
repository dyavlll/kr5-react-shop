import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useShop } from '../components/Shop';
import { money } from '../utils/productUtils';
export default function CartPage() {
  const { lines, totals, change, promo, setPromo } = useShop();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  function apply(event) {
    event.preventDefault();
    if (!promo && code.trim().toUpperCase() !== 'TELI10') {
      setError('Проверь промокод.');
      return;
    }
    setPromo(!promo);
    setCode('');
    setError('');
  }
  return (
    <>
      <h1>Корзина</h1>
      <Link className="text-link" to="/catalog">
        ← Продолжить выбор
      </Link>
      {!lines.length ? (
        <p className="section">Корзина пуста</p>
      ) : (
        <div id="basket" className="order-layout section">
          <section id="items" aria-label="Товары">
            {lines.map((p) => (
              <article className="contact-card" key={p.id}>
                <h2>
                  <Link to={'/catalog/' + p.id}>{p.title}</Link>
                </h2>
                <p>
                  {money(p.price)} × {p.quantity} ={' '}
                  {money(p.price * p.quantity)}
                </p>
                <div className="quantity">
                  <button
                    className="cart-action"
                    aria-label={'Уменьшить количество ' + p.title}
                    onClick={() => change(p.id, 'minus')}
                  >
                    −
                  </button>
                  <span>{p.quantity} шт.</span>
                  <button
                    className="cart-action"
                    aria-label={'Увеличить количество ' + p.title}
                    onClick={() => change(p.id, 'add')}
                  >
                    +
                  </button>
                  <button
                    className="cart-action"
                    onClick={() => change(p.id, 'remove')}
                  >
                    Удалить
                  </button>
                </div>
              </article>
            ))}
          </section>
          <aside className="order-form">
            <h2>Сумма заказа</h2>
            <form id="promo-form" onSubmit={apply}>
              <label htmlFor="promo">Промокод</label>
              <input
                id="promo"
                value={code}
                disabled={promo}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
              />
              <small>Код TELI10 даёт скидку 10%.</small>
              <button className="button button--outline">
                {promo ? 'Снять скидку' : 'Применить'}
              </button>
              {error && (
                <p role="alert" className="error">
                  {error}
                </p>
              )}
            </form>
            {promo && <p>Скидка — {money(totals.discount)}</p>}
            <p id="total" role="status">
              Итого {money(totals.total)}
            </p>
            <Link className="button" to="/order?cart=1">
              Оформить заявку ↗
            </Link>
            <button
              className="button button--outline"
              onClick={() => change(null, 'clear')}
            >
              Очистить корзину
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
